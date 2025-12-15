export const metadata = {
  title: "Board of Directors | Salt River Brass",
  description: "Meet the Board of Directors of the Salt River Brass.",
};

// Placeholder data - will be synced from Notion
const boardMembers = [
  { name: "Board Member", role: "President" },
  { name: "Board Member", role: "Vice President" },
  { name: "Board Member", role: "Secretary" },
  { name: "Board Member", role: "Treasurer" },
  { name: "Board Member", role: "Member at Large" },
  { name: "Board Member", role: "Member at Large" },
];

export default function BoardPage() {
  return (
    <div className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-primary text-center mb-12">
          Board of Directors
        </h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {boardMembers.map((member, i) => (
            <div key={i} className="text-center p-6 bg-white rounded-lg shadow-md">
              <div className="bg-primary/10 rounded-full w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                <span className="text-4xl">👤</span>
              </div>
              <h3 className="text-xl font-bold text-primary">{member.name}</h3>
              <p className="text-accent font-medium">{member.role}</p>
            </div>
          ))}
        </div>

        <p className="text-center text-foreground/60 mt-12">
          Board member details synced from Notion coming soon.
        </p>
      </div>
    </div>
  );
}

