'use client';

import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/home/Hero';
import Footer from '@/components/layout/Footer';
import { Shield, Smartphone, Heart, UserCheck } from 'lucide-react';

export default function Home() {
  const steps = [
    {
      title: "Inscrivez-vous",
      desc: "Créez votre profil en quelques minutes et renseignez vos infos médicales vitales.",
      icon: <UserCheck className="w-8 h-8 text-medical-primary" />,
    },
    {
      title: "Générez votre carte",
      desc: "Obtenez un QR code unique lié à vos données cryptées.",
      icon: <Smartphone className="w-8 h-8 text-medical-primary" />,
    },
    {
      title: "Soyez protégé",
      desc: "En cas d'urgence, les secouristes scannent votre QR code pour agir vite.",
      icon: <Shield className="w-8 h-8 text-medical-primary" />,
    },
  ];

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />

      {/* Concept Section */}
      <section id="concept" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-medical-dark mb-4">
              Comment ça marche ?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Une solution simple et efficace pour garantir que vos informations vitales sont toujours avec vous.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {steps.map((step, i) => (
              <div key={i} className="p-8 rounded-3xl bg-medical-light border border-medical-primary/5 hover:border-medical-primary/20 transition-all group">
                <div className="mb-6 bg-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-medical-dark mb-4">{step.title}</h3>
                <p className="text-gray-600 line-height-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Focus */}
      <section className="py-24 bg-medical-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-medical-dark rounded-[3rem] p-12 md:p-20 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-medical-primary/20 rounded-full blur-3xl -z-10" />

            <div className="max-w-3xl">
              <Heart className="w-12 h-12 text-medical-accent mb-8 animate-pulse" />
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                Chaque seconde compte en cas d'urgence.
              </h2>
              <p className="text-xl text-gray-300 mb-10 leading-relaxed">
                Le groupe sanguin, les allergies ou les traitements en cours peuvent décider du succès d'une intervention. Ne laissez pas le hasard décider pour vous.
              </p>
              <button className="px-10 py-5 bg-medical-accent hover:bg-red-600 text-white rounded-2xl font-bold text-xl transition-all shadow-xl shadow-red-500/20">
                Commencer gratuitement
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
