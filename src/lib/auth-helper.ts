import { Role } from '@prisma/client';

export const CURRENT_USER_KEY = 'santenum_current_user';

export interface CurrentUser {
    id: string;
    fullName: string | null;
    email: string;
    role: Role;
}

export function getCurrentUser(): CurrentUser | null {
    if (typeof window !== 'undefined') {
        const userStr = localStorage.getItem(CURRENT_USER_KEY);
        if (userStr) {
            try {
                return JSON.parse(userStr);
            } catch {
                return null;
            }
        }
    }
    return null;
}

export function setCurrentUser(user: CurrentUser): void {
    if (typeof window !== 'undefined') {
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    }
}

export function clearCurrentUser(): void {
    if (typeof window !== 'undefined') {
        localStorage.removeItem(CURRENT_USER_KEY);
    }
}

export function isAuthenticated(): boolean {
    return getCurrentUser() !== null;
}
