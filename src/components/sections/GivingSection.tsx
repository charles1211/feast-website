"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { HandHeart, BookOpen, Users, Globe } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

const impacts = [
  {
    icon: BookOpen,
    value: "50K+",
    label: "Books distributed",
    color: "from-feast-gold to-feast-orange",
  },
  {
    icon: Users,
    value: "300+",
    label: "Feast locations funded",
    color: "from-sky-400 to-blue-600",
  },
  {
    icon: Globe,
    value: "50+",
    label: "Countries reached",
    color: "from-emerald-400 to-teal-600",
  },
  {
    icon: HandHeart,
    value: "1M+",
    label: "Lives blessed",
    color: "from-pink-400 to-rose-600",
  },
];

export function GivingSection() {
  return (
    <Section className="bg-feast-cream">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Impact stats */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="grid grid-cols-2 gap-5">
            {impacts.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-3xl p-6 shadow-card hover:shadow-card-hover transition-all"
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4`}>
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <div className="font-heading text-3xl font-bold text-feast-charcoal">{item.value}</div>
                <div className="text-feast-muted text-sm mt-1">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Give CTA */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block text-sm font-bold uppercase tracking-widest text-feast-orange mb-3">
            Give & Support
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-feast-charcoal leading-tight mb-6">
            Be Part of the{" "}
            <span className="bg-gradient-to-r from-feast-gold to-feast-orange bg-clip-text text-transparent">
              Mission
            </span>
          </h2>
          <p className="text-feast-muted text-lg leading-relaxed mb-8">
            Your generosity fuels Feast communities, funds gospel outreach, creates books and media,
            and sends preachers to the ends of the earth. Every peso, every dollar makes an eternal difference.
          </p>

          {/* Quick give chips */}
          <div className="mb-8">
            <p className="text-feast-charcoal font-semibold mb-3">Quick Give:</p>
            <div className="flex flex-wrap gap-3">
              {["₱500", "₱1,000", "₱2,500", "₱5,000", "Custom"].map((amount) => (
                <button
                  key={amount}
                  className="px-5 py-2.5 rounded-full border-2 border-feast-gold/40 text-feast-charcoal font-semibold hover:bg-feast-gold hover:text-white hover:border-feast-gold transition-all duration-200 text-sm"
                >
                  {amount}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/give">
              <Button variant="primary" size="lg">
                Give Now
              </Button>
            </Link>
            <Link href="/give#monthly">
              <Button variant="secondary" size="lg">
                Become a Monthly Giver
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
