"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, X, MapPin } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { testimonies } from "@/data";
import type { Testimony } from "@/types";

function TestimonyCard({
  testimony,
  onOpen,
}: {
  testimony: Testimony;
  onOpen: (t: Testimony) => void;
}) {
  return (
    <motion.div
      layout
      whileHover={{ y: -4, boxShadow: "0 12px 40px rgba(0,0,0,0.12)" }}
      onClick={() => onOpen(testimony)}
      className="bg-white rounded-3xl p-6 shadow-card cursor-pointer break-inside-avoid mb-5 group"
    >
      <Quote className="w-8 h-8 text-feast-gold/30 mb-3" />
      <p className="text-feast-charcoal text-base leading-relaxed mb-4 line-clamp-4 group-hover:line-clamp-none transition-all">
        {testimony.content}
      </p>
      <div className="flex items-center gap-3 mt-auto">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-feast-gold to-feast-orange flex items-center justify-center text-white text-sm font-bold">
          {testimony.name[0]}
        </div>
        <div>
          <p className="font-semibold text-feast-charcoal text-sm">{testimony.name}</p>
          <p className="text-feast-muted text-xs flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {testimony.location}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function CommunityStories() {
  const [selected, setSelected] = useState<Testimony | null>(null);

  return (
    <Section className="bg-feast-warm">
      <SectionHeading
        eyebrow="Testimonies"
        title="Lives Changed. Stories Told."
        description="Real people. Real transformation. This is what The Feast does."
        centered
      />

      {/* Masonry grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
        {testimonies.map((t) => (
          <TestimonyCard key={t.id} testimony={t} onOpen={setSelected} />
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-feast-charcoal/60 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-4xl p-8 max-w-lg w-full shadow-2xl"
            >
              <div className="flex justify-between items-start mb-6">
                <Quote className="w-10 h-10 text-feast-gold" />
                <button
                  onClick={() => setSelected(null)}
                  className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4 text-feast-muted" />
                </button>
              </div>
              <p className="text-feast-charcoal text-lg leading-relaxed mb-6 font-serif italic">
                "{selected.content}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-feast-gold to-feast-orange flex items-center justify-center text-white text-xl font-bold">
                  {selected.name[0]}
                </div>
                <div>
                  <p className="font-heading font-bold text-feast-charcoal text-lg">{selected.name}</p>
                  <p className="text-feast-muted text-sm flex items-center gap-1 mt-1">
                    <MapPin className="w-3.5 h-3.5" /> {selected.location}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
