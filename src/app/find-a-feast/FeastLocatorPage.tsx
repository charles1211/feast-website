"use client";

import { useState, useEffect, useMemo } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Search, MapPin, Clock, User, ChevronRight, Filter } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { feastLocations } from "@/data";
import type { FeastLocation } from "@/types";

// Dynamic import for Leaflet (no SSR)
const MapView = dynamic(() => import("./MapView"), { ssr: false, loading: () => (
  <div className="w-full h-full bg-gray-100 rounded-3xl flex items-center justify-center">
    <div className="text-feast-muted">Loading map...</div>
  </div>
)});

const countries = ["All", ...Array.from(new Set(feastLocations.map((l) => l.country))).sort()];

function LocationCard({
  location,
  selected,
  onSelect,
}: {
  location: FeastLocation;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <motion.button
      layout
      whileHover={{ x: 4 }}
      onClick={onSelect}
      className={`w-full text-left rounded-2xl p-4 transition-all duration-200 border ${
        selected
          ? "border-feast-gold bg-feast-warm shadow-gold"
          : "border-transparent bg-white hover:border-feast-gold/30 hover:bg-feast-warm/50"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-heading font-bold text-feast-charcoal text-sm leading-tight mb-1">
            {location.name}
          </h3>
          <p className="text-feast-muted text-xs flex items-center gap-1 mb-2">
            <MapPin className="w-3 h-3 shrink-0" />
            {location.city}, {location.country}
          </p>
          <p className="text-feast-charcoal text-xs truncate">{location.venue}</p>
          <div className="flex items-center gap-3 mt-2 text-xs text-feast-muted">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" /> {location.time}
            </span>
            <span className="flex items-center gap-1">
              <User className="w-3 h-3" /> {location.builder}
            </span>
          </div>
        </div>
        <ChevronRight className={`w-4 h-4 mt-1 shrink-0 transition-colors ${selected ? "text-feast-orange" : "text-feast-muted"}`} />
      </div>
    </motion.button>
  );
}

export function FeastLocatorPage() {
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState("All");
  const [selected, setSelected] = useState<FeastLocation | null>(null);
  const [view, setView] = useState<"map" | "list">("map");

  const filtered = useMemo(() => {
    return feastLocations.filter((l) => {
      const matchSearch =
        l.name.toLowerCase().includes(search.toLowerCase()) ||
        l.city.toLowerCase().includes(search.toLowerCase()) ||
        l.builder.toLowerCase().includes(search.toLowerCase());
      const matchCountry = country === "All" || l.country === country;
      return matchSearch && matchCountry;
    });
  }, [search, country]);

  return (
    <>
      {/* Page Header */}
      <div className="relative bg-hero-gradient pt-32 pb-16">
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-feast-gold text-sm font-bold uppercase tracking-widest mb-3">
              Find Your Community
            </span>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-white leading-tight mb-4">
              Find a Feast
              <br />
              <span className="bg-gradient-to-r from-feast-gold to-feast-orange bg-clip-text text-transparent">
                Near You
              </span>
            </h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              300+ Feast locations in the Philippines and across 50+ countries worldwide.
              Your community is waiting.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-gray-100 sticky top-16 z-30">
        <div className="container mx-auto px-4 md:px-6 py-4">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-feast-muted" />
              <input
                type="text"
                placeholder="Search by city, name, or builder..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:border-feast-gold focus:ring-2 focus:ring-feast-gold/20 outline-none text-sm transition-all"
              />
            </div>

            {/* Country filter */}
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="px-4 py-3 rounded-xl border border-gray-200 focus:border-feast-gold focus:ring-2 focus:ring-feast-gold/20 outline-none text-sm bg-white text-feast-charcoal"
            >
              {countries.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            {/* View toggle */}
            <div className="flex rounded-xl border border-gray-200 overflow-hidden">
              <button
                onClick={() => setView("map")}
                className={`px-4 py-3 text-sm font-medium transition-colors ${
                  view === "map"
                    ? "bg-feast-gold text-white"
                    : "bg-white text-feast-muted hover:bg-gray-50"
                }`}
              >
                Map
              </button>
              <button
                onClick={() => setView("list")}
                className={`px-4 py-3 text-sm font-medium transition-colors ${
                  view === "list"
                    ? "bg-feast-gold text-white"
                    : "bg-white text-feast-muted hover:bg-gray-50"
                }`}
              >
                List
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="container mx-auto px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-[600px]">
          {/* Location list */}
          <div className={`${view === "list" ? "col-span-1 lg:col-span-3" : "lg:col-span-1"} overflow-y-auto max-h-[700px] pr-1 flex flex-col gap-2`}>
            <p className="text-feast-muted text-sm mb-2 font-medium">
              {filtered.length} location{filtered.length !== 1 ? "s" : ""} found
            </p>
            {filtered.length === 0 ? (
              <div className="text-center py-16 text-feast-muted">
                <MapPin className="w-10 h-10 mx-auto mb-3 opacity-30" />
                <p>No locations found. Try a different search.</p>
              </div>
            ) : (
              filtered.map((loc) => (
                <LocationCard
                  key={loc.id}
                  location={loc}
                  selected={selected?.id === loc.id}
                  onSelect={() => setSelected(loc)}
                />
              ))
            )}
          </div>

          {/* Map */}
          {view === "map" && (
            <div className="lg:col-span-2 h-[700px] rounded-3xl overflow-hidden border border-gray-200 shadow-card">
              <MapView
                locations={filtered}
                selected={selected}
                onSelect={setSelected}
              />
            </div>
          )}
        </div>
      </div>
    </>
  );
}
