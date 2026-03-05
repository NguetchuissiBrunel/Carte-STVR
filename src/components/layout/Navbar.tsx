'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { HeartPulse, Menu, X, User, Activity, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import { getCurrentUser, clearCurrentUser } from '@/lib/auth-helper';
import { logout as logoutAction } from '@/app/actions/auth-actions';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);

        // Check Auth State using helper
        const currentUser = getCurrentUser();
        setUser(currentUser);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const handleLogout = async () => {
        await logoutAction();
        clearCurrentUser();
        window.location.href = '/';
    };

    const navLinks = [
        { name: 'Accueil', href: '/' },
        { name: 'Concept', href: '/#concept' },
    ];

    return (
        <nav
            className={cn(
                'fixed top-0 w-full z-50 transition-all duration-300',
                scrolled ? 'bg-white/80 backdrop-blur-md shadow-md py-2' : 'bg-transparent py-4'
            )}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2 group">
                        <div className="bg-medical-primary p-2 rounded-lg group-hover:rotate-12 transition-transform duration-300">
                            <HeartPulse className="w-6 h-6 text-white" />
                        </div>
                        <span className={cn(
                            "font-bold text-xl tracking-tight transition-colors duration-300",
                            "text-medical-dark"
                        )}>
                            Sante<span className="text-medical-primary">Num</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-gray-600 hover:text-medical-primary font-medium transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}

                        {user ? (
                            <div className="flex items-center gap-4">
                                <Link
                                    href="/dashboard"
                                    className="text-medical-primary font-bold hover:underline flex items-center gap-2"
                                >
                                    <Activity className="w-4 h-4" />
                                    <span>Tableau de Bord</span>
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-2.5 rounded-full font-semibold transition-all flex items-center space-x-2"
                                >
                                    <LogOut className="w-4 h-4" />
                                    <span>Déconnexion</span>
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-3">
                                <Link
                                    href="/login"
                                    className="text-gray-600 hover:text-medical-primary font-bold px-4 py-2"
                                >
                                    Connexion
                                </Link>
                                <Link
                                    href="/register"
                                    className="bg-medical-primary hover:bg-medical-dark text-white px-6 py-2.5 rounded-full font-semibold transition-all shadow-lg hover:shadow-medical-primary/20 flex items-center space-x-2"
                                >
                                    <User className="w-4 h-4" />
                                    <span>S'inscrire</span>
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-600 hover:text-medical-primary p-2"
                        >
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Nav */}
            {isOpen && (
                <div className="md:hidden bg-white/95 backdrop-blur-lg border-b border-gray-100">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="block px-3 py-2 text-gray-600 hover:text-medical-primary font-medium"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        {user ? (
                            <>
                                <Link
                                    href="/dashboard"
                                    className="block px-3 py-2 text-medical-primary font-bold"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Mon Tableau de bord
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="w-full text-left px-3 py-2 text-red-600 font-bold"
                                >
                                    Déconnexion
                                </button>
                            </>
                        ) : (
                            <div className="space-y-1 mt-4 p-2">
                                <Link
                                    href="/login"
                                    className="block w-full text-center py-2 text-gray-600 font-bold"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Connexion
                                </Link>
                                <Link
                                    href="/register"
                                    className="block w-full text-center py-3 bg-medical-primary text-white rounded-xl font-bold"
                                    onClick={() => setIsOpen(false)}
                                >
                                    S'inscrire
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
