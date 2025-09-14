
"use client";

import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { LanguageProvider } from '@/hooks/use-language';
import { useEffect, useState } from 'react';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [direction, setDirection] = useState('rtl');

  return (
    <LanguageProvider onLanguageChange={setDirection}>
      <html lang="ar" dir={direction} className="!scroll-smooth">
        <head>
          <title>الرداعي للمقاولات والخدمات الهندسية | Al-Radaei Co. For Contracting & Eng. Services</title>
          <meta name="description" content="شركة رائدة في مجال المقاولات والخدمات الهندسية في اليمن، نقدم حلولاً متكاملة ومبتكرة لجميع أنواع المشاريع الإنشائية بأعلى معايير الجودة والأمان." />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800;900&family=Amiri:wght@400;700&family=Noto+Sans+Arabic:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
          <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Poppins:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
        </head>
        <body className="font-arabic antialiased">
          {children}
          <Toaster />
        </body>
      </html>
    </LanguageProvider>
  );
}
