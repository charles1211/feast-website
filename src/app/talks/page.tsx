"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Play, Clock, Eye, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/ui/section";
import { featuredTalks } from "@/data";
import type { Talk } from "@/types";

const categories = [
  { value: "all", label: "All Talks" },
  { value: "big-talks", label: "Big Talks" },
  { value: "series", label: "Series" },
  { value: "devotionals", label: "Devotionals" },
  { value: "youth", label: "Youth" },
];

const categoryBadgeMap: Record<string, "gold" | "default" | "sky" | "outline" | "muted"> = {
  "big-talks": "gold",
  series: "default",
  devotionals: "sky",
  youth: "outline",
};

function TalkCard({ talk }: { talk: Talk }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -6 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 cursor-pointer group"
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden">
        <img
          src={talk.thumbnail}
          alt={talk.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-feast-charcoal/30 group-hover:bg-feast-charcoal/10 transition-colors duration-300" />

        {/* Play */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          animate={{ scale: hovered ? 1 : 0.8, opacity: hovered ? 1 : 0.6 }}
        >
          <div className="w-16 h-16 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-lg">
            <Play className="w-6 h-6 text-feast-orange fill-feast-orange ml-0.5" />
          </div>
        </motion.div>

        {/* Badge */}
        <div className="absolute top-3 left-3">
          <Badge variant={categoryBadgeMap[talk.category] || "default"}>
            {talk.category.replace("-", " ")}
          </Badge>
        </div>

        {/* Duration */}
        <div className="absolute bottom-3 right-3 px-2 py-1 rounded-lg bg-black/70 text-white text-xs font-mono">
          {talk.duration}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {talk.series && (
          <p className="text-feast-orange text-xs font-bold uppercase tracking-wide mb-1">{talk.series}</p>
        )}
        <h3 className="font-heading font-bold text-feast-charcoal leading-tight mb-2 line-clamp-2">
          {talk.title}
        </h3>
        <p className="text-feast-muted text-sm mb-3">{talk.speaker}</p>
        {talk.description && (
          <p className="text-feast-muted text-xs leading-relaxed line-clamp-2 mb-3">{talk.description}</p>
        )}
        <div className="flex items-center gap-4 text-xs text-feast-muted border-t border-gray-100 pt-3">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> {talk.duration}
          </span>
          {talk.views && (
            <span className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" /> {talk.views} views
            </span>
          )}
          <span className="ml-auto">{new Date(talk.date).toLocaleDateString("en-PH", { month: "short", day: "numeric", year: "numeric" })}</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function TalksPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return featuredTalks.filter((t) => {
      const matchCat = activeCategory === "all" || t.category === activeCategory;
      const matchSearch =
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.speaker.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [activeCategory, search]);

  return (
    <>
      {/* Header */}
      <div className="relative bg-hero-gradient pt-32 pb-20 overflow-hidden">
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-feast-orange/10 to-transparent" />
        <div className="relative container mx-auto px-4 md:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block text-feast-gold text-sm font-bold uppercase tracking-widest mb-3">
              Messages of Hope
            </span>
            <h1 className="font-heading text-5xl md:text-7xl font-bold text-white mb-4">
              Talks &{" "}
              <span className="bg-gradient-to-r from-feast-gold to-feast-orange bg-clip-text text-transparent">
                Series
              </span>
            </h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Life-changing messages from Bo Sanchez and our Feast builders. Watch, share, and grow.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Filters bar */}
      <div className="bg-white border-b border-gray-100 sticky top-16 z-20">
        <div className="container mx-auto px-4 md:px-6 py-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            {/* Category tabs */}
            <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0 w-full sm:w-auto scrollbar-hide">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setActiveCategory(cat.value)}
                  className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                    activeCategory === cat.value
                      ? "bg-feast-gold text-white shadow-gold"
                      : "bg-gray-100 text-feast-muted hover:bg-feast-warm hover:text-feast-orange"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative ml-auto w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-feast-muted" />
              <input
                type="text"
                placeholder="Search talks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:border-feast-gold focus:ring-2 focus:ring-feast-gold/20 outline-none text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Featured banner */}
      <div className="bg-feast-warm py-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-gradient-to-r from-feast-charcoal to-[#16213E] rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <Badge variant="gold" className="mb-4">Featured Series</Badge>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-white mb-3">
                Hope Renewed · Season 3
              </h2>
              <p className="text-white/70 leading-relaxed mb-6 max-w-lg">
                Bo Sanchez takes us on a journey of rediscovering God's faithfulness through life's
                hardest seasons. 8-part series.
              </p>
              <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-feast-gold text-white font-semibold hover:bg-feast-orange transition-colors">
                <Play className="w-4 h-4 fill-white" /> Watch Now
              </button>
            </div>
            <div className="relative w-full md:w-64 aspect-video rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&q=80"
                alt="Hope Renewed Series"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center">
                  <Play className="w-5 h-5 text-feast-orange fill-feast-orange ml-0.5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Talks grid */}
      <Section className="bg-white">
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-feast-muted">
            <Play className="w-12 h-12 mx-auto mb-4 opacity-20" />
            <p className="text-lg">No talks found. Try a different filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((talk) => (
              <TalkCard key={talk.id} talk={talk} />
            ))}
          </div>
        )}
      </Section>
    </>
  );
}
