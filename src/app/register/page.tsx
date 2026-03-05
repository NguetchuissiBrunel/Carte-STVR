import AuthForm from '@/components/auth/AuthForm';
import Navbar from '@/components/layout/Navbar';

export default function RegisterPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />
            <div className="pt-32 pb-20 px-4">
                <AuthForm type="register" />
            </div>
        </main>
    );
}
