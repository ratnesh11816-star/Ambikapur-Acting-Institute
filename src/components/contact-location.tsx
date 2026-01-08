import Image from 'next/image';
import { Mail, Phone, MapPin } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';

const ContactLocation = () => {
  const mapImage = PlaceHolderImages.find((p) => p.id === 'contact-map');

  return (
    <section id="contact" className="container">
      <div className="mb-12 text-center">
        <h2 className="font-headline text-3xl font-bold md:text-4xl">
          Get In Touch
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          We're here to help you on your journey. Reach out to us with any
          questions.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Card className="flex flex-col justify-center p-8 shadow-lg">
          <h3 className="mb-6 font-headline text-2xl font-semibold">
            Contact Information
          </h3>
          <div className="space-y-4 text-lg">
            <div className="flex items-center gap-4">
              <MapPin className="h-6 w-6 text-primary" />
              <span>Sarguja University Road, Ambikapur, Chhattisgarh, 497001</span>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="h-6 w-6 text-primary" />
              <a href="tel:+5551234567" className="hover:text-primary">
                (555) 123-4567
              </a>
            </div>
            <div className="flex items-center gap-4">
              <Mail className="h-6 w-6 text-primary" />
              <a href="mailto:contact@aaiconnect.com" className="hover:text-primary">
                contact@aaiconnect.com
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
              Ambikapur, CG
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ContactLocation;
