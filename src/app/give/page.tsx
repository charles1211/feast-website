"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart, BookOpen, Users, Globe, HandHeart,
  CreditCard, Smartphone, Building, CheckCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";

const oneTimeAmounts = [500, 1000, 2500, 5000, 10000];
const monthlyAmounts = [300, 500, 1000, 2000, 5000];

const impacts = [
  { icon: BookOpen, amount: "₱500", result: "Funds 10 Bo Sanchez books for readers in need" },
  { icon: Users, amount: "₱1,000", result: "Supports one Feast gathering for a month" },
  { icon: Globe, amount: "₱2,500", result: "Sends a preacher to a remote Feast community" },
  { icon: HandHeart, amount: "₱5,000", result: "Sponsors a full Feast leader training" },
];

const methods = [
  { icon: CreditCard, label: "Credit / Debit Card" },
  { icon: Smartphone, label: "GCash / PayMaya" },
  { icon: Building, label: "Bank Transfer" },
];

export default function GivePage() {
  const [giveType, setGiveType] = useState<"one-time" | "monthly">("one-time");
  const [selectedAmount, setSelectedAmount] = useState<number | null>(1000);
  const [customAmount, setCustomAmount] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const amounts = giveType === "one-time" ? oneTimeAmounts : monthlyAmounts;
  const finalAmount = customAmount ? parseInt(customAmount) : selectedAmount;

  const handleGive = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-feast-charcoal via-[#16213E] to-[#0F3460] pt-32 pb-20 overflow-hidden">
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-feast-gold/10 to-transparent" />
        <div className="relative container mx-auto px-4 md:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-feast-gold/20 border border-feast-gold/30 flex items-center justify-center">
                <Heart className="w-10 h-10 text-feast-gold fill-feast-gold/30" />
              </div>
            </div>
            <h1 className="font-heading text-5xl md:text-7xl font-bold text-white mb-4">
              Give{" "}
              <span className="bg-gradient-to-r from-feast-gold to-feast-orange bg-clip-text text-transparent">
                Generously
              </span>
            </h1>
            <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto">
              Your generosity fuels the mission — spreading hope, love, and the Gospel to millions of Filipinos.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="bg-feast-cream py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Giving form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="font-heading text-3xl font-bold text-feast-charcoal mb-8">
                Choose Your Gift
              </h2>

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
                      Thank You! 🙏
                    </h3>
                    <p className="text-feast-muted leading-relaxed mb-2">
                      Your gift of{" "}
                      <span className="text-feast-orange font-bold">
                        ₱{finalAmount?.toLocaleString()}
                        {giveType === "monthly" && "/month"}
                      </span>{" "}
                      has been received.
                    </p>
                    <p className="text-feast-muted leading-relaxed mb-8">
                      You are now part of the mission. God will multiply your generosity.
                    </p>
                    <Button variant="secondary" onClick={() => setSubmitted(false)}>
                      Give Again
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleGive}
                    className="bg-white rounded-3xl p-8 shadow-card space-y-6"
                  >
                    {/* Give type toggle */}
                    <div className="flex rounded-2xl border border-gray-200 overflow-hidden">
                      {(["one-time", "monthly"] as const).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => { setGiveType(type); setSelectedAmount(type === "one-time" ? 1000 : 500); }}
                          className={`flex-1 py-3 text-sm font-semibold transition-colors ${
                            giveType === type
                              ? "bg-feast-gold text-white"
                              : "bg-white text-feast-muted hover:bg-gray-50"
                          }`}
                        >
                          {type === "one-time" ? "One-Time" : "Monthly"}
                        </button>
                      ))}
                    </div>

                    {/* Amount chips */}
                    <div>
                      <p className="text-sm font-semibold text-feast-charcoal mb-3">Select Amount</p>
                      <div className="grid grid-cols-3 gap-3">
                        {amounts.map((amount) => (
                          <button
                            key={amount}
                            type="button"
                            onClick={() => { setSelectedAmount(amount); setCustomAmount(""); }}
                            className={`py-3 rounded-xl text-sm font-bold transition-all duration-200 ${
                              selectedAmount === amount && !customAmount
                                ? "bg-feast-gold text-white shadow-gold"
                                : "border-2 border-gray-200 text-feast-charcoal hover:border-feast-gold hover:text-feast-orange"
                            }`}
                          >
                            ₱{amount.toLocaleString()}
                          </button>
                        ))}
                        <div className="col-span-3">
                          <input
                            type="number"
                            placeholder="Custom amount (₱)"
                            value={customAmount}
                            onChange={(e) => { setCustomAmount(e.target.value); setSelectedAmount(null); }}
                            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-feast-gold focus:ring-2 focus:ring-feast-gold/20 outline-none text-sm"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Payment method */}
                    <div>
                      <p className="text-sm font-semibold text-feast-charcoal mb-3">Payment Method</p>
                      <div className="flex flex-col gap-2">
                        {methods.map(({ icon: Icon, label }) => (
                          <label
                            key={label}
                            className="flex items-center gap-3 p-4 rounded-xl border-2 border-gray-200 hover:border-feast-gold cursor-pointer transition-all has-[:checked]:border-feast-gold has-[:checked]:bg-feast-warm"
                          >
                            <input type="radio" name="payment" className="accent-feast-gold" defaultChecked={label.includes("Card")} />
                            <Icon className="w-5 h-5 text-feast-muted" />
                            <span className="text-sm font-medium text-feast-charcoal">{label}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Summary */}
                    {finalAmount && (
                      <div className="bg-feast-warm rounded-2xl p-4 text-center">
                        <p className="text-feast-muted text-sm">You are giving</p>
                        <p className="font-heading text-3xl font-bold text-feast-orange">
                          ₱{finalAmount.toLocaleString()}
                          {giveType === "monthly" && <span className="text-lg text-feast-muted font-normal">/month</span>}
                        </p>
                      </div>
                    )}

                    <Button type="submit" variant="primary" size="lg" className="w-full gap-2">
                      <Heart className="w-5 h-5" />
                      Complete Your Gift
                    </Button>

                    <p className="text-center text-xs text-feast-muted">
                      Your donation is processed securely. Official receipt will be sent to your email.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Impact */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="font-heading text-3xl font-bold text-feast-charcoal mb-4">
                Your Impact
              </h2>
              <p className="text-feast-muted mb-8">
                Every peso you give creates a ripple of blessing across the Philippines and beyond.
              </p>
              <div className="flex flex-col gap-4 mb-10">
                {impacts.map((item, i) => (
                  <motion.div
                    key={item.amount}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white rounded-2xl p-5 shadow-card flex items-center gap-4"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-feast-warm flex items-center justify-center shrink-0">
                      <item.icon className="w-6 h-6 text-feast-orange" />
                    </div>
                    <div>
                      <span className="font-bold text-feast-gold">{item.amount}</span>
                      <p className="text-feast-muted text-sm">{item.result}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Verse */}
              <div className="bg-gradient-to-br from-feast-charcoal to-[#16213E] rounded-3xl p-8">
                <p className="font-serif italic text-white/90 text-lg leading-relaxed mb-4">
                  "Each of you should give what you have decided in your heart to give,
                  not reluctantly or under compulsion, for God loves a cheerful giver."
                </p>
                <p className="text-feast-gold text-sm font-semibold">— 2 Corinthians 9:7</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
}
