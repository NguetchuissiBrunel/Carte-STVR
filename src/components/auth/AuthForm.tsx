'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, Lock, User, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { login as loginAction, register as registerAction } from '@/app/actions/auth-actions';
import { setCurrentUser } from '@/lib/auth-helper';

interface AuthFormProps {
    type: 'login' | 'register';
}

const AuthForm = ({ type }: AuthFormProps) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [role, setRole] = useState<'patient' | 'doctor'>('patient');

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        if (type === 'register' && password.length < 6) {
            setError('Le mot de passe doit contenir au moins 6 caractères.');
            setLoading(false);
            return;
        }

        if (type === 'register' && !fullName) {
            setError('Veuillez entrer votre nom complet.');
            setLoading(false);
            return;
        }

        try {
            if (type === 'register') {
                const result = await registerAction({
                    email,
                    password,
                    fullName,
                    role,
                });

                if (!result.success) {
                    throw new Error(result.error);
                }

                // Sync client-side state
                setCurrentUser(result.data);

                alert('Compte créé avec succès !');
                window.location.href = '/dashboard';
            } else {
                const result = await loginAction({
                    email,
                    password,
                });

                if (!result.success) {
                    throw new Error(result.error);
                }

                // Sync client-side state
                setCurrentUser(result.data);
                window.location.href = '/dashboard';
            }
        } catch (err: any) {
            setError(err.message || 'Une erreur est survenue');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md mx-auto">
            <div className="mb-10 text-center">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {type === 'login' ? 'Bon retour parmi nous' : 'Créez votre compte'}
                </h1>
                <p className="text-gray-500">
                    {type === 'login'
                        ? 'Accédez à votre espace santé sécurisé.'
                        : 'Rejoignez SanteNum pour sécuriser vos données médicales.'}
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {type === 'register' && (
                    <>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Rôle</label>
                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    type="button"
                                    onClick={() => setRole('patient')}
                                    className={`py-3 px-4 rounded-xl border-2 transition-all flex items-center justify-center gap-2 ${role === 'patient'
                                        ? 'border-medical-primary bg-medical-light text-medical-primary font-bold'
                                        : 'border-gray-100 bg-white text-gray-500 hover:border-gray-200'
                                        }`}
                                >
                                    <User className="w-4 h-4" />
                                    Patient
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setRole('doctor')}
                                    className={`py-3 px-4 rounded-xl border-2 transition-all flex items-center justify-center gap-2 ${role === 'doctor'
                                        ? 'border-medical-secondary bg-blue-50 text-medical-secondary font-bold'
                                        : 'border-gray-100 bg-white text-gray-500 hover:border-gray-200'
                                        }`}
                                >
                                    <ShieldCheck className="w-4 h-4" />
                                    Médecin
                                </button>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Nom complet</label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="text"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border-transparent focus:bg-white focus:ring-2 focus:ring-medical-primary rounded-2xl transition-all outline-none"
                                    placeholder="Jean Dupont"
                                    required
                                />
                            </div>
                        </div>
                    </>
                )}

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Adresse Email</label>
                    <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-12 pr-4 py-4 bg-gray-50 border-transparent focus:bg-white focus:ring-2 focus:ring-medical-primary rounded-2xl transition-all outline-none"
                            placeholder="votre@email.com"
                            required
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Mot de passe</label>
                    <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full pl-12 pr-4 py-4 bg-gray-50 border-transparent focus:bg-white focus:ring-2 focus:ring-medical-primary rounded-2xl transition-all outline-none"
                            placeholder="••••••••"
                            required
                        />
                    </div>
                </div>

                {error && (
                    <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100 italic">
                        {error}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-medical-dark hover:bg-black text-white rounded-2xl font-bold shadow-xl transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
                >
                    {loading ? 'Chargement...' : (type === 'login' ? 'Se connecter' : 'Créer un compte')}
                    {!loading && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
                </button>
            </form>

            <div className="mt-8 text-center text-sm text-gray-500">
                {type === 'login' ? (
                    <p>
                        Pas encore de compte ?{' '}
                        <Link href="/register" className="text-medical-primary font-bold hover:underline">
                            S'inscrire gratuitement
                        </Link>
                    </p>
                ) : (
                    <p>
                        Déjà un compte ?{' '}
                        <Link href="/login" className="text-medical-primary font-bold hover:underline">
                            Se connecter
                        </Link>
                    </p>
                )}
            </div>
        </div>
    );
};

export default AuthForm;
