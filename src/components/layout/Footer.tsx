import React from 'react';
import { HeartPulse, Github, Twitter, Mail } from 'lucide-react';
import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="bg-medical-dark text-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="flex items-center space-x-2 mb-6">
                            <div className="bg-medical-primary p-1.5 rounded-lg">
                                <HeartPulse className="w-5 h-5 text-white" />
                            </div>
                            <span className="font-bold text-xl tracking-tight">
                                Sante<span className="text-medical-primary">Num</span>
                            </span>
                        </Link>
                        <p className="text-gray-400 max-w-sm mb-6">
                            La solution camerounaise pour un accès rapide aux informations médicales vitales. Sécurisé, rapide et accessible partout.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-medical-primary transition-colors">
                                <Github className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-medical-primary transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-medical-primary transition-colors">
                                <Mail className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="font-bold mb-6">Plateforme</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li><Link href="/" className="hover:text-medical-primary transition-colors">Accueil</Link></li>
                            <li><Link href="#concept" className="hover:text-medical-primary transition-colors">Comment ça marche</Link></li>
                            <li><Link href="/register" className="hover:text-medical-primary transition-colors">Créer un compte</Link></li>
                            <li><Link href="/emergency" className="hover:text-medical-primary transition-colors">Portail Urgence</Link></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="font-bold mb-6">Légal</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li><Link href="#" className="hover:text-medical-primary transition-colors">Confidentialité</Link></li>
                            <li><Link href="#" className="hover:text-medical-primary transition-colors">CGU</Link></li>
                            <li><Link href="#" className="hover:text-medical-primary transition-colors">Sécurité des données</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:row justify-between items-center text-sm text-gray-500">
                    <p>© {new Date().getFullYear()} SanteNum. Tous droits réservés.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <span>Développé avec ❤️ pour la santé.</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
