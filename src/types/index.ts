export type ProfileRole = 'patient' | 'doctor';

export interface Profile {
    id: string;
    email: string;
    full_name: string;
    role: ProfileRole;
    avatar_url?: string;
    created_at: string;
}

export interface MedicalRecord {
    id: string;
    patient_id: string;
    blood_group?: string;
    allergies?: string; // Encrypted
    medical_history?: string; // Encrypted
    current_treatments?: string; // Encrypted
    updated_at: string;
}

export interface Consultation {
    id: string;
    patient_id: string;
    doctor_id: string;
    consultation_date: string;
    notes?: string;
    doctor_signature: string; // Base64 or reference
}
