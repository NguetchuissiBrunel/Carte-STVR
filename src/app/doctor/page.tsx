'use client';

import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import { Search, User, ShieldAlert, FileText, ArrowRight } from 'lucide-react';
import { searchPatients } from '@/app/actions/health-actions';
import Link from 'next/link';

export default function DoctorSearchPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [results, setResults] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!searchTerm) return;

        setLoading(true);
        setSearched(true);

        try {
            const result = await searchPatients(searchTerm);
            if (result.success && result.data) {
                // Map fields to match UI expectations
                const mappedResults = (result.data as any[]).map((p: any) => ({
                    id: p.id,
                    full_name: p.fullName,
                    email: p.email
                }));
                setResults(mappedResults);
            } else {
                setResults([]);
            }
        } catch (error) {
            console.error('Search error:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-gray-50/50">
            <Navbar />

            <div className="pt-24 pb-12 px-4 max-w-4xl mx-auto">
                <div className="mb-12 text-center">
                    <h1 className="text-4xl font-bold text-medical-dark mb-4">Espace Médecin</h1>
                    <p className="text-gray-500">Recherchez un patient par nom ou par ID pour consulter son dossier ou créer une nouvelle consultation.</p>
                </div>

                <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100 mb-8">
                    <form onSubmit={handleSearch} className="flex gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Entrez le nom ou l'ID du patient..."
                                className="w-full pl-14 pr-6 py-5 bg-gray-50 border-none rounded-3xl focus:ring-2 focus:ring-medical-primary outline-none text-lg transition-all"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-medical-dark hover:bg-black text-white px-10 rounded-3xl font-bold transition-all shadow-xl shadow-medical-dark/10 disabled:opacity-50"
                        >
                            {loading ? 'Recherche...' : 'Rechercher'}
                        </button>
                    </form>
                </div>

                <div className="space-y-4">
                    {searched && results.length === 0 && !loading && (
                        <div className="bg-white p-12 rounded-[2.5rem] text-center border border-gray-100 italic text-gray-400">
                            Aucun patient trouvé pour "{searchTerm}".
                        </div>
                    )}

                    {results.map((patient) => (
                        <div key={patient.id} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:border-medical-primary/20 transition-all group flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 bg-medical-light rounded-2xl flex items-center justify-center text-medical-primary">
                                    <User className="w-8 h-8" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-medical-dark">{patient.full_name}</h3>
                                    <p className="text-sm text-gray-500 font-mono">ID: {patient.id.slice(0, 8).toUpperCase()}</p>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <Link
                                    href={`/emergency/${patient.id.slice(0, 8).toUpperCase()}`}
                                    className="px-6 py-3 bg-red-50 text-red-600 rounded-xl font-bold flex items-center gap-2 hover:bg-red-600 hover:text-white transition-all"
                                >
                                    <ShieldAlert className="w-4 h-4" />
                                    Urgence
                                </Link>
                                <Link
                                    href={`/consultation/${patient.id}`}
                                    className="px-6 py-3 bg-medical-primary text-white rounded-xl font-bold flex items-center gap-2 hover:bg-medical-dark transition-all shadow-lg shadow-medical-primary/20"
                                >
                                    <FileText className="w-4 h-4" />
                                    Dossier & Consultation
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
