
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getAuth, signInWithEmailAndPassword, setPersistence, browserLocalPersistence } from 'firebase/auth';
import { app } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { useLanguage } from '@/hooks/use-language';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const { t } = useLanguage();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const auth = getAuth(app);

    try {
        await setPersistence(auth, browserLocalPersistence)
        await signInWithEmailAndPassword(auth, email, password);
        toast({
            title: t('loginSuccessTitle'),
            description: t('loginSuccessDescription'),
        });
        router.push('/admin');
    } catch (error: any) {
        console.error('Login error:', error);
        setError(error.message);
        toast({
            title: t('loginErrorTitle'),
            description: t('loginErrorDescription'),
            variant: "destructive",
        });
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
        <Header />
        <main className="flex-1 flex items-center justify-center container mx-auto px-6 py-12">
            <Card className="w-full max-w-md shadow-large">
                <CardHeader>
                    <CardTitle className="text-2xl font-bold text-primary-custom">{t('adminLoginTitle')}</CardTitle>
                    <CardDescription>{t('adminLoginDescription')}</CardDescription>
                </CardHeader>
                <form onSubmit={handleLogin}>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="email">{t('loginLabelEmail')}</Label>
                            <Input
                            id="email"
                            type="email"
                            placeholder="m@example.com"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password">{t('loginLabelPassword')}</Label>
                            <Input 
                                id="password" 
                                type="password" 
                                required 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                         {error && <p className="text-sm font-medium text-destructive">{error}</p>}
                    </CardContent>
                    <CardFooter>
                        <Button type="submit" className="w-full btn-primary" disabled={loading}>
                            {loading ? t('loginButtonLoading') : t('loginButton')}
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </main>
        <Footer />
    </div>
  );
}
