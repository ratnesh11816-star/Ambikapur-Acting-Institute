import Link from 'next/link';
import { Theater, Instagram, Facebook, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-border/50 bg-background">
      <div className="container grid grid-cols-1 gap-8 py-12 text-sm md:grid-cols-4">
        <div className="flex flex-col items-start gap-4">
          <Link href="/" className="flex items-center space-x-2">
            <Theater className="h-8 w-8 text-primary" />
            <span className="font-headline text-xl font-bold">
              Ambikapur Acting Institute
            </span>
          </Link>
          <p className="text-muted-foreground">
            "Stage is not just a place...it's a feeling."
          </p>
        </div>
        <div>
          <h3 className="mb-4 font-headline font-semibold uppercase tracking-wider">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link href="#courses" className="text-muted-foreground hover:text-primary">
                Courses
              </Link>
            </li>
            <li>
              <Link href="#admissions" className="text-muted-foreground hover:text-primary">
                Admissions
              </Link>
            </li>
            <li>
              <Link href="#showcase" className="text-muted-foreground hover:text-primary">
                Gallery
              </Link>
            </li>
            <li>
              <Link href="#contact" className="text-muted-foreground hover:text-primary">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-headline font-semibold uppercase tracking-wider">Contact Us</h3>
          <div className="space-y-2 text-muted-foreground">
            <p>Director: Ratnesh Pandey</p>
            <p>Near Indra Vatika, Opp. Mahamaya Mandir</p>
            <p>Ambikapur, Chhattisgarh</p>
            <p>Phone: +91 6269819259</p>
          </div>
        </div>
        <div>
          <h3 className="mb-4 font-headline font-semibold uppercase tracking-wider">Follow Us</h3>
          <div className="flex space-x-4">
            <Link href="https://www.instagram.com/ambikapur_acting_institute" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Instagram className="h-6 w-6 text-muted-foreground hover:text-primary" />
            </Link>
             <Link href="#" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <Facebook className="h-6 w-6 text-muted-foreground hover:text-primary" />
            </Link>
             <Link href="#" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <Youtube className="h-6 w-6 text-muted-foreground hover:text-primary" />
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-border/50">
        <div className="container py-6 text-center text-sm text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} Ambikapur Acting Institute. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
