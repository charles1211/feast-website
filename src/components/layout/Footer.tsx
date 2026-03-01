import Link from "next/link";
import { Sun, Heart, Facebook, Instagram, Youtube, Twitter } from "lucide-react";

const footerLinks = {
  "The Feast": [
    { label: "About", href: "/about" },
    { label: "Find a Feast", href: "/find-a-feast" },
    { label: "Talks & Series", href: "/talks" },
    { label: "News & Stories", href: "/news" },
  ],
  Community: [
    { label: "Youth", href: "/youth" },
    { label: "Prayer", href: "/prayer" },
    { label: "Give", href: "/give" },
    { label: "Get the App", href: "/app" },
  ],
  Connect: [
    { label: "Contact Us", href: "/contact" },
    { label: "Volunteer", href: "/volunteer" },
    { label: "Partner With Us", href: "/partner" },
    { label: "Light of Jesus Family", href: "https://lightofjesus.com.ph" },
  ],
};

const socials = [
  { icon: Facebook, href: "https://facebook.com/thefeastph", label: "Facebook" },
  { icon: Instagram, href: "https://instagram.com/thefeastph", label: "Instagram" },
  { icon: Youtube, href: "https://youtube.com/@thefeastph", label: "YouTube" },
  { icon: Twitter, href: "https://twitter.com/thefeastph", label: "Twitter" },
];

export function Footer() {
  return (
    <footer className="bg-feast-charcoal text-white">
      {/* Top gradient line */}
      <div className="h-1 bg-gradient-to-r from-feast-gold via-feast-orange to-sky-500" />

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-feast-gold to-feast-orange flex items-center justify-center">
                <Sun className="w-5 h-5 text-white" />
              </div>
              <span className="font-heading text-2xl font-bold">
                Feast<span className="text-feast-gold">.ph</span>
              </span>
            </Link>
            <p className="text-white/70 leading-relaxed mb-6 max-w-sm">
              The Feast is a weekly prayer gathering of the Light of Jesus Family,
              bringing hope, love, and community to Filipinos worldwide.
            </p>
            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-feast-gold/20 hover:text-feast-gold flex items-center justify-center transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="font-heading font-bold text-sm uppercase tracking-widest text-feast-gold mb-4">
                {group}
              </h4>
              <ul className="flex flex-col gap-2">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-white/70 hover:text-white text-sm transition-colors duration-200"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-sm">
            © {new Date().getFullYear()} The Feast · Light of Jesus Family. All rights reserved.
          </p>
          <p className="text-white/40 text-sm flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-feast-orange fill-feast-orange" /> for the Kingdom
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="text-white/50 hover:text-white text-sm transition-colors">Privacy</Link>
            <Link href="/terms" className="text-white/50 hover:text-white text-sm transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
