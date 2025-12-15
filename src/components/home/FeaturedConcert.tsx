"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Concert,
  getConcerts,
  getUpcomingConcerts,
  formatConcertDate,
  getPosterUrl,
} from "@/lib/concerts";

export default function FeaturedConcert() {
  const [concert, setConcert] = useState<Concert | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadConcert() {
      try {
        const allConcerts = await getConcerts();
        const upcoming = getUpcomingConcerts(allConcerts);
        if (upcoming.length > 0) {
          setConcert(upcoming[0]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadConcert();
  }, []);

  if (loading || !concert) {
    return null;
  }

  const { date, time } = formatConcertDate(concert.date);
  const posterUrl = getPosterUrl(concert.posterUrl);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-2">
            Next Concert
          </h2>
          <p className="text-accent font-semibold uppercase tracking-wider">
            Tickets Available Now!
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Poster */}
          {posterUrl && (
            <div className="lg:w-1/3">
              <Image
                src={posterUrl}
                alt={`${concert.title} poster`}
                width={400}
                height={560}
                className="rounded-lg shadow-2xl w-full max-w-sm mx-auto"
              />
            </div>
          )}

          {/* Details */}
          <div className="lg:w-2/3 text-center lg:text-left">
            <p className="text-accent font-semibold uppercase tracking-wider mb-2">
              {date}
              {time && ` • ${time}`}
            </p>
            <h3 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              {concert.title}
            </h3>
            <p className="text-foreground/70 mb-4">📍 {concert.venue}</p>
            {concert.description && (
              <p className="text-lg text-foreground/80 leading-relaxed mb-8 max-w-2xl">
                {concert.description}
              </p>
            )}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              {concert.ticketLink ? (
                <a
                  href={concert.ticketLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-cta text-white px-8 py-4 rounded font-bold text-lg hover:bg-cta-hover transition-colors"
                >
                  Get Tickets
                </a>
              ) : (
                <span className="text-foreground/50 italic">
                  Tickets Coming Soon
                </span>
              )}
              <Link
                href="/concerts"
                className="border-2 border-primary text-primary px-8 py-4 rounded font-bold text-lg hover:bg-primary hover:text-white transition-colors"
              >
                View All Concerts
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

