'use client';

import React from 'react';
import {
    HeartPulse,
    AlertTriangle,
    Droplet,
    Phone,
    ShieldCheck,
    ShieldAlert,
    ArrowRight,
    Activity
} from 'lucide-react';
import Link from 'next/link';

import { getEmergencyRecord } from '@/app/actions/health-actions';

export default function EmergencyPage({ params }: { params: { id: string } }) {
    const [loading, setLoading] = React.useState(true);
    const [patient, setPatient] = React.useState<any>(null);

    React.useEffect(() => {
        const fetchEmergencyData = async () => {
            const result = await getEmergencyRecord(params.id);

            if (result.success && result.data) {
                const { fullName, medicalRecord, lastUpdate, lastDoctor } = result.data;
                setPatient({
                    name: fullName,
                    bloodGroup: medicalRecord?.bloodGroup || "N/A",
                    allergies: medicalRecord?.allergies || [],
                    criticalHistory: medicalRecord?.criticalHistory || [],
                    emergencyContact: "Contact via plateforme SanteNum",
                    lastUpdate: new Date(lastUpdate).toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                    }),
                    lastDoctor: lastDoctor
                });
            }
            setLoading(false);
        };

        fetchEmergencyData();
    }, [params.id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-red-50">
                <div className="flex flex-col items-center gap-4 text-medical-accent">
                    <div className="w-12 h-12 border-4 border-medical-accent border-t-transparent rounded-full animate-spin"></div>
                    <p className="font-bold">Chargement des données d'urgence...</p>
                </div>
            </div>
        );
    }

    if (!patient) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white p-8">
                <div className="text-center space-y-6">
                    <ShieldAlert className="w-20 h-20 text-medical-accent mx-auto" />
                    <h1 className="text-3xl font-bold text-medical-dark">Profil Non Trouvé</h1>
                    <p className="text-gray-500">Cette carte n'est pas reconnue ou a été désactivée.</p>
                    <Link href="/" className="inline-block px-8 py-4 bg-medical-dark text-white rounded-2xl font-bold">Retour à l'accueil</Link>
                </div>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-red-50/30 font-sans text-medical-dark">
            {/* High Alert Header */}
            <div className="bg-medical-accent p-6 text-white text-center shadow-lg sticky top-0 z-50">
                <h1 className="text-2xl font-black uppercase tracking-tighter flex items-center justify-center gap-3">
                    <ShieldAlert className="w-8 h-8 animate-pulse" />
                    Accès Urgence Vital
                </h1>
            </div>

            <div className="max-w-2xl mx-auto p-4 sm:p-6 space-y-6">
                {/* Patient Identity */}
                <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border-l-8 border-medical-accent">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-20 h-20 bg-gray-100 rounded-3xl flex items-center justify-center text-gray-300">
                            <HeartPulse className="w-10 h-10" />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Identité du Patient</p>
                            <h2 className="text-3xl font-black text-medical-dark">{patient.name}</h2>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-red-50 p-6 rounded-3xl flex flex-col items-center justify-center border border-red-100">
                            <p className="text-[10px] text-medical-accent font-bold uppercase tracking-widest mb-1">Groupe Sanguin</p>
                            <div className="flex items-center gap-2">
                                <Droplet className="w-6 h-6 text-medical-accent fill-medical-accent" />
                                <span className="text-4xl font-black text-medical-accent">{patient.bloodGroup}</span>
                            </div>
                        </div>
                        <div className="bg-gray-50 p-6 rounded-3xl flex flex-col items-center justify-center border border-gray-100">
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Status Carte</p>
                            <div className="flex items-center gap-2">
                                <ShieldCheck className="w-6 h-6 text-green-600" />
                                <span className="text-xl font-black text-green-600 uppercase">Valide</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Critical Warnings */}
                <section className="bg-white rounded-[2.5rem] p-8 shadow-xl space-y-8">
                    <div>
                        <h3 className="text-sm font-bold text-medical-accent uppercase tracking-widest mb-4 flex items-center gap-2">
                            <AlertTriangle className="w-5 h-5" />
                            Allergies Critiques
                        </h3>
                        <div className="flex flex-wrap gap-3">
                            {patient.allergies.map((a: string) => (
                                <div key={a} className="px-5 py-3 bg-red-600 text-white rounded-2xl font-black text-lg shadow-lg shadow-red-500/20">
                                    {a}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="border-t border-gray-100 pt-8">
                        <h3 className="text-sm font-bold text-gray-800 uppercase tracking-widest mb-4 flex items-center gap-2">
                            <Activity className="w-5 h-5 text-medical-primary" />
                            Antécédents Majeurs
                        </h3>
                        <ul className="space-y-3">
                            {patient.criticalHistory.map((h: string) => (
                                <li key={h} className="text-xl font-bold text-gray-700 flex items-center gap-3 p-4 bg-gray-50 rounded-2xl">
                                    <div className="w-2 h-2 bg-medical-primary rounded-full" />
                                    {h}
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* Emergency Contact */}
                <div className="bg-medical-dark text-white rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden">
                    <div className="absolute -bottom-10 -right-10 opacity-10">
                        <Phone className="w-40 h-40 transform -rotate-12" />
                    </div>
                    <h3 className="text-xs font-bold text-medical-primary uppercase tracking-widest mb-6 flex items-center gap-2">
                        <Phone className="w-5 h-5" />
                        Contact d'Urgence
                    </h3>
                    <p className="text-2xl font-black mb-4 leading-tight">{patient.emergencyContact}</p>
                    <a href="tel:+237600000000" className="inline-flex items-center gap-2 bg-medical-primary text-white px-6 py-4 rounded-2xl font-black hover:bg-white hover:text-medical-dark transition-all">
                        Appeler Maintenant
                        <ArrowRight className="w-5 h-5" />
                    </a>
                </div>

                {/* Footer Info */}
                <div className="text-center text-gray-400 text-xs py-10">
                    <p>Ces informations sont fournies via la plateforme sécurisée <strong>SanteNum</strong>.</p>
                    <p className="mt-1">Dernière mise à jour par <strong>{patient.lastDoctor}</strong> le {patient.lastUpdate}.</p>
                </div>
            </div>
        </main>
    );
}
