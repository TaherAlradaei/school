import Image from 'next/image';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { SmartSuggestions } from '@/components/smart-suggestions';
import { ContactForm } from '@/components/contact-form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Building2, Wrench, PaintRoller, HardHat, Lightbulb, ClipboardCheck, MapPin, Phone, Mail } from 'lucide-react';

const services = [
  {
    icon: <Building2 className="h-10 w-10" />,
    title: 'General Contracting',
    description: 'Comprehensive management of your construction project from start to finish.',
  },
  {
    icon: <HardHat className="h-10 w-10" />,
    title: 'Construction Management',
    description: 'Expert oversight ensuring your project is completed on time and within budget.',
  },
  {
    icon: <PaintRoller className="h-10 w-10" />,
    title: 'Design-Build',
    description: 'A streamlined process that combines design and construction into a single contract.',
  },
  {
    icon: <Wrench className="h-10 w-10" />,
    title: 'Renovations',
    description: 'Transforming existing spaces to meet new needs with quality craftsmanship.',
  },
  {
    icon: <Lightbulb className="h-10 w-10" />,
    title: 'Pre-construction Consulting',
    description: 'Strategic planning and analysis to set your project up for success.',
  },
  {
    icon: <ClipboardCheck className="h-10 w-10" />,
    title: 'Quality Assurance',
    description: 'Rigorous checks and standards to ensure the highest quality of work.',
  },
];

const projects = [
  {
    image: 'https://placehold.co/600x400',
    hint: 'modern office',
    title: 'Downtown Corporate Center',
    description: 'A 20-story modern office building featuring sustainable materials and a state-of-the-art HVAC system.',
  },
  {
    image: 'https://placehold.co/600x400',
    hint: 'luxury home',
    title: 'Lakeside Luxury Villas',
    description: 'An exclusive community of 15 luxury villas with custom designs and smart home technology.',
  },
  {
    image: 'https://placehold.co/600x400',
    hint: 'community center',
    title: 'Maplewood Community Hub',
    description: 'A multi-purpose community center including a library, gym, and event spaces.',
  },
  {
    image: 'https://placehold.co/600x400',
    hint: 'industrial warehouse',
    title: 'Northgate Logistics Park',
    description: 'A 500,000 sq. ft. industrial warehouse and distribution center.',
  },
];

const testimonials = [
  {
    avatar: 'https://placehold.co/100x100',
    hint: 'man portrait',
    name: 'Johnathan Deo',
    title: 'CEO, Innovate Inc.',
    quote: "ConstructAI's attention to detail and commitment to quality were outstanding. They delivered our new headquarters on time and exceeded our expectations at every turn.",
  },
  {
    avatar: 'https://placehold.co/100x100',
    hint: 'woman portrait',
    name: 'Sarah P.',
    title: 'Homeowner',
    quote: 'The renovation process was smooth and stress-free thanks to the professional team at ConstructAI. Our home was transformed beautifully, and we couldn’t be happier with the result.',
  },
  {
    avatar: 'https://placehold.co/100x100',
    hint: 'person portrait',
    name: 'Michael Chen',
    title: 'Property Developer',
    quote: "We've partnered with ConstructAI on multiple projects. Their expertise in construction management is unparalleled, making them our go-to contractor for large-scale developments.",
  },
];

const blogPosts = [
  {
    image: 'https://placehold.co/600x400',
    hint: 'sustainable building',
    title: 'The Future of Sustainable Construction',
    excerpt: 'Exploring the latest trends and materials in green building that are shaping the future of the industry.',
  },
  {
    image: 'https://placehold.co/600x400',
    hint: 'construction technology',
    title: 'How Technology is Revolutionizing the Job Site',
    excerpt: 'From drones to AI-powered project management, technology is making construction safer and more efficient.',
  },
  {
    image: 'https://placehold.co/600x400',
    hint: 'interior design',
    title: 'Design-Build: A Guide to the Streamlined Process',
    excerpt: 'Learn how the design-build approach can save you time and money on your next construction project.',
  },
];


export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[80vh] min-h-[500px] w-full">
          <Image
            src="https://placehold.co/1920x1080"
            alt="Construction site background"
            layout="fill"
            objectFit="cover"
            className="z-0"
            data-ai-hint="construction site"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20 z-10" />
          <div className="relative z-20 flex h-full flex-col items-center justify-center text-center text-white p-4">
            <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl drop-shadow-md animate-fade-in-up">
              Building Tomorrow's Landmarks
            </h1>
            <p className="mt-4 max-w-2xl text-lg md:text-xl text-gray-200 animate-fade-in-up animation-delay-300">
              With a foundation of integrity and a commitment to excellence, ConstructAI delivers superior contracting services for projects of every scale.
            </p>
            <Button size="lg" className="mt-8 animate-fade-in-up animation-delay-600" asChild>
              <a href="#contact">Get a Free Quote</a>
            </Button>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 lg:py-32">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-headline text-4xl md:text-5xl text-primary">Our Services</h2>
              <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
                We offer a comprehensive range of services to meet the diverse needs of our clients.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <Card key={index} className="text-center p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-2">
                  <CardHeader className="items-center">
                    <div className="p-4 bg-primary/10 text-primary rounded-full mb-4">
                      {service.icon}
                    </div>
                    <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20 lg:py-32 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-headline text-4xl md:text-5xl text-primary">Featured Projects</h2>
              <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
                A showcase of our craftsmanship, dedication, and diverse capabilities.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <Card key={index} className="overflow-hidden group">
                  <div className="relative h-64">
                    <Image src={project.image} alt={project.title} layout="fill" objectFit="cover" data-ai-hint={project.hint} className="transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-headline text-2xl text-primary">{project.title}</h3>
                    <p className="mt-2 text-muted-foreground">{project.description}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-20 lg:py-32">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-headline text-4xl md:text-5xl text-primary">What Our Clients Say</h2>
              <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
                Building strong relationships is as important as building great structures.
              </p>
            </div>
            <Carousel opts={{ loop: true }} className="max-w-4xl mx-auto">
              <CarouselContent>
                {testimonials.map((testimonial, index) => (
                  <CarouselItem key={index}>
                    <div className="p-2">
                      <Card className="p-8 text-center">
                        <blockquote className="text-xl italic text-foreground mb-6">
                          “{testimonial.quote}”
                        </blockquote>
                        <div className="flex items-center justify-center">
                          <Avatar>
                            <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint={testimonial.hint} />
                            <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="ml-4 text-left">
                            <p className="font-bold text-lg">{testimonial.name}</p>
                            <p className="text-muted-foreground">{testimonial.title}</p>
                          </div>
                        </div>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        </section>

        {/* Blog Section */}
        <section id="blog" className="py-20 lg:py-32 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-headline text-4xl md:text-5xl text-primary">Industry Insights</h2>
              <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
                Stay updated with the latest news and trends from our team of experts.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post, index) => (
                <Card key={index} className="group overflow-hidden">
                  <div className="relative h-56">
                    <Image src={post.image} alt={post.title} layout="fill" objectFit="cover" data-ai-hint={post.hint} className="transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-headline text-xl h-16">{post.title}</h3>
                    <p className="mt-2 text-muted-foreground h-24 overflow-hidden">{post.excerpt}</p>
                    <Button variant="link" className="p-0 mt-4">Read More &rarr;</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Smart Project Suggestions Section */}
        <section id="ai-suggestions" className="py-20 lg:py-32">
          <div className="container mx-auto px-4">
            <SmartSuggestions />
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 lg:py-32 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-headline text-4xl md:text-5xl text-primary">Get in Touch</h2>
              <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
                Ready to start your next project? We're here to help.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 text-primary p-3 rounded-full"><MapPin /></div>
                  <div>
                    <h3 className="font-headline text-xl">Our Office</h3>
                    <p className="text-muted-foreground">123 Construction Ave, Buildtown, ST 12345</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 text-primary p-3 rounded-full"><Phone /></div>
                  <div>
                    <h3 className="font-headline text-xl">Phone</h3>
                    <p className="text-muted-foreground">(123) 456-7890</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 text-primary p-3 rounded-full"><Mail /></div>
                  <div>
                    <h3 className="font-headline text-xl">Email</h3>
                    <p className="text-muted-foreground">contact@constructai.com</p>
                  </div>
                </div>
              </div>
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle className="font-headline text-2xl">Send us a Message</CardTitle>
                    <CardDescription>Fill out the form and we'll get back to you shortly.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ContactForm />
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
