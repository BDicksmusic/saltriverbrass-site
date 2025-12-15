import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative bg-primary text-white py-24 md:py-32">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 text-center">
        <p className="text-accent italic text-lg md:text-xl mb-4">
          Arizona&apos;s Premier Brass Band
        </p>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">
          SALT RIVER BRASS
        </h1>
        
        <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-2xl mx-auto">
          Experience the brilliance of a military band, the sonorities of a symphony, 
          and the warmth of a chamber ensemble.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/concerts"
            className="bg-accent text-primary px-8 py-4 rounded font-bold text-lg hover:bg-yellow-400 transition-colors"
          >
            Get Tickets
          </Link>
          <Link
            href="/about"
            className="border-2 border-white text-white px-8 py-4 rounded font-bold text-lg hover:bg-white hover:text-primary transition-colors"
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}

