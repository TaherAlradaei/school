
'use client';

import { useState, useEffect } from 'react';
import { firestore } from '@/lib/firebase';
import { collection, onSnapshot, orderBy, query, Timestamp, doc, deleteDoc } from 'firebase/firestore';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableCaption } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/hooks/use-language';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, LogOut, Download, Trash2 } from 'lucide-react';
import { withAuth } from '@/components/with-auth';
import type { User } from 'firebase/auth';
import { getAuth, signOut } from 'firebase/auth';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { useToast } from '@/hooks/use-toast';


interface Submission {
  id: string;
  name: string;
  email: string;
  phone: string;
  projectType: string;
  message: string;
  submittedAt: Timestamp | null;
}

function AdminPage({ user }: { user: User }) {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { t } = useLanguage();
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    let unsubscribe: () => void;
    try {
        const submissionsCollection = collection(firestore, 'submissions');
        const q = query(submissionsCollection, orderBy('submittedAt', 'desc'));

        unsubscribe = onSnapshot(q, (querySnapshot) => {
        const subs = querySnapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        } as Submission));
        setSubmissions(subs);
        setLoading(false);
        setError(null);
        }, (err) => {
            console.error("Error fetching submissions:", err);
            setError("Failed to fetch submissions. Please ensure you have configured your Firestore security rules in the Firebase console. For now, you can set them to allow reads for testing: 'rules_version = \"2\"; service cloud.firestore { match /databases/{database}/documents { match /submissions/{submissionId} { allow read, list, delete: if request.auth != null; allow create: if true; } } }'");
            setLoading(false);
        });

    } catch (e: any) {
        console.error("Error setting up Firestore listener:", e);
        setError(`An unexpected error occurred: ${e.message}. Check the console for more details.`);
        setLoading(false);
    }

    return () => {
        if (unsubscribe) {
            unsubscribe();
        }
    };
  }, []);

  const handleSignOut = async () => {
    const auth = getAuth();
    try {
      await signOut(auth);
      router.push('/login');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(firestore, "submissions", id));
      toast({
        title: "Success",
        description: "Submission deleted successfully.",
      });
    } catch (error) {
      console.error("Error deleting submission: ", error);
      toast({
        title: "Error",
        description: "Failed to delete submission.",
        variant: "destructive",
      });
    }
  };

  const handleExport = () => {
    const headers = ["Submitted At", "Name", "Email", "Phone", "Project Type", "Message"];
    const rows = submissions.map(sub => [
      formatTimestamp(sub.submittedAt),
      `"${sub.name.replace(/"/g, '""')}"`,
      `"${sub.email.replace(/"/g, '""')}"`,
      `"${sub.phone.replace(/"/g, '""')}"`,
      `"${sub.projectType.replace(/"/g, '""')}"`,
      `"${sub.message.replace(/"/g, '""')}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n" 
      + rows.map(e => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "submissions.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };


  const formatTimestamp = (timestamp: Submission['submittedAt']) => {
    if (!timestamp) return 'N/A';
    return timestamp.toDate().toLocaleString();
  };

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Header />
      <main className="flex-1 container mx-auto px-6 py-12">
        <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
            <h1 className="text-4xl font-bold text-primary-custom">{t('adminDashboardTitle')}</h1>
            <div className="flex items-center gap-2">
                 <Button variant="outline" onClick={handleExport} disabled={submissions.length === 0}>
                    <Download className="mr-2 h-4 w-4" />
                    Export to CSV
                </Button>
                <Button variant="outline" onClick={handleSignOut}>
                    <LogOut className="mr-2 h-4 w-4" />
                    {t('signOutButton')}
                </Button>
            </div>
        </div>
        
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
                            <TableHead className="text-right">Actions</TableHead>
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
                                <TableCell className="text-right">
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <Button variant="ghost" size="icon">
                                                <Trash2 className="h-4 w-4 text-destructive" />
                                            </Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    This action cannot be undone. This will permanently delete the submission.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction onClick={() => handleDelete(sub.id)} className="bg-destructive hover:bg-destructive/90">
                                                    Delete
                                                </AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </TableCell>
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

export default withAuth(AdminPage);
