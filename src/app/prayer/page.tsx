"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Heart, Send, Eye, EyeOff, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";

const categories = [
  "Healing & Health",
  "Family & Relationships",
  "Financial Blessing",
  "Career & Purpose",
  "Faith & Spiritual Growth",
  "Mental Health",
  "Lost Loved Ones",
  "Gratitude",
  "Other",
];

const recentPrayers = [
  { name: "Maria S.", prayer: "Please pray for my father's healing. He has been ill for months.", time: "2 min ago" },
  { name: "Anonymous", prayer: "Lord, restore my marriage. We are struggling but I believe in miracles.", time: "5 min ago" },
  { name: "Juan D.", prayer: "Pray for my children's faith. I want them to know God's love.", time: "8 min ago" },
  { name: "Anonymous", prayer: "Thank you Lord for answering my prayer last week. I got the job!", time: "12 min ago" },
  { name: "Anne R.", prayer: "I need strength. Life feels heavy. Please surround me with your peace.", time: "15 min ago" },
];

// Candle light component
function Candle({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
    <motion.div
      className="absolute"
      style={{ left: `${x}%`, top: `${y}%` }}
      animate={{ opacity: [0.2, 0.8, 0.2], y: [0, -8, 0] }}
      transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay }}
    >
      <div className="relative">
        <div className="w-1 h-6 bg-gradient-to-b from-yellow-200 to-feast-gold/30 rounded-full" />
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-2.5 h-3 rounded-full bg-feast-gold blur-sm" />
        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-1.5 h-2 rounded-full bg-white/80" />
      </div>
    </motion.div>
  );
}

export default function PrayerPage() {
  const [form, setForm] = useState({
    name: "",
    prayer: "",
    category: "",
    anonymous: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [counter] = useState(2847);

  const candles = Array.from({ length: 12 }, (_, i) => ({
    x: 5 + (i % 6) * 16,
    y: 20 + Math.floor(i / 6) * 50,
    delay: i * 0.3,
  }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Immersive hero */}
      <div className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0D0D1A] via-[#1A1A2E] to-[#16213E]">
        {/* Candles */}
        <div className="absolute inset-0 pointer-events-none">
          {candles.map((c, i) => (
            <Candle key={i} {...c} />
          ))}
        </div>

        {/* Radial glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-feast-gold/5 blur-3xl" />

        <div className="relative z-10 container mx-auto px-4 text-center pt-32 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex justify-center mb-6">
              <motion.div
                className="w-20 h-20 rounded-full bg-feast-gold/10 border border-feast-gold/20 flex items-center justify-center"
                animate={{ boxShadow: ["0 0 20px rgba(245,166,35,0.2)", "0 0 60px rgba(245,166,35,0.4)", "0 0 20px rgba(245,166,35,0.2)"] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Flame className="w-10 h-10 text-feast-gold" />
              </motion.div>
            </div>
            <h1 className="font-heading text-5xl md:text-7xl font-bold text-white mb-4">
              The{" "}
              <span className="bg-gradient-to-r from-feast-gold to-feast-orange bg-clip-text text-transparent">
                Prayer Wall
              </span>
            </h1>
            <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-8">
              You are not alone. Thousands of Feast members are praying for you right now.
              Share your heart. Receive God's love.
            </p>

            {/* Counter */}
            <motion.div
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/10 backdrop-blur border border-white/20"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Heart className="w-5 h-5 text-rose-400 fill-rose-400" />
              <span className="text-white font-medium">
                <span className="font-bold text-feast-gold">{counter.toLocaleString()}</span>{" "}
                prayers submitted today
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="bg-feast-cream">
        <div className="container mx-auto px-4 md:px-6 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Prayer form */}
            <div>
              <h2 className="font-heading text-3xl font-bold text-feast-charcoal mb-2">
                Submit Your Prayer
              </h2>
              <p className="text-feast-muted mb-8">
                Share what is on your heart. Our community will lift you up in prayer.
              </p>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white rounded-3xl p-12 shadow-card text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", delay: 0.2 }}
                      className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6"
                    >
                      <CheckCircle className="w-10 h-10 text-green-500" />
                    </motion.div>
                    <h3 className="font-heading text-2xl font-bold text-feast-charcoal mb-3">
                      Prayer Received ✨
                    </h3>
                    <p className="text-feast-muted leading-relaxed mb-8">
                      Your prayer has been added to the wall. The Feast community is lifting you up right now.
                      God hears every word.
                    </p>
                    <Button variant="primary" onClick={() => setSubmitted(false)}>
                      Submit Another Prayer
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    className="bg-white rounded-3xl p-8 shadow-card space-y-5"
                  >
                    {/* Name */}
                    <div>
                      <label className="block text-sm font-semibold text-feast-charcoal mb-2">
                        Your Name {form.anonymous && <span className="text-feast-muted font-normal">(hidden)</span>}
                      </label>
                      <input
                        type="text"
                        placeholder="Enter your name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        disabled={form.anonymous}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-feast-gold focus:ring-2 focus:ring-feast-gold/20 outline-none text-sm disabled:opacity-50 disabled:bg-gray-50"
                      />
                    </div>

                    {/* Anonymous toggle */}
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, anonymous: !form.anonymous })}
                        className="flex items-center gap-2 text-sm text-feast-muted hover:text-feast-orange transition-colors"
                      >
                        {form.anonymous ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                        {form.anonymous ? "Anonymous mode on" : "Keep anonymous"}
                      </button>
                    </div>

                    {/* Category */}
                    <div>
                      <label className="block text-sm font-semibold text-feast-charcoal mb-2">
                        Prayer Category
                      </label>
                      <select
                        value={form.category}
                        onChange={(e) => setForm({ ...form, category: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-feast-gold focus:ring-2 focus:ring-feast-gold/20 outline-none text-sm bg-white"
                      >
                        <option value="">Select a category</option>
                        {categories.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    {/* Prayer */}
                    <div>
                      <label className="block text-sm font-semibold text-feast-charcoal mb-2">
                        Your Prayer <span className="text-feast-orange">*</span>
                      </label>
                      <textarea
                        rows={5}
                        required
                        placeholder="Share what's on your heart..."
                        value={form.prayer}
                        onChange={(e) => setForm({ ...form, prayer: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-feast-gold focus:ring-2 focus:ring-feast-gold/20 outline-none text-sm resize-none leading-relaxed"
                      />
                    </div>

                    <Button type="submit" variant="primary" size="lg" className="w-full gap-2">
                      <Send className="w-4 h-4" />
                      Submit Prayer Request
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* Recent prayers */}
            <div>
              <h2 className="font-heading text-3xl font-bold text-feast-charcoal mb-2">
                Pray for Others
              </h2>
              <p className="text-feast-muted mb-8">
                These are real prayer requests from the Feast community. Join us in lifting them up.
              </p>

              <div className="flex flex-col gap-4">
                {recentPrayers.map((p, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white rounded-3xl p-5 shadow-card"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-feast-gold to-feast-orange flex items-center justify-center text-white text-sm font-bold shrink-0">
                        {p.name === "Anonymous" ? "?" : p.name[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold text-feast-charcoal text-sm">{p.name}</span>
                          <span className="text-feast-muted text-xs">{p.time}</span>
                        </div>
                        <p className="text-feast-muted text-sm leading-relaxed">{p.prayer}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex justify-end">
                      <button className="flex items-center gap-1.5 text-xs text-feast-muted hover:text-rose-500 transition-colors group">
                        <Heart className="w-4 h-4 group-hover:fill-rose-500 transition-all" />
                        I prayed for this
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
