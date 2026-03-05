'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Share2, ArrowRight, HeartPulse } from 'lucide-react';
import Link from 'next/link';

const Hero = () => {
    return (
        <section className="relative pt-32 pb-20 overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] -z-10 bg-gradient-to-b from-medical-light to-transparent opacity-50" />
            <div className="absolute top-20 right-0 w-64 h-64 bg-medical-secondary/10 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-medical-primary/10 rounded-full blur-3xl -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
                    {/* Text Content */}
                    <div className="text-center lg:text-left">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-medical-primary uppercase bg-medical-light rounded-full">
                                Solution Santé Numérique
                            </span>
                            <h1 className="text-5xl md:text-6xl font-extrabold text-medical-dark leading-tight mb-6">
                                Votre santé, accessible en <span className="text-medical-secondary">un clic</span>.
                            </h1>
                            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
                                La carte de santé numérique qui sauve des vies. Stockez vos informations vitales en toute sécurité et permettez un accès rapide aux services d'urgence.
                            </p>

                            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                                <Link
                                    href="/register"
                                    className="px-8 py-4 bg-medical-primary hover:bg-medical-dark text-white rounded-2xl font-bold text-lg transition-all shadow-xl shadow-medical-primary/20 flex items-center justify-center gap-2 group"
                                >
                                    Créer ma carte
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Link>
                                <Link
                                    href="#concept"
                                    className="px-8 py-4 bg-white hover:bg-gray-50 text-medical-dark border border-gray-100 rounded-2xl font-bold text-lg transition-all shadow-sm flex items-center justify-center gap-2"
                                >
                                    Découvrir le concept
                                </Link>
                            </div>

                            {/* Trust Indicators */}
                            <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 text-sm text-gray-500 font-medium">
                                <div className="flex items-center gap-2">
                                    <ShieldCheck className="w-5 h-5 text-green-500" />
                                    Données cryptées
                                </div>
                                <div className="flex items-center gap-2">
                                    <Zap className="w-5 h-5 text-yellow-500" />
                                    Accès instantané
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Visual Element / Mockup */}
                    <div className="mt-16 lg:mt-0 relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="relative z-10"
                        >
                            {/* Card Mockup */}
                            <div className="w-full max-w-md mx-auto aspect-[1.586/1] bg-gradient-to-br from-medical-primary to-medical-secondary rounded-[2rem] p-8 shadow-2xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-40 transition-opacity">
                                    <HeartPulse className="w-32 h-32 text-white" />
                                </div>

                                <div className="h-full flex flex-col justify-between relative z-10">
                                    <div className="flex justify-between items-start">
                                        <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
                                            <HeartPulse className="w-8 h-8 text-white" />
                                        </div>
                                        <div className="text-right text-white">
                                            <p className="text-xs opacity-80 uppercase tracking-widest font-bold">Carte Santé</p>
                                            <p className="text-lg font-bold">Numérique</p>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="w-24 h-24 bg-white p-2 rounded-2xl shadow-lg ml-auto">
                                            {/* Placeholder for QR Code */}
                                            <div className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center">
                                                <Share2 className="w-8 h-8 text-medical-primary" />
                                            </div>
                                        </div>
                                        <div className="text-white">
                                            <p className="text-sm opacity-80">Titulaire de la carte</p>
                                            <p className="text-xl font-bold tracking-tight">Jean Dupont</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Floating elements */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 z-20"
                            >
                                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                    <ShieldCheck className="w-6 h-6 text-green-600" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400">Sécurité</p>
                                    <p className="text-sm font-bold text-gray-800">100% Crypté</p>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
