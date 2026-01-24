import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/landing/Footer';
import Image from 'next/image';
import Link from 'next/link';

export default function CompanyPage() {
  return (
    <div className="bg-background text-foreground">
      <Navbar />
      <main className="container mx-auto px-4 py-24 sm:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-headline text-lg font-semibold leading-8 tracking-tight text-primary">
            Our Company
          </p>
          <h1 className="mt-2 font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Satellite-Based Building Detection for Urban Planning
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            GombePlannerAssist is a research project developed as part of a B.Sc. Computer Science degree at Gombe State University. This system addresses the critical data gap in urban planning by providing automated building detection and classification using machine learning and freely available satellite data.
          </p>
        </div>
        <div className="mt-16 sm:mt-24">
            <Image 
                src="https://picsum.photos/seed/1/1200/600"
                alt="Our Team"
                width={1200}
                height={600}
                className="rounded-2xl shadow-2xl shadow-primary/10"
                data-ai-hint="team business"
            />
        </div>
        <div className="mx-auto mt-16 grid max-w-3xl gap-y-12 text-center sm:mt-24 lg:max-w-none lg:grid-cols-2 lg:gap-x-16">
            <div className="lg:text-left">
              <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Project Objectives
              </h2>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                This research project aims to develop a machine learning-based system for automated building detection and classification to support urban planning in Gombe State. By leveraging the Google Open Buildings dataset and Random Forest classification, we provide GOSUPDA with a scalable, cost-effective solution for maintaining accurate building inventories and supporting evidence-based planning decisions.
              </p>
            </div>
            <div className="rounded-2xl border border-border/50 bg-secondary/50 p-8 text-center flex flex-col items-center justify-center">
                <h3 className="font-headline text-2xl font-bold tracking-tight text-foreground">Research Context</h3>
                <p className="mt-4 text-muted-foreground">
                    This project was developed under the supervision of Mr. Abdulkadir Abubakar Lamido at Gombe State University, in collaboration with the Gombe State Urban Planning and Development Authority (GOSUPDA). The system addresses the urgent need for accurate, up-to-date geospatial information on building stock to support effective urban management.
                </p>
                <p className="mt-4 text-sm text-muted-foreground">
                    B.Sc. Computer Science Research Project<br />
                    Gombe State University<br />
                    January 2026
                </p>
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
