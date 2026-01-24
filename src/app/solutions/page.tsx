import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/landing/Footer';
import { DollarSign, Landmark, Building, Briefcase } from 'lucide-react';

const solutions = [
  {
    title: 'Master Plan Development',
    description: 'Access comprehensive building inventory data to inform master plan revisions, identify development patterns, and plan for future growth in Gombe metropolis and surrounding areas.',
    icon: Landmark,
  },
  {
    title: 'Infrastructure Planning',
    description: 'Visualize spatial distribution of building types to optimize placement of essential services such as water supply, sanitation, electricity, and access roads based on actual building density.',
    icon: Building,
  },
  {
    title: 'Development Control',
    description: 'Monitor urban expansion and identify unplanned development in real-time. Support enforcement activities with accurate, up-to-date geospatial information on building stock.',
    icon: Briefcase,
  },
  {
    title: 'Data Export & Analysis',
    description: 'Export classified building data for use in external GIS software, spreadsheet analysis, and integration with existing planning tools and workflows.',
    icon: DollarSign,
  },
];

export default function SolutionsPage() {
  return (
    <div className="bg-background text-foreground">
      <Navbar />
      <main className="container mx-auto px-4 py-24 sm:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-headline text-lg font-semibold leading-8 tracking-tight text-primary">
            Solutions
          </p>
          <h1 className="mt-2 font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Supporting Urban Planning Activities
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            GombePlannerAssist provides GOSUPDA planners with the tools and data needed for evidence-based decision making, from infrastructure planning to development control and master plan development.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-none grid-cols-1 gap-8 sm:mt-20 lg:grid-cols-2 lg:mt-24">
          {solutions.map((solution) => {
            const Icon = solution.icon;
            return (
              <div key={solution.title} className="flex flex-col rounded-2xl border border-border/50 bg-secondary/50 p-8 shadow-lg transition-all duration-300 hover:border-primary/50 hover:shadow-primary/20">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold leading-7 text-foreground">
                    {solution.title}
                  </h3>
                </div>
                <p className="mt-5 flex-auto text-base leading-7 text-muted-foreground">
                  {solution.description}
                </p>
              </div>
            );
          })}
        </div>
      </main>
      <Footer />
    </div>
  );
}
