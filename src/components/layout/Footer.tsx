import Link from "next/link";

const footerLinks = [
  { label: "HOME", href: "/" },
  { label: "ABOUT", href: "/about" },
  { label: "BAND MEMBERS", href: "/band/members" },
  { label: "CONCERTS", href: "/concerts" },
  { label: "ATTENDING", href: "/concerts/attending" },
  { label: "CONTACT", href: "/contact" },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/saltriverbrass/",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/saltriverbrass/",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: "Twitter",
    href: "https://twitter.com/saltriverbrass",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="relative">
      {/* Background Image Placeholder - Arizona Red Rocks */}
      <div 
        className="absolute inset-0 bg-gradient-to-b from-primary/95 to-primary/90"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(45, 74, 62, 0.92), rgba(45, 74, 62, 0.95)), 
            url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 400'%3E%3Cdefs%3E%3ClinearGradient id='sky' x1='0%25' y1='0%25' x2='0%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23c97d4a'/%3E%3Cstop offset='100%25' style='stop-color:%23d4956a'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill='url(%23sky)' width='1200' height='400'/%3E%3Cpath fill='%238B4513' d='M0,300 Q150,200 300,280 T600,250 T900,290 T1200,260 L1200,400 L0,400 Z'/%3E%3Cpath fill='%23A0522D' d='M0,320 Q200,280 400,310 T800,290 T1200,320 L1200,400 L0,400 Z'/%3E%3C/svg%3E")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom',
        }}
      />
      {/* TODO: Replace with actual Arizona red rocks panorama image */}

      <div className="relative max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          {/* Navigation Links - Left */}
          <div>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-accent font-bold text-lg hover:text-yellow-300 transition-colors relative group inline-block"
                  >
                    {link.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Logo - Center */}
          <div className="flex flex-col items-center">
            <div className="mb-4">
              {/* SRB Logo */}
              <svg className="w-32 h-32 text-accent/80" viewBox="0 0 100 120" fill="currentColor">
                <path d="M50,10 Q65,15 70,30 Q72,40 68,50 L55,45 Q58,38 55,30 Q52,23 45,22 Z" />
                <text x="50" y="75" textAnchor="middle" fontSize="24" fontWeight="bold" fill="currentColor">S</text>
                <text x="35" y="100" textAnchor="middle" fontSize="20" fontWeight="bold" fill="currentColor">R</text>
                <text x="65" y="100" textAnchor="middle" fontSize="20" fontWeight="bold" fill="currentColor">B</text>
                <line x1="20" y1="108" x2="80" y2="108" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
            <p className="text-accent/80 text-sm tracking-widest">SALT RIVER BRASS</p>
          </div>

          {/* Contact Info - Right */}
          <div className="text-right">
            <p className="text-accent text-sm mb-2">A nonprofit 501(c)(3) corporation</p>
            <p className="text-white/80 text-sm">PO Box 25619</p>
            <p className="text-white/80 text-sm">Tempe, Arizona 85285</p>
            <a href="tel:4802704407" className="text-accent hover:text-yellow-300 transition-colors block mt-2">
              (480) 270-4407
            </a>
            <Link href="/contact" className="text-accent hover:text-yellow-300 transition-colors block mt-1">
              Contact Us
            </Link>
            <p className="text-white/60 text-sm mt-4">All Rights Reserved</p>
            <div className="mt-2 space-x-3">
              <Link href="/terms" className="text-accent text-sm hover:text-yellow-300 transition-colors underline">
                Terms Of Use
              </Link>
              <Link href="/privacy" className="text-accent text-sm hover:text-yellow-300 transition-colors underline">
                Privacy Policy
              </Link>
            </div>
            <a 
              href="mailto:saltriverbrass@gmail.com" 
              className="text-accent hover:text-yellow-300 transition-colors block mt-4 underline"
            >
              saltriverbrass@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative bg-primary/50 py-4">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
          <p className="text-white/60 text-sm">
            2018 © Copyright | Salt River Brass
          </p>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-primary hover:scale-110 transition-transform duration-200"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
