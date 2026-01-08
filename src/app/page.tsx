import Image from 'next/image';
import Link from 'next/link';

import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import Header from '@/components/header';
import Footer from '@/components/footer';
import CourseCatalog from '@/components/course-catalog';
import AiRecommender from '@/components/ai-recommender';
import DirectorMessage from '@/components/director-message';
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
        <section className="relative flex h-[70vh] w-full items-center justify-center text-center text-white md:h-[90vh]">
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
          <div className="absolute inset-0 z-10 bg-black/70" />
          <div className="z-20 p-4">
            <h1 className="font-headline text-5xl font-bold tracking-tight text-white drop-shadow-lg md:text-8xl">
              अब एक्टिंग सीखना हुआ आसान!
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg text-primary-foreground/90 drop-shadow-md md:text-2xl">
              Join our professional acting courses & free workshops today!
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="#admissions">Join Now</Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link href="#events">Register for Audition</Link>
              </Button>
            </div>
          </div>
        </section>

        <CourseCatalog />
        <AiRecommender />
        <DirectorMessage />
        <StudentShowcase />
        <NewsEvents />
        <AdmissionInquiry />
        <ContactLocation />
      </main>
      <Footer />
    </div>
  );
}
