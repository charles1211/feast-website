"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";

// Floating candle/light animation
function CandleLight({ style }: { style: React.CSSProperties }) {
  return (
    <motion.div
      className="absolute w-2 h-2 rounded-full bg-feast-gold"
      style={style}
      animate={{
        opacity: [0.3, 0.9, 0.3],
        scale: [0.8, 1.3, 0.8],
        y: [0, -20, 0],
      }}
      transition={{
        duration: 3 + Math.random() * 2,
        repeat: Infinity,
        delay: Math.random() * 2,
      }}
    />
  );
}

export function PrayerCTA() {
  const [count] = useState(2847);

  const lights = Array.from({ length: 20 }, (_, i) => ({
    left: `${5 + Math.random() * 90}%`,
    top: `${10 + Math.random() * 80}%`,
    opacity: 0.2 + Math.random() * 0.6,
  }));

  return (
    <section className="relative overflow-hidden py-24">
      {/* Deep immersive background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0D0D1A] via-[#16213E] to-[#0F3460]" />

      {/* Floating lights */}
      <div className="absolute inset-0 pointer-events-none">
        {lights.map((style, i) => (
          <CandleLight key={i} style={style as React.CSSProperties} />
        ))}
      </div>

      {/* Gold glow orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-feast-gold/5 blur-3xl" />
      <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-feast-orange/5 blur-2xl" />

      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-feast-gold/20 border border-feast-gold/30 flex items-center justify-center">
              <Flame className="w-8 h-8 text-feast-gold" />
            </div>
          </div>

          <span className="inline-block text-feast-gold text-sm font-bold uppercase tracking-widest mb-4">
            Prayer
          </span>
          <h2 className="font-heading text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
            You Are Not
            <br />
            <span className="bg-gradient-to-r from-feast-gold to-feast-orange bg-clip-text text-transparent">
              Alone
            </span>
          </h2>
          <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            Whatever you are carrying today, bring it to God. Our community prays with you.
            Submit your prayer request and thousands of Feast members will lift you up.
          </p>

          {/* Prayer counter */}
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/10 backdrop-blur border border-white/20 mb-10">
            <Heart className="w-5 h-5 text-rose-400 fill-rose-400" />
            <span className="text-white font-medium">
              <span className="font-bold text-feast-gold">{count.toLocaleString()}</span> prayers submitted today
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/prayer">
              <Button variant="primary" size="xl" className="gap-2">
                Submit a Prayer Request
              </Button>
            </Link>
            <Link href="/prayer">
              <Button variant="outline" size="xl">
                Pray for Others
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
