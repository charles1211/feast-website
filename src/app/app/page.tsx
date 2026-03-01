"use client";

import { motion } from "framer-motion";
import {
  Smartphone, Star, Bell, BookOpen, Radio, MapPin,
  Heart, MessageCircle, Download
} from "lucide-react";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

const features = [
  { icon: Radio, title: "Live Feast", desc: "Watch any Feast live, anywhere in the world." },
  { icon: Bell, title: "Daily Devotionals", desc: "Start your day with Bo Sanchez's inspirational messages." },
  { icon: BookOpen, title: "Talk Library", desc: "Browse 1000+ talks across all categories." },
  { icon: MapPin, title: "Feast Finder", desc: "Find the nearest Feast location instantly." },
  { icon: Heart, title: "Prayer Wall", desc: "Submit and pray for requests from the community." },
  { icon: MessageCircle, title: "Community", desc: "Connect with Feast members from around the world." },
];

const screenshots = [
  "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=300&q=80",
  "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=300&q=80",
  "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=300&q=80",
];

export default function AppPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-feast-charcoal via-[#16213E] to-[#0F3460] pt-32 pb-24 overflow-hidden">
        <div className="absolute top-20 right-20 w-96 h-96 rounded-full bg-feast-gold/10 blur-3xl" />
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }}>
              <span className="inline-block text-feast-gold text-sm font-bold uppercase tracking-widest mb-4">
                Get the App
              </span>
              <h1 className="font-heading text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                Feast in Your{" "}
                <span className="bg-gradient-to-r from-feast-gold to-feast-orange bg-clip-text text-transparent">
                  Pocket
                </span>
              </h1>
              <p className="text-white/70 text-lg leading-relaxed mb-6">
                Daily devotionals, live talks, prayer requests, and your nearest Feast location —
                all in one beautiful, easy-to-use app.
              </p>

              <div className="flex items-center gap-2 mb-8">
                {[1,2,3,4,5].map(s => <Star key={s} className="w-5 h-5 text-feast-gold fill-feast-gold" />)}
                <span className="text-white font-bold">4.9</span>
                <span className="text-white/50 text-sm">· 50,000+ reviews</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="primary" size="xl" className="gap-2">
                  <Download className="w-5 h-5" />
                  App Store
                </Button>
                <Button variant="outline" size="xl" className="gap-2">
                  <Download className="w-5 h-5" />
                  Google Play
                </Button>
              </div>
            </motion.div>

            {/* Phone mockups */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex justify-center items-end gap-4"
            >
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="relative"
                  style={{ marginBottom: i === 1 ? 0 : 40 }}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.8 }}
                >
                  <div className={`rounded-[2.5rem] border-4 border-white/20 overflow-hidden shadow-2xl ${i === 1 ? "w-52 h-[440px]" : "w-44 h-[360px]"}`}>
                    <img
                      src={screenshots[i]}
                      alt={`App screenshot ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-feast-charcoal/30" />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Features */}
      <Section className="bg-white">
        <div className="text-center mb-12">
          <span className="inline-block text-feast-orange text-sm font-bold uppercase tracking-widest mb-3">
            Everything You Need
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-feast-charcoal">
            Built for Your Faith Journey
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-feast-cream rounded-3xl p-6 hover:shadow-card transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-feast-gold to-feast-orange flex items-center justify-center mb-4">
                <f.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-heading font-bold text-feast-charcoal text-lg mb-2">{f.title}</h3>
              <p className="text-feast-muted text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="primary" size="xl" className="gap-2">
              <Smartphone className="w-5 h-5" />
              Download for iOS
            </Button>
            <Button variant="secondary" size="xl" className="gap-2">
              <Smartphone className="w-5 h-5" />
              Download for Android
            </Button>
          </div>
          <p className="mt-4 text-feast-muted text-sm">Free download · Available worldwide</p>
        </div>
      </Section>
    </>
  );
}
