'use client';

import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import SignaturePad from '@/components/consultation/SignaturePad';
import {
    Droplet,
    AlertCircle,
    Stethoscope,
    Activity,
    ArrowLeft,
    FileText
} from 'lucide-react';
import Link from 'next/link';

import { getCurrentUser } from '@/lib/auth-helper';
import { getMedicalRecord, completeConsultation } from '@/app/actions/health-actions';

export default function ConsultationPage({ params }: { params: { id: string } }) {
    const [loading, setLoading] = useState(true);
    const [doctor, setDoctor] = useState<any>(null);
    const [patient, setPatient] = useState<any>(null);
    const [formData, setFormData] = useState({
        bloodGroup: 'A+',
        allergies: '',
        history: '',
        treatments: '',
        reason: '',
        notes: ''
    });

    const [signature, setSignature] = useState('');

    React.useEffect(() => {
        const fetchInitialData = async () => {
            const user = getCurrentUser();
            if (!user) {
                window.location.href = '/login';
                return;
            }
            setDoctor(user);

            // Fetch medical record via Prisma action (includes user profile)
            const result = await getMedicalRecord(params.id);

            if (!result.success || !result.data) {
                alert("Patient non trouvé");
                window.location.href = '/doctor';
                return;
            }

            // Handle the new structure { user, record } safely
            const data = result.data as { user: any; record: any };
            const { user: patientData, record } = data;

            // Fallback if structure is different (sanity check)
            const actualPatient = patientData || result.data;
            const actualRecord = record || (result.data as any).medicalRecord || (result.data as any);

            setPatient(actualPatient);

            if (actualRecord && actualRecord.bloodGroup) {
                setFormData({
                    bloodGroup: actualRecord.bloodGroup || 'A+',
                    allergies: actualRecord.allergies?.join(', ') || '',
                    history: actualRecord.criticalHistory?.join('\n') || '',
                    treatments: actualRecord.treatments?.join('\n') || '',
                    reason: '',
                    notes: ''
                });
            } else {
                setFormData({
                    bloodGroup: 'A+',
                    allergies: '',
                    history: '',
                    treatments: '',
                    reason: '',
                    notes: ''
                });
            }

            setLoading(false);
        };

        fetchInitialData();
    }, [params.id]);

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!signature) {
            alert("La signature est obligatoire pour valider la consultation.");
            return;
        }

        try {
            const result = await completeConsultation({
                patientId: params.id,
                doctorId: doctor.id,
                bloodGroup: formData.bloodGroup,
                allergies: formData.allergies.split(',').map(s => s.trim()).filter(Boolean),
                criticalHistory: formData.history.split('\n').map(s => s.trim()).filter(Boolean),
                treatments: formData.treatments.split('\n').map(s => s.trim()).filter(Boolean),
                reason: formData.reason,
                notes: formData.notes,
                signature: signature
            });

            if (!result.success) throw new Error((result as any).error || "Failed to complete consultation");

            alert("Consultation enregistrée avec succès !");
            window.location.href = '/doctor';
        } catch (error: any) {
            console.error("Error saving:", error);
            alert("Erreur lors de l'enregistrement: " + (error.message || "Erreur serveur"));
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="w-12 h-12 border-4 border-medical-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-gray-50/50">
            <Navbar />

            <div className="pt-24 pb-12 px-4 max-w-4xl mx-auto text-medical-dark">
                <Link href="/dashboard" className="inline-flex items-center gap-2 text-gray-500 hover:text-medical-primary mb-8 transition-colors font-medium">
                    <ArrowLeft className="w-4 h-4" />
                    Retour au tableau de bord
                </Link>

                <div className="bg-white rounded-[2.5rem] shadow-xl border border-gray-100 overflow-hidden">
                    <div className="bg-medical-dark p-8 text-white">
                        <h1 className="text-3xl font-bold flex items-center gap-3">
                            <Stethoscope className="w-8 h-8 text-medical-primary" />
                            Nouvelle Consultation
                        </h1>
                        <p className="text-gray-400 mt-2">Patient: {patient.full_name} (ID: {patient.id.slice(0, 8).toUpperCase()})</p>
                    </div>

                    <form onSubmit={handleSave} className="p-8 space-y-8">
                        <div className="grid md:grid-cols-2 gap-8">
                            {/* Consultation Subject */}
                            <div className="md:col-span-2">
                                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                                    <Stethoscope className="w-4 h-4 text-medical-primary" />
                                    Motif de la Consultation
                                </label>
                                <input
                                    type="text"
                                    required
                                    className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-medical-primary outline-none"
                                    placeholder="Ex: Suivi tension, Grippe, etc."
                                    value={formData.reason}
                                    onChange={e => setFormData({ ...formData, reason: e.target.value })}
                                />
                            </div>

                            {/* Blood Group */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                                    <Droplet className="w-4 h-4 text-red-500" />
                                    Groupe Sanguin
                                </label>
                                <select
                                    className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-medical-primary outline-none"
                                    value={formData.bloodGroup}
                                    onChange={e => setFormData({ ...formData, bloodGroup: e.target.value })}
                                >
                                    {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(g => (
                                        <option key={g} value={g}>{g}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Allergies */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                                    <AlertCircle className="w-4 h-4 text-medical-accent" />
                                    Allergies (Séparées par des virgules)
                                </label>
                                <input
                                    type="text"
                                    className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-medical-primary outline-none"
                                    value={formData.allergies}
                                    onChange={e => setFormData({ ...formData, allergies: e.target.value })}
                                />
                            </div>
                        </div>

                        {/* Medical History */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                                <Activity className="w-4 h-4 text-medical-primary" />
                                Antécédents Médicaux
                            </label>
                            <textarea
                                className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-medical-primary outline-none min-h-[100px]"
                                value={formData.history}
                                onChange={e => setFormData({ ...formData, history: e.target.value })}
                            />
                        </div>

                        {/* Treatments */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                                <Stethoscope className="w-4 h-4 text-medical-secondary" />
                                Traitements en cours
                            </label>
                            <textarea
                                className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-medical-primary outline-none min-h-[100px]"
                                value={formData.treatments}
                                onChange={e => setFormData({ ...formData, treatments: e.target.value })}
                            />
                        </div>

                        {/* Consultation Notes */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                                <FileText className="w-4 h-4 text-gray-400" />
                                Notes & Observations
                            </label>
                            <textarea
                                className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-medical-primary outline-none min-h-[100px]"
                                placeholder="Détails de l'examen, recommandations..."
                                value={formData.notes}
                                onChange={e => setFormData({ ...formData, notes: e.target.value })}
                            />
                        </div>

                        <hr className="border-gray-100" />

                        {/* Signature Area */}
                        <div className="grid md:grid-cols-2 gap-8 items-end">
                            <SignaturePad onSave={setSignature} />
                            <div className="pb-4">
                                <div className={`p-4 rounded-2xl border-2 transition-all ${signature ? 'border-green-100 bg-green-50 text-green-700' : 'border-amber-100 bg-amber-50 text-amber-700'}`}>
                                    <p className="text-xs font-bold uppercase tracking-widest mb-1">Status Signature</p>
                                    <p className="text-sm font-medium">
                                        {signature ? '✓ Signature enregistrée' : '⚠ Signature requise pour valider'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className={`w-full py-5 rounded-[2rem] font-bold text-xl transition-all shadow-xl flex items-center justify-center gap-3 ${signature
                                ? 'bg-medical-primary hover:bg-medical-dark text-white shadow-medical-primary/20'
                                : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                                }`}
                        >
                            Enregistrer la Consultation
                        </button>
                    </form>
                </div>
            </div>
        </main>
    );
}
