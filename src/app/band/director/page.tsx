export const metadata = {
  title: "Music Director - Julie Desbordes | Salt River Brass",
  description: "Meet Julie Desbordes, Music Director of the Salt River Brass since 2022.",
};

export default function DirectorPage() {
  return (
    <div className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-primary text-center mb-4">
          Music Director
        </h1>
        <p className="text-xl text-accent text-center mb-12">Julie Desbordes</p>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Photo Placeholder */}
          <div className="md:col-span-1">
            <div className="bg-primary/10 rounded-lg aspect-[3/4] flex items-center justify-center">
              <span className="text-6xl">🎼</span>
            </div>
          </div>

          {/* Bio */}
          <div className="md:col-span-2 prose prose-lg">
            <p className="text-lg leading-relaxed mb-6">
              After a 10-month search, the Salt River Brass Board of Directors announced 
              Julie Desbordes as Music Director, effective June 1, 2022. Internationally 
              recognized for presenting innovative programs and developing new audiences 
              for ensemble music, Desbordes made her debut at the band&apos;s first concert 
              of its 2022-2023 season on October 16, 2022.
            </p>

            <p className="text-lg leading-relaxed mb-6">
              Desbordes&apos; appointment represents a significant moment for Salt River Brass. 
              The third Music Director in its 34-year history, Desbordes is the first woman 
              to serve in this role for the Salt River Brass, and one of only a small number 
              of women leading brass bands across the globe.
            </p>

            <p className="text-lg leading-relaxed">
              Under her leadership, the Salt River Brass continues to present world-class 
              performances that thrill audiences while challenging and inspiring our volunteer musicians.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

