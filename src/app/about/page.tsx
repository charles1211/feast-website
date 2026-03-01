"use client";

import { motion } from "framer-motion";
import { Sun, Book, Heart, Globe, Users, ArrowRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const timeline = [
  { year: "2004", event: "Bo Sanchez holds the first Feast at Valle Verde with 50 people." },
  { year: "2007", event: "The Feast grows to 5 locations across Metro Manila." },
  { year: "2010", event: "First international Feast launches in Singapore and Dubai." },
  { year: "2014", event: "100 Feast locations worldwide. One million lives touched." },
  { year: "2019", event: "The Feast goes digital with full live streaming." },
  { year: "2024", event: "300+ Feast locations in 50+ countries. Still growing." },
];

const values = [
  {
    icon: Heart,
    title: "Love",
    desc: "We love God above all and our neighbour as ourselves.",
    color: "from-rose-400 to-pink-600",
  },
  {
    icon: Book,
    title: "Word",
    desc: "We root everything we teach in Sacred Scripture and Tradition.",
    color: "from-feast-gold to-feast-orange",
  },
  {
    icon: Users,
    title: "Community",
    desc: "We grow together. We carry each other. We celebrate together.",
    color: "from-sky-400 to-blue-600",
  },
  {
    icon: Globe,
    title: "Mission",
    desc: "We exist to bring the Gospel to every Filipino on earth.",
    color: "from-emerald-400 to-teal-600",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-feast-charcoal via-[#16213E] to-[#0F3460] pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1920&q=80')" }}
          />
        </div>
        <div className="relative container mx-auto px-4 md:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-feast-gold/20 border border-feast-gold/30 flex items-center justify-center">
                <Sun className="w-10 h-10 text-feast-gold" />
              </div>
            </div>
            <h1 className="font-heading text-5xl md:text-7xl font-bold text-white mb-4">
              About{" "}
              <span className="bg-gradient-to-r from-feast-gold to-feast-orange bg-clip-text text-transparent">
                The Feast
              </span>
            </h1>
            <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto">
              A community of faith, love, and purpose — born in a small prayer gathering
              and now lighting up the world.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Mission */}
      <Section className="bg-feast-cream">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block text-feast-orange text-sm font-bold uppercase tracking-widest mb-3">
              Our Mission
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-feast-charcoal mb-6 leading-tight">
              Bringing Light to Every Filipino
            </h2>
            <p className="text-feast-muted text-lg leading-relaxed mb-6">
              The Feast is a weekly prayer gathering of the Light of Jesus Family — a Catholic charismatic
              community founded by bestselling author and lay preacher Bo Sanchez. We believe every Filipino
              deserves to experience God's love, healing, and purpose.
            </p>
            <p className="text-feast-muted text-lg leading-relaxed mb-8">
              Every Sunday, we gather in venues big and small — from hotel ballrooms to community halls —
              to worship, hear the Word, and build one another up. The Feast is not just a service. It is a family.
            </p>
            <Link href="/find-a-feast">
              <Button variant="primary" size="lg" className="gap-2">
                Find a Feast Near You <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80"
                alt="The Feast community"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Float card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-card">
              <p className="font-heading text-3xl font-bold text-feast-orange">20+</p>
              <p className="text-feast-muted text-sm">Years of transforming lives</p>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Core Values */}
      <Section className="bg-white">
        <SectionHeading
          eyebrow="What We Stand For"
          title="Our Core Values"
          centered
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-feast-cream rounded-3xl p-6 text-center hover:shadow-card transition-all"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${v.color} flex items-center justify-center mx-auto mb-4`}>
                <v.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-heading font-bold text-feast-charcoal text-xl mb-2">{v.title}</h3>
              <p className="text-feast-muted text-sm leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Timeline */}
      <Section className="bg-feast-charcoal">
        <SectionHeading
          eyebrow="Our Journey"
          title="20 Years of Light"
          description="From 50 people in a hotel ballroom to 300+ locations worldwide — God's faithfulness is our story."
          centered
          light
        />
        <div className="max-w-3xl mx-auto">
          {timeline.map((item, i) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-6 mb-8"
            >
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-feast-gold/20 border-2 border-feast-gold flex items-center justify-center shrink-0">
                  <span className="text-feast-gold text-xs font-bold">{item.year.slice(2)}</span>
                </div>
                {i < timeline.length - 1 && (
                  <div className="w-0.5 flex-1 bg-feast-gold/20 mt-2" />
                )}
              </div>
              <div className="pb-8">
                <span className="text-feast-gold font-bold text-sm">{item.year}</span>
                <p className="text-white/80 mt-1 leading-relaxed">{item.event}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Bo Sanchez */}
      <Section id="bo-sanchez" className="bg-feast-cream">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden aspect-square max-w-md mx-auto shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"
                alt="Bo Sanchez"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block text-feast-orange text-sm font-bold uppercase tracking-widest mb-3">
              Our Founder
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-feast-charcoal mb-6">
              Bo Sanchez
            </h2>
            <p className="text-feast-muted text-lg leading-relaxed mb-4">
              Bo Sanchez is a bestselling author, Catholic preacher, entrepreneur, and founder of The Feast.
              He has written 50+ books, preached in 60+ countries, and inspired millions with his practical,
              joyful, and accessible approach to faith.
            </p>
            <p className="text-feast-muted text-lg leading-relaxed mb-8">
              He started The Feast as a small weekly prayer gathering in 2004 with a simple conviction:
              God loves ordinary people, and ordinary people can change the world.
            </p>
            <a href="https://bosanchez.ph" target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" size="lg">
                Visit Bo Sanchez Website
              </Button>
            </a>
          </motion.div>
        </div>
      </Section>
    </>
  );
}
