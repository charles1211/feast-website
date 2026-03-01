"use client";

import { motion } from "framer-motion";
import { Zap, Music, BookOpen, Users, ArrowRight, Star } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const youthPrograms = [
  {
    icon: Music,
    title: "Youth Worship Nights",
    desc: "Electric praise & worship sessions designed for the next generation.",
    color: "from-purple-500 to-indigo-600",
  },
  {
    icon: BookOpen,
    title: "Young Leaders Formation",
    desc: "Equipping youth to lead in church, community, and workplace.",
    color: "from-feast-gold to-feast-orange",
  },
  {
    icon: Users,
    title: "Community of Youth",
    desc: "Small groups where young Filipinos belong, grow, and serve.",
    color: "from-sky-400 to-blue-600",
  },
  {
    icon: Zap,
    title: "Youth Talks",
    desc: "Raw, honest, energising talks on faith, love, purpose, and identity.",
    color: "from-emerald-400 to-teal-600",
  },
];

export default function YouthPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-purple-900 via-indigo-900 to-feast-charcoal pt-32 pb-24 overflow-hidden">
        {/* Animated gradient orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-purple-500/20 blur-3xl animate-float" />
        <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-feast-gold/10 blur-3xl animate-float" style={{ animationDelay: "2s" }} />

        <div className="relative container mx-auto px-4 md:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-feast-gold/20 border border-feast-gold/30 text-feast-gold text-sm font-semibold mb-6">
              <Zap className="w-4 h-4" /> Feast Youth
            </div>
            <h1 className="font-heading text-5xl md:text-7xl font-bold text-white mb-4">
              Young &{" "}
              <span className="bg-gradient-to-r from-feast-gold to-purple-400 bg-clip-text text-transparent">
                On Fire
              </span>
            </h1>
            <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-8">
              You are not too young to change the world. Feast Youth is where the next generation
              discovers purpose, builds real friendships, and encounters God.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/find-a-feast">
                <Button variant="primary" size="xl">Find Feast Youth Near You</Button>
              </Link>
              <Link href="/talks?category=youth">
                <Button variant="outline" size="xl">Watch Youth Talks</Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Programs */}
      <Section className="bg-white">
        <SectionHeading
          eyebrow="What We Offer"
          title="Grow. Lead. Belong."
          description="Feast Youth is more than a programme — it is a movement of young people living for something greater."
          centered
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {youthPrograms.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-feast-cream rounded-3xl p-6 hover:shadow-card transition-all text-center"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${p.color} flex items-center justify-center mx-auto mb-4`}>
                <p.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-heading font-bold text-feast-charcoal text-lg mb-2">{p.title}</h3>
              <p className="text-feast-muted text-sm leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Conference CTA */}
      <Section className="bg-gradient-to-br from-purple-900 via-indigo-900 to-feast-charcoal">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="flex items-center gap-1">
              {[1,2,3,4,5].map(s => <Star key={s} className="w-6 h-6 text-feast-gold fill-feast-gold" />)}
            </div>
          </div>
          <h2 className="font-heading text-4xl md:text-6xl font-bold text-white mb-4">
            Youth Conference{" "}
            <span className="bg-gradient-to-r from-feast-gold to-purple-400 bg-clip-text text-transparent">
              2025
            </span>
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto mb-10">
            Three days. Hundreds of young Filipinos. Worship, talks, and encounters that will
            define your generation. Are you ready?
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="primary" size="xl">Register Now</Button>
            <Button variant="outline" size="xl">Learn More</Button>
          </div>
        </div>
      </Section>
    </>
  );
}
