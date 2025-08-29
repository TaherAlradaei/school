
'use client';

import { useState, useEffect } from 'react';
import { firestore } from '@/lib/firebase';
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableCaption } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/hooks/use-language';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';

interface Submission {
  id: string;
  name: string;
  email: string;
  phone: string;
  projectType: string;
  message: string;
  submittedAt: {
    seconds: number;
    nanoseconds: number;
  } | null;
}

export default function AdminPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { t } = useLanguage();

  useEffect(() => {
    try {
        const submissionsCollection = collection(firestore, 'submissions');
        const q = query(submissionsCollection, orderBy('submittedAt', 'desc'));

        const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const subs = querySnapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        } as Submission));
        setSubmissions(subs);
        setLoading(false);
        setError(null);
        }, (err) => {
            console.error("Error fetching submissions:", err);
            setError("Failed to fetch submissions. Please ensure you have configured your Firestore security rules in the Firebase console. For now, you can set them to allow reads for testing: 'rules_version = \"2\"; service cloud.firestore { match /databases/{database}/documents { match /{document=**} { allow read, write: if true; } } }'");
            setLoading(false);
        });

        return () => unsubscribe();
    } catch (e: any) {
        console.error("Error setting up Firestore listener:", e);
        setError(e.message);
        setLoading(false);
    }
  }, []);

  const formatTimestamp = (timestamp: Submission['submittedAt']) => {
    if (!timestamp) return 'N/A';
    const date = new Date(timestamp.seconds * 1000 + timestamp.nanoseconds / 1000000);
    return date.toLocaleString();
  };

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Header />
      <main className="flex-1 container mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold text-primary-custom mb-8">{t('adminDashboardTitle')}</h1>
        
        {error && (
            <Alert variant="destructive" className="mb-8">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Error Fetching Data</AlertTitle>
                <AlertDescription>
                    {error}
                </AlertDescription>
            </Alert>
        )}

        <div className="bg-white rounded-2xl shadow-large p-8">
            <h2 className="text-2xl font-semibold text-primary-custom mb-6">{t('quotationRequestsTitle')}</h2>
            <div className="overflow-x-auto">
                <Table>
                    <TableCaption>{loading ? t('loadingSubmissions') : (submissions.length > 0 ? t('submissionsCaption') : t('noSubmissions'))}</TableCaption>
                    <TableHeader>
                        <TableRow>
                        <TableHead className="w-[180px] whitespace-nowrap">{t('submittedAtHeader')}</TableHead>
                        <TableHead>{t('nameHeader')}</TableHead>
                        <TableHead>{t('emailHeader')}</TableHead>
                        <TableHead>{t('phoneHeader')}</TableHead>
                        <TableHead>{t('projectTypeHeader')}</TableHead>
                        <TableHead>{t('messageHeader')}</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {submissions.map((sub) => (
                            <TableRow key={sub.id}>
                                <TableCell className="font-medium whitespace-nowrap">{formatTimestamp(sub.submittedAt)}</TableCell>
                                <TableCell>{sub.name}</TableCell>
                                <TableCell>{sub.email}</TableCell>
                                <TableCell>{sub.phone}</TableCell>
                                <TableCell>
                                    <Badge variant="secondary">{sub.projectType}</Badge>
                                </TableCell>
                                <TableCell className="max-w-xs truncate">{sub.message}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
            {!loading && submissions.length === 0 && !error && (
                <p className="text-center text-gray-500 py-8">{t('noSubmissions')}</p>
            )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
