import Link from "next/link";

export const metadata = {
  title: "Salt River Youth Brass Band | Salt River Brass",
  description: "The Salt River Youth Brass Band provides young musicians the opportunity to perform with Arizona's premier brass band.",
};

export default function YouthBandPage() {
  return (
    <div className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-primary text-center mb-4">
          Salt River Youth Brass Band
        </h1>
        <p className="text-xl text-accent text-center mb-12">Inspiring the Next Generation</p>

        <div className="prose prose-lg max-w-none mb-12">
          <p className="text-lg leading-relaxed mb-6">
            The Salt River Youth Brass Band (SRYBB) provides young musicians ages 12-21 
            the opportunity to learn and perform brass band music alongside experienced 
            members of the Salt River Brass.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">About the Program</h2>
          <p className="text-lg leading-relaxed mb-6">
            Students rehearse weekly and perform at select Salt River Brass concerts 
            throughout the season. The program emphasizes musical excellence, teamwork, 
            and the joy of making music together.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">Join the Youth Band</h2>
          <p className="text-lg leading-relaxed mb-6">
            Auditions are held annually. Students should have at least 2 years of 
            experience on their instrument and be able to read music. Instruments 
            include cornets, flugelhorns, tenor horns, baritones, euphoniums, 
            trombones, tubas, and percussion.
          </p>
        </div>

        <div className="bg-primary/5 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-primary mb-4">Interested in Joining?</h3>
          <p className="text-foreground/70 mb-6">
            Contact us to learn more about auditions and the upcoming season.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-cta text-white px-8 py-4 rounded font-bold hover:bg-cta-hover transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}

