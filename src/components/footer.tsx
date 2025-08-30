
"use client";

import { Twitter, Linkedin, Facebook, Shield } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';
import Link from 'next/link';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                <div className="md:col-span-2">
                    <h3 className="font-decorative text-2xl font-bold mb-4">{t('footerCompanyName')}</h3>
                    <p className="text-gray-300 mb-6 leading-relaxed">
                        {t('footerDescription')}
                    </p>
                    <div className="flex space-x-4">
                        <a href="#" className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                            <Twitter className="w-5 h-5" />
                        </a>
                        <a href="#" className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                            <Facebook className="w-5 h-5" />
                        </a>
                        <a href="#" className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                            <Linkedin className="w-5 h-5" />
                        </a>
                    </div>
                </div>
                
                <div>
                    <h4 className="font-semibold text-lg mb-4">{t('footerQuickLinks')}</h4>
                    <ul className="space-y-2 text-gray-300">
                        <li><a href="/#about" className="hover:text-white transition-colors">{t('navAbout')}</a></li>
                        <li><a href="/#services" className="hover:text-white transition-colors">{t('navServices')}</a></li>
                        <li><a href="/#projects" className="hover:text-white transition-colors">{t('navProjects')}</a></li>
                        <li><a href="/#contact" className="hover:text-white transition-colors">{t('navContact')}</a></li>
                        <li>
                            <Link href="/login" className="hover:text-white transition-colors flex items-center gap-2">
                                <Shield className="w-4 h-4" />
                                {t('adminLoginLink')}
                            </Link>
                        </li>
                    </ul>
                </div>
                
                <div>
                    <h4 className="font-semibold text-lg mb-4">{t('footerServicesTitle')}</h4>
                    <ul className="space-y-2 text-gray-300">
                        <li><a href="/#services" className="hover:text-white transition-colors">{t('footerService1')}</a></li>
                        <li><a href="/#services" className="hover:text-white transition-colors">{t('footerService2')}</a></li>
                        <li><a href="/#services" className="hover:text-white transition-colors">{t('footerService3')}</a></li>
                        <li><a href="/#services" className="hover:text-white transition-colors">{t('footerService4')}</a></li>
                    </ul>
                </div>
            </div>
            
            <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
                <p className="text-gray-400 text-sm mb-4 md:mb-0">
                    {t('footerCopyright')}
                </p>
                <div className="flex space-x-6 text-sm text-gray-400">
                    <a href="#" className="hover:text-white transition-colors">{t('footerPrivacy')}</a>
                    <a href="#" className="hover:text-white transition-colors">{t('footerTerms')}</a>
                </div>
            </div>
        </div>
    </footer>
  );
}
