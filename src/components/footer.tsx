import Link from 'next/link';
import { Theater, Twitter, Facebook, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t bg-card">
      <div className="container grid grid-cols-1 gap-8 py-12 text-sm md:grid-cols-4">
        <div className="flex flex-col items-start gap-4">
          <Link href="/" className="flex items-center space-x-2">
            <Theater className="h-8 w-8 text-primary" />
            <span className="font-headline text-xl font-bold">
              AAI Connect
            </span>
          </Link>
          <p className="text-muted-foreground">
            Stage is not just a place...it's a feeling.
          </p>
        </div>
        <div>
          <h3 className="mb-4 font-headline font-semibold">Quick Links</h3>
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
                Showcase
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
          <h3 className="mb-4 font-headline font-semibold">Contact Us</h3>
          <div className="space-y-2 text-muted-foreground">
            <p>Director: Ratnesh Pandey</p>
            <p>Near Indra Vatika, Opp. Mahamaya Mandir</p>
            <p>Ambikapur</p>
            <p>Email: contact@aaiconnect.com</p>
            <p>Phone: +91 62698 19259</p>
          </div>
        </div>
        <div>
          <h3 className="mb-4 font-headline font-semibold">Follow Us</h3>
          <div className="flex space-x-4">
            <Link href="#" aria-label="Twitter">
              <Twitter className="h-6 w-6 text-muted-foreground hover:text-primary" />
            </Link>
            <Link href="#" aria-label="Facebook">
              <Facebook className="h-6 w-6 text-muted-foreground hover:text-primary" />
            </Link>
            <Link href="https://www.instagram.com/ambikapur_acting_institute" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Instagram className="h-6 w-6 text-muted-foreground hover:text-primary" />
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t">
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
