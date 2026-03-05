"use server";

import prisma from "@/lib/db";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import bcrypt from "bcryptjs";

import { Role } from "@prisma/client";
import { CurrentUser } from "@/lib/auth-helper";

const SESSION_COOKIE_NAME = "santenum_session";

export type AuthResponse =
    | { success: true; data: CurrentUser }
    | { success: false; error: string };

export async function login(formData: { email: string; password?: string }): Promise<AuthResponse> {
    try {
        const user = await prisma.user.findUnique({
            where: { email: formData.email },
        });

        if (!user || !user.password) {
            return { success: false, error: "Utilisateur non trouvé ou mot de passe incorrect" };
        }

        const isPasswordValid = await bcrypt.compare(formData.password || "", user.password);

        if (!isPasswordValid) {
            return { success: false, error: "Mot de passe incorrect" };
        }

        const sessionData: CurrentUser = {
            id: user.id,
            email: user.email,
            fullName: user.fullName,
            role: user.role,
        };

        const cookieStore = await cookies();
        cookieStore.set(SESSION_COOKIE_NAME, JSON.stringify(sessionData), {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 60 * 60 * 24 * 7, // 1 week
            path: "/",
        });

        revalidatePath("/");
        return { success: true, data: sessionData };
    } catch (error) {
        console.error("Login error:", error);
        return { success: false, error: "Erreur lors de la connexion" };
    }
}

export async function register(formData: {
    email: string;
    fullName: string;
    role: Role;
    password?: string;
}): Promise<AuthResponse> {
    try {
        const existingUser = await prisma.user.findUnique({
            where: { email: formData.email },
        });

        if (existingUser) {
            return { success: false, error: "Cet email est déjà utilisé" };
        }

        const hashedPassword = await bcrypt.hash(formData.password || "", 10);

        const user = await prisma.user.create({
            data: {
                email: formData.email,
                fullName: formData.fullName,
                role: formData.role,
                password: hashedPassword,
            },
        });

        // Initialize medical record if patient
        if (formData.role === "patient") {
            await prisma.medicalRecord.create({
                data: {
                    userId: user.id,
                    bloodGroup: "O+", // Default
                    allergies: [],
                    criticalHistory: [],
                    treatments: []
                }
            });
        }

        const sessionData: CurrentUser = {
            id: user.id,
            email: user.email,
            fullName: user.fullName,
            role: user.role,
        };

        const cookieStore = await cookies();
        cookieStore.set(SESSION_COOKIE_NAME, JSON.stringify(sessionData), {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 60 * 60 * 24 * 7, // 1 week
            path: "/",
        });

        revalidatePath("/");
        return { success: true, data: sessionData };
    } catch (error) {
        console.error("Registration error:", error);
        return { success: false, error: "Erreur lors de l'inscription" };
    }
}

export async function logout() {
    try {
        const cookieStore = await cookies();
        cookieStore.delete(SESSION_COOKIE_NAME);
        revalidatePath("/");
        return { success: true };
    } catch (error) {
        console.error("Logout error:", error);
        return { success: false, error: "Erreur lors de la déconnexion" };
    }
}

export async function getSession() {
    try {
        const cookieStore = await cookies();
        const session = cookieStore.get(SESSION_COOKIE_NAME);
        if (!session) return null;
        return JSON.parse(session.value);
    } catch {
        return null;
    }
}
