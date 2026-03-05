'use client';

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import QRDisplay from '@/components/dashboard/QRDisplay';
import HealthCardPreview from '@/components/dashboard/HealthCardPreview';
import {
    PlusCircle,
    History,
    AlertTriangle,
    FileText,
    Calendar,
    ChevronRight,
    ShieldCheck
} from 'lucide-react';

import { getCurrentUser } from '@/lib/auth-helper';
import { getMedicalRecord, getConsultations } from '@/app/actions/health-actions';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export default function DashboardPage() {
    const [loading, setLoading] = React.useState(true);
    const [downloading, setDownloading] = React.useState(false);
    const [patient, setPatient] = React.useState<any>(null);
    const [consultations, setConsultations] = React.useState<any[]>([]);

    const downloadPDF = async () => {
        const element = document.getElementById('health-card');
        if (!element) return;

        setDownloading(true);
        try {
            const canvas = await html2canvas(element, {
                scale: 3,
                useCORS: true,
                backgroundColor: null,
            });
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({
                orientation: 'landscape',
                unit: 'mm',
                format: [85.6, 53.98], // ID-1 Card size
            });

            pdf.addImage(imgData, 'PNG', 0, 0, 85.6, 53.98);
            pdf.save(`SanteNum_Card_${patient.name.replace(/\s+/g, '_')}.pdf`);
        } catch (error) {
            console.error('Error generating PDF:', error);
        } finally {
            setDownloading(false);
        }
    };

    React.useEffect(() => {
        const fetchData = async () => {
            const user = getCurrentUser();

            if (!user) {
                window.location.href = '/login';
                return;
            }

            // Fetch medical record and user data via Prisma action
            const recordResult = await getMedicalRecord(user.id);
            const historyResult = await getConsultations(user.id);

            if (recordResult.success && recordResult.data) {
                // @ts-ignore - Handle new structure { user, record }
                const { user: userData, record } = recordResult.data;

                // Fallback / Safety checks
                const actualUser = userData || (recordResult.data as any).user || user;
                const actualRecord = record || (recordResult.data as any).record;

                if (actualRecord) {
                    setPatient({
                        name: actualUser.fullName || actualUser.email,
                        bloodGroup: actualRecord.bloodGroup || "N/A",
                        patientId: actualUser.id.slice(0, 8).toUpperCase(),
                        allergies: actualRecord.allergies || [],
                        history: actualRecord.criticalHistory || [],
                        treatments: actualRecord.treatments || [],
                    });
                } else {
                    setPatient({
                        name: actualUser.fullName || actualUser.email,
                        bloodGroup: "N/A",
                        patientId: actualUser.id.slice(0, 8).toUpperCase(),
                        allergies: [],
                        history: [],
                        treatments: [],
                    });
                }
            } else {
                // Handle fetch failure completely
                setPatient({
                    name: user.fullName || user.email,
                    bloodGroup: "N/A",
                    patientId: user.id.slice(0, 8).toUpperCase(),
                    allergies: [],
                    history: [],
                    treatments: [],
                });
            }

            if (historyResult.success && historyResult.data) {
                // Map consultations to match UI expectations
                const formattedHistory = (historyResult.data as any[]).map((c: any) => ({
                    reason: c.reason,
                    doctor: c.doctor.fullName || "Médecin",
                    date: new Date(c.date).toLocaleDateString('fr-FR'),
                    signature: c.signature
                }));
                setConsultations(formattedHistory);
            }

            setLoading(false);
        };

        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-medical-primary border-t-transparent rounded-full animate-spin"></div>
                    <p className="font-bold text-gray-500 animate-pulse">Chargement de votre espace...</p>
                </div>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-gray-50/50">
            <Navbar />

            <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-medical-dark">Tableau de Bord</h1>
                        <p className="text-gray-500">Gérez vos informations de santé et votre carte numérique.</p>
                    </div>
                    <button className="bg-medical-primary hover:bg-medical-dark text-white px-6 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-medical-primary/20">
                        <PlusCircle className="w-5 h-5" />
                        Nouvelle Consultation
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column - Card & QR */}
                    <div className="space-y-8">
                        <section className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100">
                            <h2 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
                                <FileText className="w-5 h-5 text-medical-primary" />
                                Ma Carte Numérique
                            </h2>
                            <div className="flex flex-col items-center gap-6">
                                <HealthCardPreview
                                    name={patient.name}
                                    bloodGroup={patient.bloodGroup}
                                    patientId={patient.patientId}
                                />
                                <button
                                    onClick={downloadPDF}
                                    disabled={downloading}
                                    className="w-full py-4 bg-medical-dark hover:bg-black text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-xl disabled:opacity-50"
                                >
                                    {downloading ? "Génération..." : "Télécharger PDF (Format CNI)"}
                                </button>
                                <QRDisplay value={`https://santenum-carte.vercel.app/emergency/${patient.patientId}`} />
                            </div>
                        </section>

                        <section className="bg-medical-dark text-white p-6 rounded-[2rem] shadow-xl">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="bg-medical-primary/20 p-2 rounded-xl">
                                    <ShieldCheck className="w-6 h-6 text-medical-primary" />
                                </div>
                                <div>
                                    <h3 className="font-bold">Accès Sécurisé</h3>
                                    <p className="text-xs text-gray-400">Vos données sont cryptées.</p>
                                </div>
                            </div>
                            <p className="text-sm text-gray-300">
                                Seuls les médecins autorisés peuvent mettre à jour vos antécédents médicaux.
                            </p>
                        </section>
                    </div>

                    {/* Right Column - Medical Info */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Vital Info */}
                        <div className="grid sm:grid-cols-2 gap-6">
                            <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 group hover:border-medical-primary/20 transition-all">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="bg-red-50 p-3 rounded-2xl text-medical-accent">
                                        <AlertTriangle className="w-6 h-6" />
                                    </div>
                                    <h3 className="font-bold text-gray-800">Allergies</h3>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {patient.allergies.map((a: string) => (
                                        <span key={a} className="px-3 py-1 bg-red-50 text-medical-accent rounded-full text-sm font-bold border border-red-100">
                                            {a}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 group hover:border-medical-secondary/20 transition-all">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="bg-blue-50 p-3 rounded-2xl text-medical-secondary">
                                        <History className="w-6 h-6" />
                                    </div>
                                    <h3 className="font-bold text-gray-800">Traitements</h3>
                                </div>
                                <ul className="space-y-2">
                                    {patient.treatments.map((t: string) => (
                                        <li key={t} className="text-gray-600 text-sm flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 bg-medical-secondary rounded-full" />
                                            {t}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Consultations History */}
                        <section className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
                            <div className="flex items-center justify-between mb-8">
                                <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                                    <Calendar className="w-6 h-6 text-medical-primary" />
                                    Historique des Consultations
                                </h2>
                                <button className="text-sm text-medical-primary font-bold hover:underline">Voir tout</button>
                            </div>

                            <div className="space-y-4">
                                {consultations.map((c, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 hover:bg-white border border-transparent hover:border-gray-100 transition-all group">
                                        <div className="flex items-center gap-4">
                                            <div className="bg-white w-12 h-12 rounded-xl flex items-center justify-center shadow-sm font-bold text-medical-primary">
                                                {c.date.split(' ')[0]}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-gray-800">{c.reason}</h4>
                                                <p className="text-xs text-gray-500">{c.doctor} • {c.date}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="hidden sm:block text-right">
                                                <p className="text-[10px] text-gray-400 uppercase font-bold">Signé</p>
                                                <p className="text-[10px] font-mono text-green-600">{c.signature}</p>
                                            </div>
                                            <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-medical-primary transition-colors" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </main>
    );
}
