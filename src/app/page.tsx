import Image from 'next/image';
import Link from 'next/link';

import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import Header from '@/components/header';
import Footer from '@/components/footer';
import CourseCatalog from '@/components/course-catalog';
import AiRecommender from '@/components/ai-recommender';
import StudentShowcase from '@/components/student-showcase';
import NewsEvents from '@/components/news-events';
import AdmissionInquiry from '@/components/admission-inquiry';
import ContactLocation from '@/components/contact-location';

export default function Home() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero-background');

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">
        <section className="relative flex h-[60vh] w-full items-center justify-center text-center text-white md:h-[80vh]">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              priority
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 z-10 bg-black/60" />
          <div className="z-20 p-4">
            <h1 className="font-headline text-4xl font-bold tracking-tighter text-white drop-shadow-lg md:text-7xl">
              Ambikapur Acting Institute
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/80 drop-shadow-sm md:text-xl">
              Unleash your potential. From stage to screen, your story starts at
              AAI.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button size="lg" variant="secondary" asChild>
                <Link href="#courses">Explore Courses</Link>
              </Button>
              <Button size="lg" asChild>
                <Link href="#admissions">Apply Now</Link>
              </Button>
            </div>
          </div>
        </section>

        <CourseCatalog />
        <AiRecommender />
        <StudentShowcase />
        <NewsEvents />
        <AdmissionInquiry />
        <ContactLocation />
      </main>
      <Footer />
    </div>
  );
}
