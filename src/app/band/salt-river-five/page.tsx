export const metadata = {
  title: "Salt River Five | Salt River Brass",
  description: "The Salt River Five is a brass quintet featuring members of the Salt River Brass.",
};

export default function SaltRiverFivePage() {
  return (
    <div className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-primary text-center mb-4">
          Salt River Five
        </h1>
        <p className="text-xl text-accent text-center mb-12">Brass Quintet</p>

        <div className="prose prose-lg max-w-none text-center mb-12">
          <p className="text-lg leading-relaxed">
            The Salt River Five is a brass quintet featuring talented members of the 
            Salt River Brass. Available for private events, weddings, corporate functions, 
            and community performances.
          </p>
        </div>

        {/* Placeholder for quintet members */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-12">
          {["Trumpet 1", "Trumpet 2", "French Horn", "Trombone", "Tuba"].map((instrument, i) => (
            <div key={i} className="text-center">
              <div className="bg-primary/10 rounded-full aspect-square mb-3 flex items-center justify-center">
                <span className="text-4xl">🎺</span>
              </div>
              <p className="font-semibold text-primary">Member Name</p>
              <p className="text-sm text-foreground/60">{instrument}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="/contact"
            className="inline-block bg-cta text-white px-8 py-4 rounded font-bold hover:bg-cta-hover transition-colors"
          >
            Book the Salt River Five
          </a>
        </div>
      </div>
    </div>
  );
}

