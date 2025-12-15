"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Concert,
  getConcerts,
  getUpcomingConcerts,
  groupBySeason,
  getCurrentSeason,
  formatConcertDate,
  getPosterUrl,
} from "@/lib/concerts";

export default function ConcertList() {
  const [concerts, setConcerts] = useState<Concert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadConcerts() {
      try {
        const allConcerts = await getConcerts();
        const upcoming = getUpcomingConcerts(allConcerts);
        setConcerts(upcoming);
      } catch (err) {
        setError("Unable to load schedule.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadConcerts();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-12 text-foreground/60">
        Loading schedule...
      </div>
    );
  }

  if (error) {
    return <div className="text-center py-12 text-red-600">{error}</div>;
  }

  if (concerts.length === 0) {
    return (
      <div className="text-center py-12">
        No upcoming concerts scheduled. Check back soon!
      </div>
    );
  }

  const seasons = groupBySeason(concerts);
  const currentSeason = getCurrentSeason();
  const sortedSeasons = Object.keys(seasons).sort();
  const firstSeason = sortedSeasons[0];

  return (
    <div className="max-w-5xl mx-auto">
      {/* Main Header */}
      <h1 className="text-3xl md:text-4xl font-light text-primary text-center uppercase tracking-widest mb-8">
        {firstSeason === currentSeason
          ? `Join Us for Our ${firstSeason} Season!`
          : `Get Ready for Our Upcoming ${firstSeason} Season!`}
      </h1>

      <div className="border-t-2 border-primary pt-8">
        {sortedSeasons.map((season) => (
          <div key={season}>
            {/* Season Header (only if multiple seasons) */}
            {sortedSeasons.length > 1 && (
              <h2
                className={`text-xl font-bold mb-6 pb-3 border-b-3 ${
                  season === currentSeason
                    ? "text-primary border-accent"
                    : "text-cta border-cta"
                }`}
              >
                {season === currentSeason
                  ? `${season} Season`
                  : `Upcoming: ${season} Season`}
              </h2>
            )}

            {/* Concert Cards */}
            {seasons[season].map((concert) => (
              <ConcertCard key={concert.id} concert={concert} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function ConcertCard({ concert }: { concert: Concert }) {
  const { date, time } = formatConcertDate(concert.date);
  const posterUrl = getPosterUrl(concert.posterUrl);
  const hasTickets = !!concert.ticketLink;
  const ticketUrl = concert.ticketLink || "#";

  return (
    <div className="flex flex-col md:flex-row gap-8 py-8 border-b border-gray-200">
      {/* Poster */}
      <Link
        href={ticketUrl}
        target={hasTickets ? "_blank" : undefined}
        className="flex-shrink-0 group"
      >
        <div className="relative w-full md:w-64 overflow-hidden rounded-lg shadow-lg transition-all duration-200 group-hover:scale-[1.02] group-hover:shadow-xl">
          {posterUrl ? (
            <Image
              src={posterUrl}
              alt={`${concert.title} poster`}
              width={256}
              height={360}
              className="w-full h-auto transition-all duration-200 group-hover:brightness-90"
            />
          ) : (
            <div className="w-full h-80 bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
              <span className="text-6xl opacity-50">🎺</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-center pb-4">
            <span className="text-white font-semibold uppercase tracking-wide">
              {hasTickets ? "Get Tickets" : "View Details"}
            </span>
          </div>
        </div>
      </Link>

      {/* Details */}
      <div className="flex-grow flex flex-col justify-center">
        {/* Date */}
        <p className="text-accent font-semibold uppercase tracking-wide text-sm mb-2">
          {date}
          {time && ` • ${time}`}
        </p>

        {/* Title with arrow */}
        <Link
          href={ticketUrl}
          target={hasTickets ? "_blank" : undefined}
          className="group inline-block mb-3"
        >
          <h3 className="text-2xl md:text-3xl font-normal text-primary group-hover:text-cta transition-colors duration-500 inline-flex items-center">
            {concert.title}
            <span className="ml-0 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-500 text-cta">
              →
            </span>
          </h3>
        </Link>

        {/* Venue */}
        {concert.venueMapUrl ? (
          <a
            href={concert.venueMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground/70 hover:text-cta transition-colors duration-500 mb-4 inline-block"
          >
            📍 {concert.venue}
          </a>
        ) : (
          <p className="text-foreground/70 mb-4">📍 {concert.venue}</p>
        )}

        {/* Description */}
        {concert.description && (
          <p className="text-foreground/80 leading-relaxed mb-6">
            {concert.description}
          </p>
        )}

        {/* CTA */}
        <div>
          {hasTickets ? (
            <a
              href={concert.ticketLink!}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-cta text-white px-8 py-3 rounded font-semibold uppercase tracking-wide hover:bg-cta-hover transition-all duration-500 hover:-translate-y-0.5"
            >
              Get Tickets
            </a>
          ) : (
            <span className="text-foreground/50 italic">
              Details Coming Soon
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

