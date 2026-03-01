"use client";

import { motion } from "framer-motion";
import { Calendar, User, ArrowRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { newsItems } from "@/data";

function NewsCard({ item, featured = false }: { item: (typeof newsItems)[0]; featured?: boolean }) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      className={`bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all cursor-pointer group ${
        featured ? "grid grid-cols-1 md:grid-cols-2" : ""
      }`}
    >
      <div className={`relative overflow-hidden ${featured ? "aspect-auto min-h-64" : "aspect-video"}`}>
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          <Badge variant="gold">{item.category}</Badge>
        </div>
      </div>
      <div className={`p-6 ${featured ? "flex flex-col justify-center" : ""}`}>
        <h2 className={`font-heading font-bold text-feast-charcoal leading-tight mb-3 ${featured ? "text-2xl md:text-3xl" : "text-lg"}`}>
          {item.title}
        </h2>
        <p className="text-feast-muted text-sm leading-relaxed mb-4 line-clamp-2">{item.excerpt}</p>
        <div className="flex items-center gap-4 text-xs text-feast-muted">
          <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> {item.author}</span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {new Date(item.date).toLocaleDateString("en-PH", { month: "long", day: "numeric", year: "numeric" })}
          </span>
        </div>
        {featured && (
          <div className="mt-5">
            <span className="inline-flex items-center gap-2 text-feast-orange font-semibold text-sm hover:gap-3 transition-all">
              Read More <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        )}
      </div>
    </motion.article>
  );
}

export default function NewsPage() {
  const [featured, ...rest] = newsItems;

  return (
    <>
      {/* Header */}
      <div className="relative bg-hero-gradient pt-32 pb-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block text-feast-gold text-sm font-bold uppercase tracking-widest mb-3">
              News & Stories
            </span>
            <h1 className="font-heading text-5xl md:text-7xl font-bold text-white mb-4">
              Stories of{" "}
              <span className="bg-gradient-to-r from-feast-gold to-feast-orange bg-clip-text text-transparent">
                Grace
              </span>
            </h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Announcements, testimonies, and stories from The Feast community worldwide.
            </p>
          </motion.div>
        </div>
      </div>

      <Section className="bg-feast-cream">
        {/* Featured */}
        <div className="mb-12">
          <h2 className="font-heading text-2xl font-bold text-feast-charcoal mb-6">Featured Story</h2>
          <NewsCard item={featured} featured />
        </div>

        {/* Rest */}
        <SectionHeading eyebrow="Latest" title="More Stories" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...rest, ...newsItems].map((item, i) => (
            <motion.div
              key={`${item.id}-${i}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <NewsCard item={item} />
            </motion.div>
          ))}
        </div>
      </Section>
    </>
  );
}
