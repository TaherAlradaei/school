import { Twitter, Linkedin, Facebook } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="font-headline text-2xl text-white">ConstructAI</h3>
            <p className="mt-2 text-gray-400">Building the future with precision and passion.</p>
          </div>
          <div>
            <h4 className="font-headline text-lg text-white">Quick Links</h4>
            <ul className="mt-2 space-y-2">
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#projects" className="hover:text-white transition-colors">Projects</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-headline text-lg text-white">Follow Us</h4>
            <div className="mt-2 flex justify-center md:justify-start space-x-2">
              <Button variant="ghost" size="icon" className="text-gray-300 hover:bg-gray-700 hover:text-white">
                <Twitter />
              </Button>
              <Button variant="ghost" size="icon" className="text-gray-300 hover:bg-gray-700 hover:text-white">
                <Linkedin />
              </Button>
              <Button variant="ghost" size="icon" className="text-gray-300 hover:bg-gray-700 hover:text-white">
                <Facebook />
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-800 pt-8 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} ConstructAI. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
