export const metadata = {
  title: "Band Members | Salt River Brass",
  description: "Meet the 36 volunteer musicians of the Salt River Brass, Arizona's premier brass band.",
};

export default function MembersPage() {
  return (
    <div className="py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-primary text-center mb-4">
          Band Members
        </h1>
        <p className="text-xl text-center text-foreground/70 mb-12 max-w-2xl mx-auto">
          The Salt River Brass&apos;s 36-person membership ranges in age from 16 to 80 
          and includes some of the Valley&apos;s best musicians who volunteer their time 
          to fulfill the band&apos;s mission.
        </p>

        {/* Placeholder for member grid - will be populated from Notion later */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="text-center">
              <div className="bg-primary/10 rounded-full aspect-square mb-3 flex items-center justify-center">
                <span className="text-4xl">🎺</span>
              </div>
              <p className="font-semibold text-primary">Band Member</p>
              <p className="text-sm text-foreground/60">Instrument</p>
            </div>
          ))}
        </div>

        <p className="text-center text-foreground/60 mt-12">
          Full member listing coming soon.
        </p>
      </div>
    </div>
  );
}

