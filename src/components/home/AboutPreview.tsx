import Link from "next/link";

export default function AboutPreview() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
              The Salt River Brass
            </h2>
            <p className="text-lg text-foreground/80 leading-relaxed mb-4">
              The Salt River Brass&apos;s 36-person membership ranges in age from 16 to 80 
              and includes some of the Valley&apos;s best musicians who volunteer their time 
              to fulfill the band&apos;s mission.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed mb-6">
              Picture thirty-six brass and percussion virtuosi crafting the upbeat 
              brilliance of a military band, the full-throated sonorities of a symphony 
              orchestra, and the warm intimate sounds of a chamber group.
            </p>
            <Link
              href="/band/members"
              className="inline-flex items-center text-cta font-semibold hover:text-cta-hover transition-colors group"
            >
              Meet The Band
              <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>

          {/* Image Placeholder */}
          <div className="bg-primary/10 rounded-lg aspect-video flex items-center justify-center">
            <span className="text-6xl">🎺</span>
          </div>
        </div>
      </div>
    </section>
  );
}

