import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const StudentShowcase = () => {
  const showcaseImages = PlaceHolderImages.filter((p) =>
    p.id.startsWith('showcase-')
  );

  return (
    <section id="showcase" className="bg-secondary">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">
            Student Showcase
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Witness the talent and dedication of our students. Here are some
            moments from their journey at AAI.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {showcaseImages.map((image, index) => (
            <div
              key={image.id}
              className={`group relative aspect-[3/4] overflow-hidden rounded-lg shadow-lg transition-transform duration-300 hover:scale-105 ${
                index === 1 || index === 4 ? 'col-span-2 row-span-2 aspect-video md:aspect-[4/3] lg:aspect-auto' : ''
              }`}
            >
              <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                data-ai-hint={image.imageHint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-4">
                <p className="font-semibold text-white drop-shadow-md">
                  {image.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StudentShowcase;
