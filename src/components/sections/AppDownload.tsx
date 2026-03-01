"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Smartphone, Star, Bell, BookOpen, Radio } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

const features = [
  { icon: Radio, label: "Live Feast streams" },
  { icon: Bell, label: "Daily devotionals" },
  { icon: BookOpen, label: "Talk library" },
  { icon: Smartphone, label: "Prayer wall" },
];

export function AppDownload() {
  return (
    <Section className="bg-gradient-to-br from-feast-gold to-feast-orange overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block text-white/80 text-sm font-bold uppercase tracking-widest mb-4">
            Get the App
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
            Feast. Everywhere. <br />Every Day.
          </h2>
          <p className="text-white/90 text-lg leading-relaxed mb-8">
            Carry The Feast in your pocket. Daily devotionals, live talks, prayer requests, and your
            nearest Feast location — all in one beautiful app.
          </p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            {features.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <span className="text-white text-sm font-medium">{label}</span>
              </div>
            ))}
          </div>

          {/* Ratings */}
          <div className="flex items-center gap-2 mb-8">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-5 h-5 text-white fill-white" />
              ))}
            </div>
            <span className="text-white font-bold">4.9</span>
            <span className="text-white/70 text-sm">· 50K+ reviews</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/app">
              <Button variant="dark" size="lg" className="gap-2">
                App Store
              </Button>
            </Link>
            <Link href="/app">
              <Button variant="dark" size="lg" className="gap-2">
                Google Play
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Phone mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <div className="relative">
            <div className="w-64 h-[540px] rounded-[3rem] bg-white/20 backdrop-blur border-4 border-white/30 shadow-2xl overflow-hidden flex flex-col">
              {/* Status bar */}
              <div className="h-8 bg-feast-charcoal/80 flex items-center justify-center">
                <div className="w-20 h-4 rounded-full bg-feast-charcoal" />
              </div>
              {/* App content mockup */}
              <div className="flex-1 bg-white/10 p-4 flex flex-col gap-3">
                <div className="h-8 rounded-full bg-white/30 w-3/4" />
                <div className="h-32 rounded-2xl bg-white/20" />
                <div className="h-4 rounded-full bg-white/30 w-full" />
                <div className="h-4 rounded-full bg-white/20 w-2/3" />
                <div className="grid grid-cols-2 gap-3 mt-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-20 rounded-2xl bg-white/20" />
                  ))}
                </div>
              </div>
            </div>
            {/* Glow */}
            <div className="absolute inset-0 rounded-[3rem] bg-white/10 blur-2xl -z-10 scale-110" />
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
