
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { useLanguage } from '@/hooks/use-language';

const navItems = [
  { href: "#about", key: "navAbout" },
  { href: "#services", key: "navServices" },
  { href: "#projects", key: "navProjects" },
  { href: "#contact", key: "navContact" },
];

export function Header() {
  const { t, currentLang, toggleLanguage } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`nav-enhanced sticky top-0 z-50 animate-fade-in ${isScrolled ? 'shadow-md' : ''}`}>
        <div className="container mx-auto px-6 py-5 flex items-center justify-between relative">
            <Link href="/" className="logo-and-name text-primary-custom hover:text-blue-700 transition-colors">
              <Image 
                src="https://storage.googleapis.com/stabl-media/logos/alradaei-logo.png" 
                alt="Al-Radaei Logo" 
                width={40}
                height={40}
                className="h-10 w-auto"
              />
              <span className="font-decorative text-3xl font-bold company-name-text">{t('companyName')}</span>
            </Link>
            
            <nav className="hidden md:flex items-center space-x-8 text-secondary-custom font-medium">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="hover:text-primary-custom transition-all duration-300 hover:font-semibold">
                  {t(item.key)}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <div className="lang-toggle-container animate-scale-in">
                  <button onClick={toggleLanguage} className="btn-primary-small hover-glow">
                      {currentLang === 'ar' ? 'English' : 'العربية'}
                  </button>
              </div>

              <div className="md:hidden">
                <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="p-3 rounded-xl hover:bg-gray-100 transition-colors">
                      <Menu className="h-6 w-6" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-3/4">
                    <div className="flex flex-col gap-6 p-6">
                      <Link href="/" className="logo-and-name text-primary-custom">
                        <Image 
                          src="https://storage.googleapis.com/stabl-media/logos/alradaei-logo.png" 
                          alt="Al-Radaei Logo" 
                          width={40}
                          height={40}
                          className="h-10 w-auto"
                        />
                        <span className="font-decorative text-2xl font-bold">{t('companyName')}</span>
                      </Link>
                      <nav className="flex flex-col gap-4 mt-8">
                        {navItems.map((item) => (
                          <SheetClose asChild key={item.href}>
                            <Link href={item.href} onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-secondary-custom transition-colors hover:text-primary-custom">
                              {t(item.key)}
                            </Link>
                          </SheetClose>
                        ))}
                      </nav>
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
            </div>
        </div>
    </header>
  );
}

    