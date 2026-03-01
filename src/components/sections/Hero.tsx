"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { MapPin, Play, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  color: string;
}

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const colors = ["#F5A623", "#E8722A", "#FCD34D", "#FBBF24", "#FFF9F0"];
    particlesRef.current = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 3 + 1,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: -Math.random() * 0.5 - 0.2,
      opacity: Math.random() * 0.6 + 0.1,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particlesRef.current.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.opacity -= 0.001;
        if (p.y < -10 || p.opacity <= 0) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
          p.opacity = Math.random() * 0.6 + 0.1;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color + Math.floor(p.opacity * 255).toString(16).padStart(2, "0");
        ctx.fill();
      });
      animFrameRef.current = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden
    />
  );
}

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-feast-charcoal/90 via-[#16213E]/80 to-[#0F3460]/70" />
        {/* Sunrise glow at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-feast-orange/20 via-feast-gold/10 to-transparent" />
      </div>

      {/* Animated particles */}
      <ParticleCanvas />

      {/* Light rays */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="absolute top-0 origin-top"
            style={{
              left: `${20 + i * 20}%`,
              width: "1px",
              height: "60%",
              background: `linear-gradient(to bottom, rgba(245,166,35,${0.15 - i * 0.02}), transparent)`,
              transform: `rotate(${-10 + i * 8}deg)`,
            }}
            animate={{ opacity: [0.3, 0.8, 0.3], scaleY: [0.8, 1, 0.8] }}
            transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.8 }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl mx-auto"
        >
          {/* Eyebrow */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-feast-gold/20 border border-feast-gold/30 text-feast-gold text-sm font-semibold backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-feast-gold animate-pulse" />
              Every Sunday · Philippines & Worldwide
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight"
          >
            Where Light
            <br />
            <span className="bg-gradient-to-r from-feast-gold via-yellow-300 to-feast-orange bg-clip-text text-transparent">
              Meets Life
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="mt-6 text-lg md:text-xl lg:text-2xl text-white/80 max-w-2xl mx-auto leading-relaxed font-light"
          >
            A weekly gathering of faith, hope, and community.
            Join thousands of Filipinos finding purpose, healing, and joy at The Feast.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/find-a-feast">
              <Button variant="primary" size="lg" className="gap-2 text-base px-8 py-4 h-auto">
                <MapPin className="w-5 h-5" />
                Find a Feast Near You
              </Button>
            </Link>
            <Link href="/talks">
              <Button variant="outline" size="lg" className="gap-2 text-base px-8 py-4 h-auto">
                <Play className="w-5 h-5" />
                Watch Talks
              </Button>
            </Link>
            <Link href="/talks?join-online">
              <Button
                variant="ghost"
                size="lg"
                className="text-white/80 hover:text-white hover:bg-white/10 text-base"
              >
                Join Online
              </Button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="mt-16 grid grid-cols-3 gap-4 md:gap-8 max-w-xl mx-auto"
          >
            {[
              { value: "300+", label: "Feast Locations" },
              { value: "50+", label: "Countries" },
              { value: "1M+", label: "Lives Touched" },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="font-heading text-2xl md:text-4xl font-bold text-feast-gold">
                  {value}
                </div>
                <div className="text-white/60 text-xs md:text-sm mt-1">{label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-white/50 text-xs uppercase tracking-widest">Scroll</span>
        <ChevronDown className="w-5 h-5 text-white/50" />
      </motion.div>
    </section>
  );
}
