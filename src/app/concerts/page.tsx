import ConcertList from "@/components/concerts/ConcertList";

export const metadata = {
  title: "Season Concerts | Salt River Brass",
  description: "View upcoming Salt River Brass concerts at Mesa Arts Center. Get tickets for Arizona's premier brass band performances.",
};

export default function ConcertsPage() {
  return (
    <div className="py-12 px-4">
      <ConcertList />
    </div>
  );
}

