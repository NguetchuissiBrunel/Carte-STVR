"use server";

import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function getMedicalRecord(userId: string) {
    try {
        // Fetch user first to ensure they exist, then include medical record
        const user = await prisma.user.findUnique({
            where: { id: userId },
            include: { medicalRecord: true }
        });

        if (!user) return { success: false, error: "Patient non trouvé" };

        return { success: true, data: { user, record: user.medicalRecord } };
    } catch (error) {
        console.error("Error fetching medical record:", error);
        return { success: false, error: "Erreur lors de la récupération du dossier médical" };
    }
}

export async function getConsultations(userId: string) {
    try {
        const consultations = await prisma.consultation.findMany({
            where: { patientId: userId },
            include: { doctor: true },
            orderBy: { date: 'desc' }
        });

        return { success: true, data: consultations };
    } catch (error) {
        console.error("Error fetching consultations:", error);
        return { success: false, error: "Erreur lors de la récupération des consultations" };
    }
}

export async function saveConsultation(data: {
    patientId: string;
    doctorId: string;
    reason: string;
    notes: string;
    signature: string;
}) {
    try {
        const consultation = await prisma.consultation.create({
            data: {
                patientId: data.patientId,
                doctorId: data.doctorId,
                reason: data.reason,
                note: data.notes,
                signature: data.signature,
            },
        });

        revalidatePath(`/consultation/${data.patientId}`);
        revalidatePath("/dashboard");

        return { success: true, data: consultation };
    } catch (error) {
        console.error("Error saving consultation:", error);
        return { success: false, error: "Erreur lors de l'enregistrement de la consultation" };
    }
}

export async function updateMedicalRecord(data: {
    userId: string;
    bloodGroup: string;
    allergies: string[];
    criticalHistory: string[];
    treatments: string[];
}) {
    try {
        const record = await prisma.medicalRecord.upsert({
            where: { userId: data.userId },
            update: {
                bloodGroup: data.bloodGroup,
                allergies: data.allergies,
                criticalHistory: data.criticalHistory,
                treatments: data.treatments,
            },
            create: {
                userId: data.userId,
                bloodGroup: data.bloodGroup,
                allergies: data.allergies,
                criticalHistory: data.criticalHistory,
                treatments: data.treatments,
            },
        });

        revalidatePath("/dashboard");
        revalidatePath(`/emergency/${data.userId}`);

        return { success: true, data: record };
    } catch (error) {
        console.error("Error updating medical record:", error);
        return { success: false, error: "Erreur lors de la mise à jour du dossier médical" };
    }
}

export async function getEmergencyRecord(idSlug: string) {
    try {
        const users = await prisma.user.findMany({
            include: { medicalRecord: true }
        });

        const user = users.find(u => u.id.slice(0, 8).toUpperCase() === idSlug.toUpperCase());

        if (!user) return { success: false, error: "Patient non trouvé" };

        // Fetch last consultation to get the doctor's name
        const lastConsultation = await prisma.consultation.findFirst({
            where: { patientId: user.id },
            include: { doctor: true },
            orderBy: { date: 'desc' }
        });

        return {
            success: true,
            data: {
                fullName: user.fullName,
                medicalRecord: user.medicalRecord,
                lastUpdate: lastConsultation?.date || user.medicalRecord?.updatedAt || new Date(),
                lastDoctor: lastConsultation?.doctor?.fullName || "Dr. Non assigné"
            }
        };
    } catch (error) {
        console.error("Error fetching emergency record:", error);
        return { success: false, error: "Erreur serveur" };
    }
}

export async function searchPatients(query: string) {
    try {
        const users = await prisma.user.findMany({
            where: {
                role: 'patient',
                OR: [
                    { fullName: { contains: query, mode: 'insensitive' } },
                    { email: { contains: query, mode: 'insensitive' } },
                    { id: { contains: query, mode: 'insensitive' } }
                ]
            }
        });

        return { success: true, data: users };
    } catch (error) {
        console.error("Search error:", error);
        return { success: false, error: "Erreur lors de la recherche" };
    }
}

export async function completeConsultation(data: {
    patientId: string;
    doctorId: string;
    bloodGroup: string;
    allergies: string[];
    criticalHistory: string[];
    treatments: string[];
    reason: string;
    notes: string;
    signature: string;
}) {
    try {
        return await prisma.$transaction(async (tx) => {
            // 1. Update medical record
            const record = await tx.medicalRecord.upsert({
                where: { userId: data.patientId },
                update: {
                    bloodGroup: data.bloodGroup,
                    allergies: data.allergies,
                    criticalHistory: data.criticalHistory,
                    treatments: data.treatments,
                },
                create: {
                    userId: data.patientId,
                    bloodGroup: data.bloodGroup,
                    allergies: data.allergies,
                    criticalHistory: data.criticalHistory,
                    treatments: data.treatments,
                },
            });

            // 2. Create consultation log
            const consultation = await tx.consultation.create({
                data: {
                    patientId: data.patientId,
                    doctorId: data.doctorId,
                    reason: data.reason,
                    note: data.notes,
                    signature: data.signature,
                },
            });

            revalidatePath("/dashboard");
            revalidatePath(`/consultation/${data.patientId}`);
            revalidatePath(`/emergency/${data.patientId}`);

            return { success: true, data: { record, consultation } };
        });
    } catch (error) {
        console.error("Transaction error:", error);
        return { success: false, error: "Erreur lors de l'enregistrement de la consultation" };
    }
}
