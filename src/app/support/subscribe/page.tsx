"use client";

import { useState } from "react";

export default function SubscribePage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Integrate with Mailchimp or email service
    console.log("Subscribe:", email);
    setSubmitted(true);
  };

  return (
    <div className="py-12 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
          Stay Connected
        </h1>
        <p className="text-xl text-foreground/70 mb-12">
          Subscribe to our newsletter for concert announcements, behind-the-scenes 
          updates, and exclusive offers.
        </p>

        {submitted ? (
          <div className="bg-green-50 border border-green-200 rounded-lg p-8">
            <div className="text-5xl mb-4">🎺</div>
            <h2 className="text-2xl font-bold text-green-800 mb-2">
              Thanks for Subscribing!
            </h2>
            <p className="text-green-700">
              You&apos;ll receive our next newsletter in your inbox.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-grow px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <button
                type="submit"
                className="bg-cta text-white px-8 py-3 rounded-lg font-bold hover:bg-cta-hover transition-colors"
              >
                Subscribe
              </button>
            </div>
            <p className="text-sm text-foreground/50 mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </form>
        )}

        <div className="mt-16">
          <h2 className="text-2xl font-bold text-primary mb-6">What You&apos;ll Get</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6">
              <div className="text-4xl mb-4">🎵</div>
              <h3 className="font-bold text-primary mb-2">Concert Announcements</h3>
              <p className="text-foreground/70 text-sm">
                Be the first to know about upcoming performances
              </p>
            </div>
            <div className="p-6">
              <div className="text-4xl mb-4">🎟️</div>
              <h3 className="font-bold text-primary mb-2">Exclusive Offers</h3>
              <p className="text-foreground/70 text-sm">
                Special discounts and early ticket access
              </p>
            </div>
            <div className="p-6">
              <div className="text-4xl mb-4">📰</div>
              <h3 className="font-bold text-primary mb-2">Band Updates</h3>
              <p className="text-foreground/70 text-sm">
                Behind-the-scenes news and musician spotlights
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

