export const metadata = {
  title: "Mission & History | Salt River Brass",
  description: "Learn about the Salt River Brass, a 501(c)(3) nonprofit brass band founded in 1988 in Phoenix, Arizona.",
};

export default function AboutPage() {
  return (
    <div className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-primary text-center mb-12">
          Mission and History
        </h1>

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

          <h2 className="text-2xl font-bold text-primary mt-12 mb-4">Our Musical Directors</h2>

          <p className="text-lg leading-relaxed mb-6">
            The band performed under an array of conductors and its own musicians until 1992, 
            when Ralph Pearce became Music Director and Principal Conductor for the next decade. 
            Maestro Pearce used his extensive background as a conductor, composer and educator 
            to help mold Salt River Brass into one of the premiere brass bands in the country, 
            resulting in honors in a North American Brass Band Association competition and four recordings.
          </p>

          <p className="text-lg leading-relaxed mb-6">
            After Maestro Pearce&apos;s retirement and two years of guest conductors, the Salt River 
            Brass hired Patrick Sheridan as our Music Director and Principal Conductor. Under 
            Maestro Sheridan&apos;s baton, the band developed a vibrant, dynamic style that is both 
            entertaining for our audiences and challenging for our volunteer musicians.
          </p>

          <p className="text-lg leading-relaxed mb-6">
            After a 10-month search, the Salt River Brass Board of Directors announced 
            <strong> Julie Desbordes</strong> as Music Director, effective June 1, 2022. 
            Internationally recognized for presenting innovative programs and developing new 
            audiences for ensemble music, Desbordes made her debut at the band&apos;s first concert 
            of its 2022-2023 season on October 16, 2022. Desbordes&apos; appointment represents a 
            significant moment for Salt River Brass. The third Music Director in its 34-year 
            history, Desbordes is the first woman to serve in this role for the Salt River Brass, 
            and one of only a small number of women leading brass bands across the globe.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-12 mb-4">Highlights</h2>

          <p className="text-lg leading-relaxed mb-6">
            Over the years, highlights have included presenting a sell-out benefit concert just 
            two weeks after 9/11 at the Sun Bowl Amphitheater in Sun City, performing for hundreds 
            of band directors and music professionals at the 2013 Texas Bandmasters Association&apos;s 
            Annual Conference in San Antonio – the largest annual convention of its kind in the 
            country – and recording The Great American Songbook with trombone extraordinaire 
            Harry Watters, who also performed with the Salt River Brass in Texas.
          </p>

          <p className="text-lg leading-relaxed mb-8 font-medium text-primary">
            The Salt River Brass is an all-volunteer brass and percussion ensemble with the upbeat 
            brilliance of a military band, the full-throated sonorities of a symphony orchestra 
            and the warm intimate sounds of a chamber group. We hope to see you at a concert soon!
          </p>
        </div>
      </div>
    </div>
  );
}

