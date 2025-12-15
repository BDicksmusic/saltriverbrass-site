const BASE_URL = 'https://bdicksmusic.github.io/notion-to-squarespace';
const JSON_URL = `${BASE_URL}/concerts.json`;

export interface Concert {
  id: string;
  title: string;
  programName: string;
  date: string;
  venue: string;
  venueMapUrl: string | null;
  ticketLink: string | null;
  description: string;
  posterUrl: string | null;
  season: string;
}

export async function getConcerts(): Promise<Concert[]> {
  const response = await fetch(`${JSON_URL}?t=${Date.now()}`, {
    next: { revalidate: 3600 }, // Revalidate every hour
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch concerts');
  }
  
  return response.json();
}

export function getCurrentSeason(): string {
  const today = new Date();
  const month = today.getMonth();
  const year = today.getFullYear();
  
  if (month >= 7) { // August onwards
    return `${year}-${year + 1}`;
  } else {
    return `${year - 1}-${year}`;
  }
}

export function getUpcomingConcerts(concerts: Concert[]): Concert[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  return concerts.filter((concert) => {
    const concertDate = new Date(concert.date);
    return concertDate >= today;
  });
}

export function groupBySeason(concerts: Concert[]): Record<string, Concert[]> {
  const seasons: Record<string, Concert[]> = {};
  
  concerts.forEach((concert) => {
    if (!seasons[concert.season]) {
      seasons[concert.season] = [];
    }
    seasons[concert.season].push(concert);
  });
  
  return seasons;
}

export function formatConcertDate(dateString: string): { date: string; time: string | null } {
  const dateObj = new Date(dateString);
  
  const date = dateObj.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'America/Phoenix',
  });
  
  let time: string | null = null;
  if (dateString.includes('T')) {
    time = dateObj.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      timeZone: 'America/Phoenix',
    });
  }
  
  return { date, time };
}

export function getPosterUrl(posterPath: string | null): string | null {
  if (!posterPath) return null;
  return `${BASE_URL}/${posterPath}`;
}

