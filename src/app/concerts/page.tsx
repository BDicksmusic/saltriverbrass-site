import HeroBanner from "@/components/ui/HeroBanner";
import ConcertList from "@/components/concerts/ConcertList";

export const metadata = {
  title: "Season Concerts | Salt River Brass",
  description: "View upcoming Salt River Brass concerts at Mesa Arts Center. Get tickets for Arizona's premier brass band performances.",
};

export default function ConcertsPage() {
  return (
    <>
      <HeroBanner
        title="SEASON CONCERTS"
        imageDescription="Wide shot of Salt River Brass performing on the Ikeda Theater stage with dramatic pink and gold stage lighting, audience visible in foreground."
        height="tall"
      />
      <div className="py-12 px-4 bg-background">
        <ConcertList />
      </div>
    </>
  );
}
