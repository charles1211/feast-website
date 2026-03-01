"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "What is The Feast", href: "/about" },
      { label: "Bo Sanchez", href: "/about#bo-sanchez" },
      { label: "Light of Jesus Family", href: "/about#loj" },
      { label: "History", href: "/about#history" },
    ],
  },
  { label: "Find a Feast", href: "/find-a-feast" },
  {
    label: "Talks & Series",
    href: "/talks",
    children: [
      { label: "All Talks", href: "/talks" },
      { label: "Big Talks", href: "/talks?category=big-talks" },
      { label: "Series", href: "/talks?category=series" },
      { label: "Devotionals", href: "/talks?category=devotionals" },
    ],
  },
  { label: "Youth", href: "/youth" },
  { label: "News", href: "/news" },
  { label: "Prayer", href: "/prayer" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-md"
            : "bg-transparent"
        )}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-feast-gold to-feast-orange flex items-center justify-center shadow-gold group-hover:shadow-gold-hover transition-all duration-300">
                  <Sun className="w-4 h-4 text-white" />
                </div>
                <div className="absolute inset-0 rounded-full bg-feast-gold/30 animate-ping opacity-0 group-hover:opacity-100" />
              </div>
              <span className={cn(
                "font-heading text-xl font-bold transition-colors duration-300",
                scrolled ? "text-feast-charcoal" : "text-white"
              )}>
                Feast<span className="text-feast-gold">.ph</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => link.children && setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      "flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                      scrolled
                        ? "text-feast-charcoal hover:text-feast-orange hover:bg-feast-warm"
                        : "text-white/90 hover:text-white hover:bg-white/10"
                    )}
                  >
                    {link.label}
                    {link.children && (
                      <ChevronDown className={cn(
                        "w-3.5 h-3.5 transition-transform duration-200",
                        activeDropdown === link.label && "rotate-180"
                      )} />
                    )}
                  </Link>

                  {/* Dropdown */}
                  <AnimatePresence>
                    {link.children && activeDropdown === link.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 mt-1 w-52 bg-white rounded-2xl shadow-card-hover border border-gray-100 overflow-hidden"
                      >
                        {link.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            className="block px-4 py-3 text-sm text-feast-charcoal hover:bg-feast-warm hover:text-feast-orange transition-colors duration-150"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>

            {/* CTAs */}
            <div className="hidden lg:flex items-center gap-3">
              <Link href="/give">
                <Button
                  variant={scrolled ? "ghost" : "outline"}
                  size="sm"
                  className="text-sm"
                >
                  Give
                </Button>
              </Link>
              <Link href="/find-a-feast">
                <Button variant="primary" size="sm">
                  Find a Feast
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={cn(
                "lg:hidden p-2 rounded-lg transition-colors",
                scrolled
                  ? "text-feast-charcoal hover:bg-feast-warm"
                  : "text-white hover:bg-white/10"
              )}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white lg:hidden"
          >
            <div className="flex flex-col h-full pt-20 pb-8 px-6 overflow-y-auto">
              <nav className="flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block px-4 py-3 rounded-xl text-feast-charcoal font-medium text-lg hover:bg-feast-warm hover:text-feast-orange transition-colors"
                    >
                      {link.label}
                    </Link>
                    {link.children && (
                      <div className="ml-4 mt-1 mb-2 flex flex-col gap-1">
                        {link.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className="block px-4 py-2 rounded-lg text-feast-muted text-sm hover:text-feast-orange transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </nav>
              <div className="mt-8 flex flex-col gap-3">
                <Link href="/find-a-feast" onClick={() => setMobileOpen(false)}>
                  <Button variant="primary" size="lg" className="w-full">
                    Find a Feast Near You
                  </Button>
                </Link>
                <Link href="/give" onClick={() => setMobileOpen(false)}>
                  <Button variant="secondary" size="lg" className="w-full">
                    Give / Support
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-30 lg:hidden p-4 bg-white/95 backdrop-blur border-t border-gray-100">
        <Link href="/find-a-feast">
          <Button variant="primary" size="lg" className="w-full">
            Find a Feast Near You
          </Button>
        </Link>
      </div>
    </>
  );
}
