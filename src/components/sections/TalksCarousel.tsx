"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Play, Clock, Eye, ChevronLeft, ChevronRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { featuredTalks } from "@/data";

const categoryColors: Record<string, string> = {
  "big-talks": "gold",
  series: "default",
  devotionals: "sky",
  youth: "outline",
};

function VideoCard({ talk }: { talk: (typeof featuredTalks)[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="flex-shrink-0 w-72 md:w-80 bg-white rounded-3xl overflow-hidden shadow-card cursor-pointer group"
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={talk.thumbnail}
          alt={talk.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-feast-charcoal/30 group-hover:bg-feast-charcoal/10 transition-colors duration-300" />
        {/* Play button */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          animate={{ scale: hovered ? 1 : 0.85, opacity: hovered ? 1 : 0.7 }}
          transition={{ duration: 0.2 }}
        >
          <div className="w-14 h-14 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-lg">
            <Play className="w-5 h-5 text-feast-orange fill-feast-orange ml-0.5" />
          </div>
        </motion.div>
        {/* Duration */}
        <div className="absolute bottom-3 right-3 px-2 py-1 rounded-lg bg-black/70 text-white text-xs font-mono">
          {talk.duration}
        </div>
        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <Badge variant={(categoryColors[talk.category] || "default") as "gold" | "default" | "sky" | "outline" | "muted"}>
            {talk.category.replace("-", " ")}
          </Badge>
        </div>
      </div>
      <div className="p-5">
        {talk.series && (
          <p className="text-feast-orange text-xs font-semibold uppercase tracking-wide mb-1">
            {talk.series}
          </p>
        )}
        <h3 className="font-heading text-base font-bold text-feast-charcoal leading-tight mb-2 line-clamp-2">
          {talk.title}
        </h3>
        <p className="text-feast-muted text-sm mb-3">{talk.speaker}</p>
        <div className="flex items-center gap-4 text-xs text-feast-muted">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> {talk.duration}
          </span>
          {talk.views && (
            <span className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" /> {talk.views}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function TalksCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === "right" ? 320 : -320, behavior: "smooth" });
  };

  return (
    <Section className="bg-white overflow-hidden">
      <div className="flex items-end justify-between mb-10">
        <SectionHeading
          eyebrow="Messages of Hope"
          title="Latest Talks & Series"
          description="Life-changing messages from our Feast builders — watch, share, and grow."
        />
        <div className="hidden md:flex items-center gap-2 mb-8">
          <button
            onClick={() => scroll("left")}
            className="w-10 h-10 rounded-full border-2 border-gray-200 hover:border-feast-gold hover:text-feast-gold flex items-center justify-center transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="w-10 h-10 rounded-full border-2 border-gray-200 hover:border-feast-gold hover:text-feast-gold flex items-center justify-center transition-all"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Carousel */}
      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide -mx-4 px-4"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {featuredTalks.map((talk) => (
          <div key={talk.id} className="snap-start">
            <VideoCard talk={talk} />
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link href="/talks">
          <Button variant="secondary" size="lg">
            Browse All Talks
          </Button>
        </Link>
      </div>
    </Section>
  );
}
