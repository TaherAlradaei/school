
"use client";

import Image from 'next/image';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ContactForm } from '@/components/contact-form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useLanguage } from '@/hooks/use-language';
import { Building, Hammer, Palette, ShieldCheck, Lightbulb, ClipboardList, MapPin, Phone, Mail } from 'lucide-react';

const services = [
  {
    icon: <Building className="h-10 w-10 text-white" />,
    key: 'service1',
    tags: ['مباني سكنية', 'مباني تجارية', 'منشآت صناعية']
  },
  {
    icon: <Palette className="h-10 w-10 text-white" />,
    key: 'service2',
    tags: ['تشطيبات داخلية', 'أعمال كهرباء', 'أعمال سباكة']
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-white" />,
    key: 'service3',
    tags: ['ضمان شامل', 'تسليم في الموعد', 'متابعة مستمرة']
  },
  {
    icon: <Lightbulb className="h-10 w-10 text-white" />,
    key: 'service4',
    tags: ['تصميم معماري', 'استشارات هندسية', 'دراسات جدوى']
  },
  {
    icon: <Hammer className="h-10 w-10 text-white" />,
    key: 'service5',
    tags: ['صيانة دورية', 'تطوير وتحديث', 'إعادة تأهيل']
  },
  {
    icon: <ClipboardList className="h-10 w-10 text-white" />,
    key: 'service6',
    tags: ['تخطيط دقيق', 'متابعة مستمرة', 'إدارة الميزانية']
  },
];

const projects = [
  {
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjBidWlsZGluZ3xlbnwwfHx8fDE3NTU5MTYyMjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    hint: 'educational building',
    key: 'project1',
  },
  {
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxzb3J0cyUyMGZpZWxkfGVufDB8fHx8MTc1NTkxNjI4N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    hint: 'sports field',
    key: 'project2',
  },
  {
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHx2aWxsYSUyMGJ1aWxkaW5nfGVufDB8fHx8MTc1NTkxNjMyNnww&ixlib=rb-4.1.0&q=80&w=1080',
    hint: 'villa building',
    key: 'project3',
  },
];

export default function Home() {
  const { t, currentLang } = useLanguage();

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 bg-pattern">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-cover bg-center min-h-[80vh] flex items-center justify-center text-white overflow-hidden" style={{backgroundImage: "linear-gradient(135deg, rgba(30, 64, 175, 0.8), rgba(59, 130, 246, 0.6)), url('https://images.unsplash.com/photo-1554462523-a5d5a6b0143a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxjb25zdHJ1Y3Rpb24lMjBzaXRlfGVufDB8fHx8MTc1NTkxMzQ5MXww&ixlib=rb-4.1.0&q=80&w=1080')"}} data-ai-hint="construction site">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/70 via-blue-800/60 to-blue-700/70"></div>
            <div className="z-10 text-center px-6 max-w-5xl animate-slide-up">
                <h1 className="text-hero font-arabic mb-6 text-white drop-shadow-lg">
                    {t('heroTitle')}
                </h1>
                <p className="text-body-large max-w-3xl mx-auto mb-10 text-gray-100 leading-relaxed">
                    {t('heroText')}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <a href="#contact" className="btn-primary hover-glow">
                        {t('heroButton')}
                    </a>
                    <a href="#projects" className="btn-secondary text-white border-white hover:bg-white hover:text-blue-900">
                        {t('heroButtonSecondary')}
                    </a>
                </div>
            </div>
            
            <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
            <div className="absolute bottom-32 right-16 w-16 h-16 bg-yellow-400/20 rounded-full animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-green-400/15 rounded-full animate-pulse delay-500"></div>
        </section>

        {/* About Us Section */}
        <section id="about" className="py-20 bg-white">
            <div className="container mx-auto px-6 md:flex items-center gap-16">
                <div className="md:w-1/2 mb-12 md:mb-0 animate-slide-up">
                    <div className="relative">
                        <Image src="https://images.unsplash.com/photo-1639380366818-6053eb8f174c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxzbWFsbCUyMGJ1aWxkaW5nJTIwdW5kZXIlMjBjb25zdHJ1Y3Rpb25zJTIwfGVufDB8fHx8MTc1NTkxMzU3Mnww&ixlib=rb-4.1.0&q=80&w=1080" alt={t('aboutTitle')} width={800} height={600} className="rounded-2xl shadow-large hover-lift w-full h-96 object-cover" data-ai-hint="building construction"/>
                        <div className="absolute -bottom-6 -right-6 bg-gradient-primary text-white p-6 rounded-2xl shadow-large">
                            <div className="text-3xl font-bold">13+</div>
                            <div className="text-sm">{t('yearsExperience')}</div>
                        </div>
                    </div>
                </div>
                <div className="md:w-1/2 animate-slide-up">
                    <div className="mb-4">
                        <span className="text-secondary-custom font-semibold text-lg">{t('aboutUsTag')}</span>
                    </div>
                    <h2 className="text-section-title font-arabic text-primary-custom mb-6">
                        {t('aboutTitle')}
                    </h2>
                    <p className="text-body-large text-secondary-custom mb-6 leading-relaxed">
                        {t('aboutParagraph1')}
                    </p>
                    <p className="text-body text-secondary-custom mb-8 leading-relaxed">
                        {t('aboutParagraph2')}
                    </p>
                    
                    <div className="grid grid-cols-3 gap-6 mb-8">
                        <div className="text-center">
                            <div className="text-2xl font-bold text-primary-custom">200+</div>
                            <div className="text-sm text-secondary-custom">{t('completedProjects')}</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-primary-custom">150+</div>
                            <div className="text-sm text-secondary-custom">{t('satisfiedClients')}</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-primary-custom">50+</div>
                            <div className="text-sm text-secondary-custom">{t('expertSpecialists')}</div>
                        </div>
                    </div>
                    
                    <a href="#services" className="btn-secondary">
                        {t('aboutLink')}
                    </a>
                </div>
            </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 bg-gray-50 bg-pattern">
            <div className="container mx-auto px-6 text-center">
                <div className="mb-4 animate-fade-in">
                    <span className="text-secondary-custom font-semibold text-lg">{t('whatWeOffer')}</span>
                </div>
                <h2 className="text-section-title font-arabic text-primary-custom mb-6 animate-slide-up">
                    {t('servicesTitle')}
                </h2>
                <p className="text-body-large text-secondary-custom max-w-3xl mx-auto mb-16 leading-relaxed animate-slide-up">
                    {t('servicesSubtitle')}
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div key={service.key} className="card-enhanced hover-lift animate-scale-in group" style={{animationDelay: `${index * 0.2}s`}}>
                            <div className="flex justify-center mb-6">
                                <div className={`w-20 h-20 ${index % 3 === 0 ? 'bg-gradient-primary' : index % 3 === 1 ? 'bg-gradient-secondary' : 'bg-gradient-tertiary'} rounded-2xl flex items-center justify-center group-hover:shadow-glow transition-all duration-300`}>
                                    {service.icon}
                                </div>
                            </div>
                            <h3 className="text-card-title font-arabic text-primary-custom mb-4 group-hover:text-blue-700 transition-colors">
                                {t(`${service.key}Title`)}
                            </h3>
                            <p className="text-body text-secondary-custom leading-relaxed mb-6">
                                {t(`${service.key}Text`)}
                            </p>
                            <div className="flex flex-wrap gap-2 justify-center">
                                {service.tags.map(tag => <span key={tag} className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">{tag}</span>)}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20 bg-white">
            <div className="container mx-auto px-6 text-center">
                <div className="mb-4 animate-fade-in">
                    <span className="text-secondary-custom font-semibold text-lg">{t('ourFeaturedWork')}</span>
                </div>
                <h2 className="text-section-title font-arabic text-primary-custom mb-6 animate-slide-up">
                    {t('projectsTitle')}
                </h2>
                <p className="text-body-large text-secondary-custom max-w-3xl mx-auto mb-16 leading-relaxed animate-slide-up">
                    {t('projectsSubtitle')}
                </p>
            </div>
            
            <div className="container mx-auto px-6 space-y-16">
              {projects.map((project, index) => (
                <div key={project.key} className="md:flex items-center gap-12 animate-slide-up">
                    <div className={`md:w-1/2 mb-8 md:mb-0 ${index % 2 !== 0 ? 'md:order-last' : ''}`}>
                        <div className="relative group">
                            <Image src={project.image} alt={t(`${project.key}Title`)} width={800} height={600} data-ai-hint={project.hint} className="w-full h-96 object-cover rounded-2xl shadow-large hover-lift transition-all duration-500" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            <div className="absolute bottom-6 left-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <div className="text-sm font-medium">{t(`${project.key}Category`)}</div>
                                <div className="text-xs text-gray-200">{t(`${project.key}Date`)}</div>
                            </div>
                        </div>
                    </div>
                    <div className={`md:w-1/2 ${currentLang === 'ar' ? 'md:text-right-ltr' : 'md:text-left-ltr'}`}>
                        <div className="mb-4">
                            <span className="inline-block bg-green-100 text-green-800 text-sm font-medium px-4 py-2 rounded-full">{t(`${project.key}Category`)}</span>
                            <span className="inline-block bg-gray-200 text-gray-800 text-sm font-medium px-4 py-2 rounded-full mx-3">{t(`${project.key}Date`)}</span>
                        </div>
                        <h3 className="text-3xl font-bold font-arabic text-primary-custom mb-4">{t(`${project.key}Title`)}</h3>
                        <p className="text-body-large text-secondary-custom mb-6 leading-relaxed" dangerouslySetInnerHTML={{ __html: t(`${project.key}Text`) }}></p>
                        <a href="#contact" className="btn-secondary">{t('freeConsultation')}</a>
                    </div>
                </div>
              ))}
            </div>

            <div className="container mx-auto px-6 mt-20">
                <div className="bg-gradient-primary rounded-3xl p-12 text-white text-center">
                    <h3 className="text-3xl font-bold font-arabic mb-8">{t('achievementsTitle')}</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <div className="animate-scale-in">
                            <div className="text-4xl font-bold mb-2">200+</div>
                            <div className="text-lg opacity-90">{t('completedProjects')}</div>
                        </div>
                        <div className="animate-scale-in" style={{animationDelay: '0.2s'}}>
                            <div className="text-4xl font-bold mb-2">150+</div>
                            <div className="text-lg opacity-90">{t('satisfiedClients')}</div>
                        </div>
                        <div className="animate-scale-in" style={{animationDelay: '0.4s'}}>
                            <div className="text-4xl font-bold mb-2">13+</div>
                            <div className="text-lg opacity-90">{t('yearsExperience')}</div>
                        </div>
                        <div className="animate-scale-in" style={{animationDelay: '0.6s'}}>
                            <div className="text-4xl font-bold mb-2">50+</div>
                            <div className="text-lg opacity-90">{t('expertSpecialists')}</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 bg-white">
          <div className="container mx-auto px-6 md:flex items-center gap-16">
            <div className="md:w-1/2 mb-12 md:mb-0 animate-slide-up">
                <div className="mb-4">
                    <span className="text-secondary-custom font-semibold text-lg">{t('contactUsTag')}</span>
                </div>
                <h2 className="text-section-title font-arabic text-primary-custom mb-6">
                    {t('contactTitle')}
                </h2>
                <p className="text-body-large text-secondary-custom mb-8 leading-relaxed">
                   {t('contactSubtitle')}
                </p>
                
                <div className="space-y-6">
                    <div className="flex items-center p-4 bg-white rounded-xl shadow-soft hover-lift">
                        <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center mr-4 shrink-0">
                            <MapPin className="h-6 w-6 text-white" />
                        </div>
                        <div>
                            <div className="font-semibold text-primary-custom">{t('addressTitle')}</div>
                            <span className="text-secondary-custom">{t('address')}</span>
                        </div>
                    </div>
                    
                    <div className="flex items-center p-4 bg-white rounded-xl shadow-soft hover-lift">
                        <div className="w-12 h-12 bg-gradient-secondary rounded-xl flex items-center justify-center mr-4 shrink-0">
                            <Phone className="h-6 w-6 text-white" />
                        </div>
                        <div>
                            <div className="font-semibold text-primary-custom">{t('phoneTitle')}</div>
                            <span className="text-secondary-custom" dangerouslySetInnerHTML={{ __html: t('phone')}}></span>
                        </div>
                    </div>
                    
                    <div className="flex items-center p-4 bg-white rounded-xl shadow-soft hover-lift">
                        <div className="w-12 h-12 bg-gradient-tertiary rounded-xl flex items-center justify-center mr-4 shrink-0">
                           <Mail className="h-6 w-6 text-white" />
                        </div>
                        <div>
                            <div className="font-semibold text-primary-custom">{t('emailTitle')}</div>
                            <span className="text-secondary-custom">{t('email')}</span>
                        </div>
                    </div>
                </div>

                <div className="mt-8 p-6 bg-white rounded-xl shadow-soft">
                    <h4 className="font-semibold text-primary-custom mb-4">{t('workingHoursTitle')}</h4>
                    <div className="space-y-2 text-secondary-custom">
                        <div className="flex justify-between">
                            <span>{t('weekdays')}</span>
                            <span>{t('weekdayHours')}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>{t('friday')}</span>
                            <span>{t('fridayHours')}</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="md:w-1/2 animate-slide-up">
              <div className="card-enhanced hover-glow">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
