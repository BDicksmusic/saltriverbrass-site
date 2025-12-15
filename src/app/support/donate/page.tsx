import Link from "next/link";

export const metadata = {
  title: "Donate | Salt River Brass",
  description: "Support the Salt River Brass with a tax-deductible donation. Help us continue bringing world-class brass band music to Arizona.",
};

export default function DonatePage() {
  return (
    <div className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-primary text-center mb-4">
          Support the Salt River Brass
        </h1>
        <p className="text-xl text-center text-foreground/70 mb-12">
          Your tax-deductible donation helps us continue our mission.
        </p>

        <div className="prose prose-lg max-w-none mb-12">
          <p className="text-lg leading-relaxed mb-6">
            The Salt River Brass is a 501(c)(3) nonprofit organization. Your generous 
            donations help us continue to provide entertaining and educational concerts, 
            support our youth band program, and maintain the highest quality of musical 
            excellence.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">Ways to Give</h2>
          
          <div className="grid md:grid-cols-2 gap-6 not-prose mb-8">
            <div className="p-6 bg-white rounded-lg shadow-md border-t-4 border-accent">
              <h3 className="text-xl font-bold text-primary mb-2">One-Time Gift</h3>
              <p className="text-foreground/70 mb-4">
                Make a single donation of any amount to support our programs.
              </p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-md border-t-4 border-accent">
              <h3 className="text-xl font-bold text-primary mb-2">Monthly Giving</h3>
              <p className="text-foreground/70 mb-4">
                Become a sustaining member with a recurring monthly gift.
              </p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-md border-t-4 border-accent">
              <h3 className="text-xl font-bold text-primary mb-2">Corporate Sponsorship</h3>
              <p className="text-foreground/70 mb-4">
                Partner with us as a concert or season sponsor.
              </p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-md border-t-4 border-accent">
              <h3 className="text-xl font-bold text-primary mb-2">Legacy Giving</h3>
              <p className="text-foreground/70 mb-4">
                Include the Salt River Brass in your estate planning.
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">Your Impact</h2>
          <ul className="space-y-2 mb-8">
            <li className="flex items-start gap-2">
              <span className="text-accent">✓</span>
              <span>Support free community concerts and outreach programs</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent">✓</span>
              <span>Fund the Salt River Youth Brass Band program</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent">✓</span>
              <span>Help purchase and maintain quality instruments</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent">✓</span>
              <span>Bring guest artists and conductors to Arizona</span>
            </li>
          </ul>
        </div>

        <div className="bg-cta/10 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-primary mb-4">Ready to Donate?</h3>
          <p className="text-foreground/70 mb-6">
            Contact us to learn more about giving opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-block bg-cta text-white px-8 py-4 rounded font-bold hover:bg-cta-hover transition-colors"
            >
              Contact Us to Donate
            </Link>
            <a
              href="mailto:saltriverbrass@gmail.com"
              className="inline-block border-2 border-primary text-primary px-8 py-4 rounded font-bold hover:bg-primary hover:text-white transition-colors"
            >
              Email Us
            </a>
          </div>
          <p className="text-sm text-foreground/50 mt-4">
            Online donation portal coming soon via Stripe
          </p>
        </div>
      </div>
    </div>
  );
}

