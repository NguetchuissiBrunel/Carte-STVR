import { QrCode, Download, Share2 } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

const QRDisplay = ({ value = "https://santenum.cm/emergency/123" }: { value?: string }) => {
    return (
        <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center">
            <div className="w-48 h-48 bg-white p-2 rounded-2xl flex items-center justify-center mb-6 relative group overflow-hidden border-2 border-medical-light">
                <QRCodeSVG
                    value={value}
                    size={160}
                    level="H"
                    includeMargin={false}
                    className="group-hover:scale-105 transition-transform"
                />
            </div>

            <div className="w-full flex gap-3">
                <button className="flex-1 py-3 bg-medical-primary/10 text-medical-primary rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-medical-primary hover:text-white transition-all">
                    <Download className="w-4 h-4" />
                    Scanner
                </button>
                <button className="flex-1 py-3 bg-gray-50 text-gray-400 rounded-xl font-bold flex items-center justify-center gap-2 cursor-not-allowed">
                    <Share2 className="w-4 h-4" />
                    Partager
                </button>
            </div>
        </div>
    );
};

export default QRDisplay;
