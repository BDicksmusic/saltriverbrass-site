import Link from "next/link";

export const metadata = {
  title: "Volunteer | Salt River Brass",
  description: "Volunteer with the Salt River Brass. Help us behind the scenes at concerts and events.",
};

export default function VolunteerPage() {
  return (
    <div className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-primary text-center mb-4">
          Volunteer With Us
        </h1>
        <p className="text-xl text-center text-foreground/70 mb-12">
          Help bring world-class brass band music to Arizona.
        </p>

        <div className="prose prose-lg max-w-none mb-12">
          <p className="text-lg leading-relaxed mb-6">
            The Salt River Brass relies on dedicated volunteers to help make our concerts 
            a success. Whether you can help at one concert or throughout the season, 
            we&apos;d love to have you on our team!
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">Volunteer Opportunities</h2>
          
          <div className="grid md:grid-cols-2 gap-6 not-prose mb-8">
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-primary mb-2">Concert Day</h3>
              <ul className="text-foreground/70 space-y-1">
                <li>• Greeting patrons</li>
                <li>• Distributing programs</li>
                <li>• Ushering</li>
                <li>• Merchandise sales</li>
              </ul>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-primary mb-2">Behind the Scenes</h3>
              <ul className="text-foreground/70 space-y-1">
                <li>• Stage setup assistance</li>
                <li>• Equipment transport</li>
                <li>• Photography/videography</li>
                <li>• Social media help</li>
              </ul>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-primary mb-2">Administrative</h3>
              <ul className="text-foreground/70 space-y-1">
                <li>• Marketing support</li>
                <li>• Graphic design</li>
                <li>• Event planning</li>
                <li>• Fundraising</li>
              </ul>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-primary mb-2">Special Skills</h3>
              <ul className="text-foreground/70 space-y-1">
                <li>• Web development</li>
                <li>• Legal/accounting</li>
                <li>• Grant writing</li>
                <li>• Community outreach</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">Benefits of Volunteering</h2>
          <ul className="space-y-2 mb-8">
            <li className="flex items-start gap-2">
              <span className="text-accent">✓</span>
              <span>Free admission to concerts</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent">✓</span>
              <span>Meet our talented musicians</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent">✓</span>
              <span>Be part of Arizona&apos;s premier brass band family</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent">✓</span>
              <span>Volunteer appreciation events</span>
            </li>
          </ul>
        </div>

        <div className="bg-accent/10 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-primary mb-4">Ready to Get Involved?</h3>
          <p className="text-foreground/70 mb-6">
            Contact us to learn more about volunteer opportunities.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-cta text-white px-8 py-4 rounded font-bold hover:bg-cta-hover transition-colors"
          >
            Sign Up to Volunteer
          </Link>
        </div>
      </div>
    </div>
  );
}

