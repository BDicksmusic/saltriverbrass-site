export const metadata = {
  title: "Attending Concerts | Salt River Brass",
  description: "Everything you need to know about attending Salt River Brass concerts at Mesa Arts Center.",
};

export default function AttendingPage() {
  return (
    <div className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-primary text-center mb-12">
          Attending Concerts
        </h1>

        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-bold text-primary mb-4">Venue</h2>
          <p className="text-lg leading-relaxed mb-6">
            Salt River Brass performs at the beautiful <strong>Ikeda Theater</strong> at 
            <strong> Mesa Arts Center</strong>, located at 1 East Main Street, Mesa, AZ 85201.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">Parking</h2>
          <p className="text-lg leading-relaxed mb-6">
            Free parking is available in the Mesa Arts Center parking garage, 
            accessible from Center Street. Additional street parking is available 
            in downtown Mesa.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">Tickets</h2>
          <p className="text-lg leading-relaxed mb-6">
            Tickets are available through the Mesa Arts Center box office and online. 
            Season subscriptions offer the best value and guarantee your seats for 
            all concerts.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">Concert Times</h2>
          <p className="text-lg leading-relaxed mb-6">
            Most concerts begin at <strong>3:00 PM</strong> on Sunday afternoons. 
            Doors open 30 minutes before the performance. We recommend arriving 
            early to find parking and get settled.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">Accessibility</h2>
          <p className="text-lg leading-relaxed mb-6">
            Mesa Arts Center is fully accessible. Wheelchair seating is available. 
            Please contact the box office for specific accessibility needs.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">What to Expect</h2>
          <p className="text-lg leading-relaxed mb-6">
            Our concerts are family-friendly and last approximately 2 hours with 
            an intermission. The dress code is casual – come as you are and enjoy 
            world-class brass band music!
          </p>
        </div>

        <div className="mt-12 p-8 bg-primary/5 rounded-lg">
          <h3 className="text-xl font-bold text-primary mb-4">Mesa Arts Center</h3>
          <p className="text-foreground/70 mb-4">
            1 East Main Street<br />
            Mesa, AZ 85201
          </p>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Mesa+Arts+Center+1+E+Main+St+Mesa+AZ"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cta font-semibold hover:text-cta-hover"
          >
            Get Directions →
          </a>
        </div>
      </div>
    </div>
  );
}

