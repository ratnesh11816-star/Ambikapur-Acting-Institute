import Image from 'next/image';
import { Phone, MapPin, Instagram, Youtube, Facebook, Clock } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const ContactLocation = () => {
  const mapImage = PlaceHolderImages.find((p) => p.id === 'contact-map');

  return (
    <section id="contact" className="container">
      <div className="mb-12 text-center">
        <h2 className="font-headline text-4xl font-bold md:text-5xl">
          Contact & Location
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          We are located in the heart of Ambikapur. Reach out or visit us to start your acting journey.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Card className="flex flex-col justify-center border-border bg-background p-8 shadow-lg">
          <h3 className="mb-6 font-headline text-2xl font-semibold">
            Get In Touch
          </h3>
          <div className="space-y-6 text-lg">
             <div className="flex items-start gap-4">
              <MapPin className="h-6 w-6 shrink-0 text-primary" />
              <span>Located near Indra Vatika, Opp. Mahamaya Mandir, Ambikapur</span>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="h-6 w-6 text-primary" />
              <a href="tel:+916269819259" className="hover:text-primary">
                +91 6269819259
              </a>
            </div>
             <div className="mt-8 text-center">
                <p className="text-2xl font-bold text-primary">For any query please call now</p>
                <a href="tel:+916269819259" className="text-4xl font-headline font-bold text-accent hover:text-primary">
                6269819259
                </a>
            </div>
            <div className="flex items-start gap-4">
              <Clock className="h-6 w-6 shrink-0 text-primary" />
              <div>
                <p className="font-semibold">Batch Timings:</p>
                <ul className="list-disc pl-5 text-muted-foreground">
                    <li>9:00 AM - 11:00 AM</li>
                    <li>1:00 PM - 3:00 PM</li>
                    <li>4:00 PM - 6:00 PM</li>
                    <li>7:00 PM - 9:00 PM</li>
                </ul>
              </div>
            </div>
             <div className="flex items-center gap-4">
               <Button asChild>
                <a href="https://wa.me/916269819259" target="_blank" rel="noopener noreferrer">
                  Enquire on WhatsApp
                </a>
               </Button>
            </div>
            <div className="flex items-center gap-4 pt-4">
              <a href="https://www.instagram.com/ambikapur_acting_institute" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Instagram className="h-7 w-7 text-muted-foreground hover:text-primary" />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <Youtube className="h-7 w-7 text-muted-foreground hover:text-primary" />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <Facebook className="h-7 w-7 text-muted-foreground hover:text-primary" />
              </a>
            </div>
          </div>
        </Card>

        {mapImage && (
          <div className="relative h-96 overflow-hidden rounded-lg shadow-lg lg:h-auto">
            <Image
              src={mapImage.imageUrl}
              alt={mapImage.description}
              fill
              className="object-cover"
              data-ai-hint={mapImage.imageHint}
            />
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute bottom-4 right-4 rounded-md bg-background/80 p-2 text-sm backdrop-blur">
              Ambikapur, Chhattisgarh
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ContactLocation;
