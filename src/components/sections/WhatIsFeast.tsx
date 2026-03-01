"use client";

import { motion } from "framer-motion";
import { Heart, Users, Lightbulb, Globe } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";

const values = [
  {
    icon: Heart,
    title: "Love & Acceptance",
    description: "You are welcome here exactly as you are. No judgment. Just love.",
    color: "from-pink-400 to-rose-500",
  },
  {
    icon: Lightbulb,
    title: "Inspired Faith",
    description: "Practical, life-changing talks that connect scripture to everyday life.",
    color: "from-feast-gold to-feast-orange",
  },
  {
    icon: Users,
    title: "Real Community",
    description: "Find your people. Build friendships that last a lifetime.",
    color: "from-sky-400 to-blue-600",
  },
  {
    icon: Globe,
    title: "Global Family",
    description: "From Manila to Manhattan, we are one family united by faith.",
    color: "from-emerald-400 to-teal-600",
  },
];

export function WhatIsFeast() {
  return (
    <Section className="bg-feast-cream">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left: Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block text-sm font-bold uppercase tracking-widest text-feast-orange mb-3">
            Our Story
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-feast-charcoal leading-tight mb-6">
            What is{" "}
            <span className="bg-gradient-to-r from-feast-gold to-feast-orange bg-clip-text text-transparent">
              The Feast?
            </span>
          </h2>
          <p className="text-feast-muted text-lg leading-relaxed mb-6">
            The Feast is a weekly prayer gathering founded by bestselling author and Catholic preacher
            Bo Sanchez, part of the Light of Jesus Family. For over two decades, it has been a place
            where ordinary people encounter an extraordinary God.
          </p>
          <p className="text-feast-muted text-lg leading-relaxed mb-8">
            Every Sunday, thousands gather in hundreds of locations across the Philippines and around
            the world — singing, praying, listening, healing, and growing together. It is more than
            a church service. It is a community, a family, a home.
          </p>
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full border-2 border-white bg-gradient-to-br from-feast-gold to-feast-orange flex items-center justify-center text-white text-xs font-bold"
                >
                  {["BJ", "MA", "CG", "+"][i - 1]}
                </div>
              ))}
            </div>
            <p className="text-feast-muted text-sm">
              <span className="text-feast-charcoal font-semibold">1 million+</span> lives transformed
            </p>
          </div>
        </motion.div>

        {/* Right: Values grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="bg-white rounded-3xl p-6 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${v.color} flex items-center justify-center mb-4`}>
                <v.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-heading text-lg font-bold text-feast-charcoal mb-2">{v.title}</h3>
              <p className="text-feast-muted text-sm leading-relaxed">{v.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
