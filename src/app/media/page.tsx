export const metadata = {
  title: "Media & Press | Salt River Brass",
  description: "Press coverage, articles, and media resources for the Salt River Brass.",
};

// Placeholder data - will be synced from Notion
const pressItems = [
  {
    title: "Salt River Brass Announces New Season",
    source: "Arizona Republic",
    date: "2024",
    type: "Article",
  },
  {
    title: "Interview with Music Director Julie Desbordes",
    source: "KJZZ",
    date: "2023",
    type: "Radio",
  },
  {
    title: "Arizona's Premier Brass Band Celebrates 35 Years",
    source: "Mesa Independent",
    date: "2023",
    type: "Article",
  },
];

export default function MediaPage() {
  return (
    <div className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-primary text-center mb-12">
          Media & Press
        </h1>

        <div className="space-y-6 mb-12">
          {pressItems.map((item, i) => (
            <div
              key={i}
              className="p-6 bg-white rounded-lg shadow-md border-l-4 border-accent"
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-sm text-accent font-medium">{item.type}</span>
                <span className="text-sm text-foreground/50">{item.date}</span>
              </div>
              <h3 className="text-xl font-bold text-primary mb-1">{item.title}</h3>
              <p className="text-foreground/70">{item.source}</p>
            </div>
          ))}
        </div>

        <p className="text-center text-foreground/60 mb-12">
          Full media archive synced from Notion coming soon.
        </p>

        <div className="bg-primary/5 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-primary mb-4">Press Inquiries</h2>
          <p className="text-foreground/70 mb-6">
            For press inquiries, interview requests, or media resources, 
            please contact us.
          </p>
          <a
            href="mailto:saltriverbrass@gmail.com"
            className="inline-block bg-cta text-white px-8 py-4 rounded font-bold hover:bg-cta-hover transition-colors"
          >
            Contact Press Team
          </a>
        </div>
      </div>
    </div>
  );
}

