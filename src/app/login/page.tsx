import AuthForm from '@/components/auth/AuthForm';
import Navbar from '@/components/layout/Navbar';

export default function LoginPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />
            <div className="pt-32 pb-20 px-4">
                <AuthForm type="login" />
            </div>
        </main>
    );
}
