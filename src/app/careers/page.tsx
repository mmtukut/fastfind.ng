import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/landing/Footer';
import { Button } from '@/components/ui/button';
import { ArrowRight, MapPin } from 'lucide-react';
import Link from 'next/link';

const openPositions = [
  {
    title: 'Senior Backend Engineer (AI/ML)',
    location: 'Lagos, Nigeria (Remote-first)',
    department: 'Engineering',
  },
  {
    title: 'Geospatial Data Scientist',
    location: 'Abuja, Nigeria',
    department: 'Data Science',
  },
  {
    title: 'Government Partnerships Lead',
    location: 'Lagos, Nigeria',
    department: 'Business Development',
  },
  {
    title: 'Product Manager, APIs',
    location: 'Remote',
    department: 'Product',
  },
];

export default function CareersPage() {
  return (
    <div className="bg-background text-foreground">
      <Navbar />
      <main className="container mx-auto px-4 py-24 sm:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-headline text-lg font-semibold leading-8 tracking-tight text-primary">
            Careers
          </p>
          <h1 className="mt-2 font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Research Collaboration Opportunities
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            GombePlannerAssist is a research project open to collaboration and extension. If you are a researcher, student, or urban planning professional interested in contributing to or extending this work, we welcome your involvement.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-3xl sm:mt-20 lg:mt-24">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">Potential Research Extensions</h2>
          <div className="mt-8 space-y-4">
            <div className="rounded-2xl border border-border/50 bg-secondary/50 p-6">
              <h3 className="text-lg font-semibold text-foreground">Ground-Truth Data Collection</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Field validation studies to verify building classifications and improve model accuracy through ground-truth data collection.
              </p>
            </div>
            <div className="rounded-2xl border border-border/50 bg-secondary/50 p-6">
              <h3 className="text-lg font-semibold text-foreground">Enhanced Feature Engineering</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Research into incorporating additional features such as spectral indices, building height, and spatial context for improved classification.
              </p>
            </div>
            <div className="rounded-2xl border border-border/50 bg-secondary/50 p-6">
              <h3 className="text-lg font-semibold text-foreground">Temporal Change Detection</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Analysis of urban growth over time by comparing datasets from different years to detect new construction and functional changes.
              </p>
            </div>
            <div className="rounded-2xl border border-border/50 bg-secondary/50 p-6">
              <h3 className="text-lg font-semibold text-foreground">Multi-Class Refinement</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Extension of the three-class scheme to more detailed categories (e.g., subdividing Residential into Single-Family, Multi-Family, Apartment Complex).
              </p>
            </div>
          </div>
           <div className="mt-12 text-center">
             <p className="text-muted-foreground">Interested in collaborating on this research?</p>
             <Button variant="link" asChild className="mt-2">
                <Link href="/contact">
                    Contact us
                </Link>
             </Button>
           </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
