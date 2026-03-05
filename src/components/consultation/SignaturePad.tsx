'use client';

import React, { useRef, useState } from 'react';
import { PenTool, RotateCcw, Check } from 'lucide-react';

const SignaturePad = ({ onSave }: { onSave: (signature: string) => void }) => {
    // We'll use a simple canvas for now since react-signature-canvas is still installing
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isSigned, setIsSigned] = useState(false);

    // Simple drawing logic as fallback
    const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#000';

        const rect = canvas.getBoundingClientRect();
        const x = ('touches' in e) ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
        const y = ('touches' in e) ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

        ctx.beginPath();
        ctx.moveTo(x, y);
        setIsSigned(true);
    };

    const draw = (e: React.MouseEvent | React.TouchEvent) => {
        if (!isSigned) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const rect = canvas.getBoundingClientRect();
        const x = ('touches' in e) ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
        const y = ('touches' in e) ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

        ctx.lineTo(x, y);
        ctx.stroke();
    };

    const clear = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        setIsSigned(false);
    };

    const save = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        onSave(canvas.toDataURL());
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                    <PenTool className="w-4 h-4 text-medical-primary" />
                    Signature du Médecin
                </label>
                <button
                    onClick={clear}
                    className="text-xs text-gray-400 hover:text-medical-accent flex items-center gap-1 transition-colors"
                >
                    <RotateCcw className="w-3 h-3" />
                    Effacer
                </button>
            </div>

            <div className="relative border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50 overflow-hidden">
                <canvas
                    ref={canvasRef}
                    width={400}
                    height={150}
                    className="w-full h-auto cursor-crosshair touch-none"
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={() => setIsSigned(false)}
                    onTouchStart={startDrawing}
                    onTouchMove={draw}
                    onTouchEnd={() => setIsSigned(false)}
                />
                {!isSigned && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-gray-300 text-sm italic">
                        Signez ici...
                    </div>
                )}
            </div>

            <button
                onClick={save}
                className="w-full py-3 bg-medical-dark hover:bg-black text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2"
            >
                <Check className="w-4 h-4" />
                Confirmer la Signature
            </button>
        </div>
    );
};

export default SignaturePad;
