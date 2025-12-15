"use client";

import { useEffect, useState } from "react";

export default function AboutPage() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <div>
      {/* Top decorative bar matching header */}
      <div className="h-2 bg-gradient-to-r from-accent via-yellow-400 to-accent" />
      
      <div className="bg-background py-12 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Intro Section with Photo */}
          <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
            {/* Text - Left */}
            <div className={`transition-all duration-1000 ${loaded ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
              <div className="prose prose-lg max-w-none">
                <p className="text-lg leading-relaxed mb-6">
                  The Salt River Brass is a 501(c)(3) nonprofit organization with the mission 
                  to provide entertaining and educational concerts for audiences through the 
                  presentation of brass band performances, educational programs, and the 
                  production of recordings, while providing a rewarding experience for the musicians.
                </p>

                <p className="text-lg leading-relaxed mb-6">
                  The Salt River Brass was founded by our musicians in January 1988. Just 18 months 
                  later, the band booked its first major performance as part of the Chandler Center 
                  for the Arts&apos; grand opening, and continued there for the next 20 years. We have 
                  performed in venues across the Valley and state, including the Orpheum Theatre, 
                  Phoenix Symphony Hall, Scottsdale Center for the Performing Arts, ASU, the Sundome, 
                  several local colleges and community centers, and now in the beautiful Ikeda Theater 
                  at Mesa Arts Center.
                </p>
              </div>
            </div>

            {/* Photo - Right */}
            <div className={`transition-all duration-1000 delay-300 ${loaded ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
              <div className="relative overflow-hidden rounded-lg shadow-2xl">
                {/* Placeholder for wide band shot */}
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/40 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-4">
                      <svg className="w-16 h-16 text-primary/30 mx-auto mb-2" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
                      </svg>
                      <p className="text-sm text-primary/60">[Placeholder: Wide shot of full 36-piece brass band on concert hall stage with dramatic lighting]</p>
                    </div>
                  </div>
                </div>
                {/* Gold accent border */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-accent" />
              </div>
            </div>
          </div>

          {/* History Section */}
          <div className={`mb-16 transition-all duration-1000 delay-500 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <div className="prose prose-lg max-w-none">
              <p className="text-lg leading-relaxed mb-6">
                The band performed under an array of conductors and its own musicians until 1992, 
                when Ralph Pearce became Music Director and Principal Conductor for the next decade. 
                Maestro Pearce used his extensive background as a conductor, composer and educator 
                to help mold Salt River Brass into one of the premiere brass bands in the country, 
                resulting in honors in a North American Brass Band Association competition and four recordings.
              </p>
            </div>
          </div>

          {/* Second Image and Text Section */}
          <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
            {/* Photo - Left */}
            <div className={`transition-all duration-1000 delay-600 ${loaded ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
              <div className="relative overflow-hidden rounded-lg shadow-2xl">
                {/* Placeholder for brass section close-up */}
                <div className="aspect-[4/3] bg-gradient-to-br from-amber-100 to-amber-200 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-4">
                      <svg className="w-16 h-16 text-amber-600/30 mx-auto mb-2" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
                      </svg>
                      <p className="text-sm text-amber-800/60">[Placeholder: Close-up of brass section - tubas, euphoniums, trombones - during performance with warm concert hall lighting]</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Text - Right */}
            <div className={`transition-all duration-1000 delay-700 ${loaded ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
              <div className="prose prose-lg max-w-none">
                <p className="text-lg leading-relaxed mb-6">
                  After Maestro Pearce&apos;s retirement and two years of guest conductors, the Salt River 
                  Brass hired Patrick Sheridan as our Music Director and Principal Conductor. Under 
                  Maestro Sheridan&apos;s baton, the band developed a vibrant, dynamic style that is both 
                  entertaining for our audiences and challenging for our volunteer musicians.
                </p>

                <p className="text-lg leading-relaxed mb-6">
                  After a 10-month search, the Salt River Brass Board of Directors announced 
                  Julie Desbordes as Music Director, effective June 1, 2022. Internationally 
                  recognized for presenting innovative programs and developing new audiences 
                  for ensemble music, Desbordes will make her debut at the band&apos;s first concert 
                  of its 2022-2023 season on October 16, 2022. Desbordes&apos; appointment represents a 
                  significant moment for Salt River Brass. The third Music Director in its 34-year 
                  history, Desbordes is the first woman to serve in this role for the Salt River Brass, 
                  and one of only a small number of women leading brass bands across the globe.{" "}
                  <a href="/band/director" className="text-cta hover:text-cta-hover font-semibold">
                    Read more here
                  </a>.
                </p>
              </div>
            </div>
          </div>

          {/* Highlights Section */}
          <div className={`transition-all duration-1000 delay-800 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <div className="prose prose-lg max-w-none">
              <p className="text-lg leading-relaxed mb-6">
                Over the years, highlights have included presenting a sell-out benefit concert just 
                two weeks after 9/11 at the Sun Bowl Amphitheater in Sun City, performing for hundreds 
                of band directors and music professionals at the 2013 Texas Bandmasters Association&apos;s 
                Annual Conference in San Antonio – the largest annual convention of its kind in the 
                country – and recording The Great American Songbook with trombone extraordinaire 
                Harry Watters, who also performed with the Salt River Brass in Texas.
              </p>

              <p className="text-xl leading-relaxed font-medium text-primary border-l-4 border-accent pl-6 py-4 bg-accent/5 rounded-r-lg">
                The Salt River Brass is an all-volunteer brass and percussion ensemble with the upbeat 
                brilliance of a military band, the full-throated sonorities of a symphony orchestra 
                and the warm intimate sounds of a chamber group. We hope to see you at a concert soon!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
