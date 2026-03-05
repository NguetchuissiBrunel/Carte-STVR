'use client';

import React from 'react';
import { HeartPulse, Droplet } from 'lucide-react';

interface HealthCardProps {
    name: string;
    bloodGroup?: string;
    patientId: string;
}

const HealthCardPreview = ({ name, bloodGroup = "O+", patientId }: HealthCardProps) => {
    return (
        <div
            id="health-card"
            className="w-full max-w-sm aspect-[1.586/1] bg-gradient-to-br from-medical-primary to-medical-secondary rounded-[1.5rem] p-6 shadow-xl relative overflow-hidden text-white"
        >
            <div className="absolute top-0 right-0 p-4 opacity-10">
                <HeartPulse className="w-24 h-24" />
            </div>

            <div className="h-full flex flex-col justify-between relative z-10">
                <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                        <HeartPulse className="w-6 h-6" />
                        <span className="font-bold tracking-tight">SanteNum</span>
                    </div>
                    <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                        Carte Digitale
                    </div>
                </div>

                <div>
                    <p className="text-[10px] opacity-70 uppercase tracking-widest mb-1">Titulaire</p>
                    <h3 className="text-xl font-bold truncate">{name}</h3>
                    <p className="text-[10px] font-mono mt-1 opacity-70">ID: {patientId}</p>
                </div>

                <div className="flex justify-between items-end border-t border-white/20 pt-4">
                    <div>
                        <p className="text-[8px] opacity-70 uppercase mb-1">Groupe Sanguin</p>
                        <div className="flex items-center gap-1">
                            <Droplet className="w-4 h-4 text-medical-accent fill-medical-accent" />
                            <span className="font-bold text-lg">{bloodGroup}</span>
                        </div>
                    </div>
                    <div className="w-12 h-12 bg-white rounded-lg p-1">
                        <div className="w-full h-full bg-gray-200 rounded flex items-center justify-center">
                            <div className="w-6 h-6 border-2 border-medical-primary/20 rounded-sm italic text-[8px] text-medical-primary font-bold">QR</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HealthCardPreview;
