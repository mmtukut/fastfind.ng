'use client';

import Image from "next/image";

const stats = [
  { name: 'Building Footprints Classified', value: '245,254' },
  { name: 'Machine Learning Accuracy', value: '99.998%' },
  { name: 'Building Classes', value: '3 Types' },
  { name: 'Geographic Coverage', value: 'Gombe State' },
];

export function Stats() {
  return (
    <section className="relative bg-gray-50 py-24 sm:py-32">
      <div className="container">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-x-8 gap-y-16 text-center lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.name}
                className="mx-auto flex max-w-xs flex-col gap-y-4"
              >
                <dt className="text-base leading-7 text-muted-foreground">
                  {stat.name}
                </dt>
                <dd className="order-first font-headline text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </div>

          <div className="mt-20 text-center flex flex-col items-center justify-center gap-4">
            <p className="text-sm text-muted-foreground">Developed for Gombe State Urban Planning and Development Authority (GOSUPDA)</p>
            <p className="text-xs text-muted-foreground">B.Sc. Computer Science Research Project, Gombe State University</p>
          </div>
        </div>
      </div>
    </section>
  );
}
