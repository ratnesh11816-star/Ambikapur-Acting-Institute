import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const DirectorMessage = () => {
  const directorImage = PlaceHolderImages.find((p) => p.id === 'director-ratnesh-pandey');

  return (
    <section id="director" className="container bg-background">
      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-3">
          <div className="relative order-first h-96 overflow-hidden rounded-lg shadow-2xl md:order-last md:h-auto md:aspect-[3/4]">
            {directorImage && (
              <Image
                src={directorImage.imageUrl}
                alt={directorImage.description}
                fill
                className="object-cover"
                data-ai-hint={directorImage.imageHint}
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 text-white">
              <h3 className="font-headline text-2xl font-bold">Ratnesh Pandey</h3>
              <p className="text-sm opacity-90">Director, AAI</p>
            </div>
          </div>
          <div className="text-center md:col-span-2 md:text-left">
            <p className="font-headline text-sm uppercase tracking-widest text-primary">
              From the Director's Desk
            </p>
            <h2 className="mt-2 font-headline text-3xl font-bold md:text-4xl">
              A Message to Aspiring Artists
            </h2>
            <blockquote className="mt-6 border-l-4 border-primary pl-6 text-lg italic text-muted-foreground">
              "Acting is not about being someone different. It's finding the similarity in what is apparently different, then finding myself in there."
              <br />
              <br />
              At Ambikapur Acting Institute, we are dedicated to nurturing the unique spark within each student. Our mission is to provide a professional, supportive environment where you can explore your creativity, hone your craft, and build the confidence to shine on any stage. Join us, and let's begin your incredible journey into the world of acting.
            </blockquote>
            <p className="mt-6 font-headline text-xl font-bold text-foreground">
              - Ratnesh Pandey
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DirectorMessage;
