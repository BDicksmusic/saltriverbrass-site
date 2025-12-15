"use client";

import { useEffect, useState } from "react";

export default function DirectorPage() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <div>
      {/* Hero with Band Photo */}
      <div className="relative h-48 md:h-64 overflow-hidden">
        <div 
          className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-primary/80"
          style={{
            backgroundImage: `
              linear-gradient(to bottom, rgba(45, 74, 62, 0.7), rgba(45, 74, 62, 0.9))
            `,
          }}
        />
        {/* Stage lights */}
        <div className="absolute top-0 left-1/4 w-32 h-full bg-gradient-to-b from-yellow-500/20 to-transparent transform -skew-x-12" />
        <div className="absolute top-0 right-1/3 w-24 h-full bg-gradient-to-b from-pink-500/20 to-transparent transform skew-x-12" />
        
        {/* Placeholder note */}
        <div className="absolute bottom-2 right-2 text-xs text-white/50">
          [Placeholder: Band performance wide shot]
        </div>
      </div>

      {/* Content Section */}
      <div className="bg-background py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Text Content - Left */}
            <div className={`transition-all duration-1000 ${loaded ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
              <div className="prose prose-lg max-w-none">
                <p className="text-lg leading-relaxed mb-6">
                  Multidimensional conductor Julie Desbordes leads ensembles in the Americas, Asia, and 
                  her native France. Music Director of the Philharmonia Orchestra at Arizona State 
                  University, where she also teaches conducting, she serves as Music Director of three 
                  additional ensembles in greater Phoenix: the Tempe Winds, Salt River Brass, and the 
                  Philharmonic Orchestra of the Phoenix Youth Symphony Orchestras.
                </p>

                <p className="text-lg leading-relaxed mb-6">
                  Prior to arriving in Arizona, Ms. Desbordes conducted community and youth orchestras in 
                  New York City, among them, the Turtle Bay Youth Orchestra, the Queer Urban Orchestra, 
                  and the Chelsea Symphony. With those ensembles, she presented innovative programs 
                  that attracted large, enthusiastic audiences. In between her New York commitments, she 
                  appeared as a guest conductor with orchestras in Hong Kong, Taiwan, Malaysia, 
                  Venezuela and Cuba.
                </p>

                <p className="text-lg leading-relaxed mb-6">
                  As both a conductor and an educator, Ms. Desbordes has years of experience developing 
                  new audiences for concert music. Her triumphs at engaging audiences arise from both 
                  her musical and curatorial insights. When crafting concert programs, she creates 
                  experiences that move performers and listeners alike, often spotlighting music by 
                  contemporary and under-represented composers. When conducting, she energizes those 
                  around her, rousing musicians to play from the heart and prompting listeners to become 
                  supporters. She also empowers music teachers to achieve comparable success by 
                  regularly leading workshops for educators at the Weill Music Institute of Carnegie Hall.
                </p>
              </div>
            </div>

            {/* Photo Card - Right */}
            <div className={`lg:sticky lg:top-32 transition-all duration-1000 delay-300 ${loaded ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
              <div className="relative">
                {/* Photo Container with overlay */}
                <div className="relative overflow-hidden rounded-lg shadow-2xl group">
                  {/* Placeholder for Julie's photo */}
                  <div className="aspect-[3/4] bg-gradient-to-br from-gray-300 to-gray-400 relative">
                    {/* Placeholder silhouette */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg className="w-32 h-32 text-gray-500/50" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                      </svg>
                    </div>
                    <div className="absolute bottom-2 left-2 right-2 text-center text-xs text-gray-600 bg-white/80 rounded p-2">
                      [Placeholder: Professional headshot of Julie Desbordes in conductor attire, confident pose, professional lighting]
                    </div>
                  </div>
                  
                  {/* Gradient overlay with text */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary/95 via-primary/80 to-transparent p-6 pt-20">
                    <p className="text-white/80 text-lg">Music Director</p>
                    <h2 className="text-white text-3xl md:text-4xl font-bold">Julie Desbordes</h2>
                  </div>

                  {/* Decorative corner */}
                  <div className="absolute top-4 right-4 w-16 h-16 border-t-4 border-r-4 border-accent opacity-60" />
                </div>

                {/* Decorative element below */}
                <div className="mt-4 flex justify-center">
                  <div className="w-24 h-1 bg-accent" />
                </div>
              </div>
            </div>
          </div>

          {/* Additional Content */}
          <div className={`mt-12 transition-all duration-1000 delay-500 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <div className="prose prose-lg max-w-none">
              <p className="text-lg leading-relaxed mb-6 italic border-l-4 border-accent pl-6">
                Active in the El Sistema movement, which transforms children&apos;s lives through music making, 
                she was a featured cast member in the documentary film, Crescendo! The Power of 
                Music, directed by Jamie Bernstein, and she is a frequent guest conductor and teaching 
                artist for youth ensembles internationally. Eric Booth, a Senior Advisor to El Sistema in the 
                U.S., said, &quot;Julie Desbordes has that unteachable natural gift of being an inspiring conductor 
                leader for high level musicians and an inspiring teacher to music learners at all levels.&quot;
              </p>

              <p className="text-lg leading-relaxed">
                Ms. Desbordes holds Master and Bachelor degrees in conducting and trumpet performance 
                from conservatoires in France and Canada. In 2023, she will receive the Doctor of Musical 
                Arts degree in orchestral conducting from the Peabody Conservatory of The Johns Hopkins 
                University. Her conducting mentors included Gustav Meier, Raffi Armenian and Marin 
                Alsop.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
