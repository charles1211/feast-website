"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Clock, ArrowRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { feastLocations } from "@/data";

function LocationCard({ location }: { location: (typeof feastLocations)[0] }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-white rounded-3xl p-5 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col gap-3"
    >
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-heading font-bold text-feast-charcoal">{location.name}</h3>
          <p className="text-feast-muted text-sm flex items-center gap-1 mt-0.5">
            <MapPin className="w-3.5 h-3.5" /> {location.city}, {location.country}
          </p>
        </div>
        <div className="w-9 h-9 rounded-full bg-feast-warm flex items-center justify-center">
          <MapPin className="w-4 h-4 text-feast-orange" />
        </div>
      </div>
      <div className="text-xs text-feast-muted flex items-center gap-1">
        <Clock className="w-3.5 h-3.5" /> {location.schedule} · {location.time}
      </div>
      <div className="text-xs text-feast-charcoal font-medium truncate">{location.venue}</div>
      <p className="text-xs text-feast-muted">Builder: {location.builder}</p>
    </motion.div>
  );
}

export function FeastLocatorPreview() {
  const preview = feastLocations.slice(0, 6);

  return (
    <Section className="bg-feast-charcoal overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 right-0 bottom-0"
          style={{
            backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <SectionHeading
            eyebrow="Find Your Community"
            title="300+ Feast Locations Worldwide"
            description="From Alabang to Auckland, there is a Feast near you. Find your tribe."
            light
          />
          <div className="mb-8 md:mb-16">
            <Link href="/find-a-feast">
              <Button variant="primary" size="lg" className="gap-2">
                View Full Map <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {preview.map((loc, i) => (
            <motion.div
              key={loc.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <LocationCard location={loc} />
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/find-a-feast">
            <Button variant="outline" size="lg">
              See All Feast Locations
            </Button>
          </Link>
        </div>
      </div>
    </Section>
  );
}
