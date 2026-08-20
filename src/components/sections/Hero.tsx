"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { personal } from "@/data/portfolio";

const EASE: [number, number, number, number] = [0.4, 0, 0.2, 1];

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

export function Hero() {
  const [firstName, lastName] = personal.name.split(" ");

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-zinc-50 dark:bg-zinc-950"
      aria-label="Introduction"
    >
      {/* Dot grid background */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle,_#8f0d0d18_1px,_transparent_1px)] dark:bg-[radial-gradient(circle,_#8f0d0d22_1px,_transparent_1px)] [background-size:26px_26px]"
      />

      {/* Bottom fade to next section */}
      <div
        aria-hidden
        className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-zinc-50 dark:from-zinc-950 to-transparent"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center pt-20 pb-12"
      >
        {/* Profile photo */}
        <motion.div variants={fadeUp} className="mb-6 flex justify-center">
          <Image
            src={personal.photoUrl}
            alt={personal.name}
            width={112}
            height={112}
            priority
            className="w-28 h-28 rounded-full object-cover ring-4 ring-white dark:ring-zinc-900 shadow-lg shadow-accent/10"
          />
        </motion.div>

        {/* Location badge */}
        <motion.div
          variants={fadeUp}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-8 bg-white/80 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-700 px-3 py-1.5 rounded-full backdrop-blur-sm"
        >
          <MapPin size={11} className="text-accent" />
          {personal.location}
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={fadeUp}
          className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight mb-5 leading-[0.95]"
        >
          <span className="block text-zinc-900 dark:text-white">{firstName}</span>
          <span className="block text-accent">{lastName}</span>
        </motion.h1>

        {/* Title */}
        <motion.p
          variants={fadeUp}
          className="font-mono text-sm sm:text-base text-zinc-400 dark:text-zinc-500 tracking-wide mb-3"
        >
          {personal.title}
        </motion.p>

        {/* Tagline */}
        <motion.p
          variants={fadeUp}
          className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 max-w-lg mx-auto mb-10 leading-relaxed"
        >
          {personal.tagline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          className="flex flex-wrap gap-3 justify-center mb-10"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 bg-accent text-white px-6 py-2.5 rounded-full font-medium text-sm hover:bg-accent-light transition-all duration-200 hover:scale-105 shadow-lg shadow-accent/20"
          >
            View Projects
            <ArrowRight size={15} />
          </a>
          <a
            href={personal.cvUrl}
            download
            className="inline-flex items-center gap-2 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 px-6 py-2.5 rounded-full font-medium text-sm hover:border-accent hover:text-accent dark:hover:border-accent dark:hover:text-accent transition-all duration-200"
          >
            <Download size={15} />
            Download CV
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700 px-6 py-2.5 rounded-full font-medium text-sm hover:border-zinc-400 dark:hover:border-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-all duration-200"
          >
            Contact Me
          </a>
        </motion.div>

        {/* Social icons */}
        <motion.div variants={fadeUp} className="flex justify-center gap-2">
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-9 h-9 flex items-center justify-center rounded-lg text-zinc-400 hover:text-accent dark:text-zinc-500 dark:hover:text-accent hover:bg-zinc-100 dark:hover:bg-zinc-900 border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800 transition-all"
          >
            <GitHubIcon size={18} />
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-9 h-9 flex items-center justify-center rounded-lg text-zinc-400 hover:text-accent dark:text-zinc-500 dark:hover:text-accent hover:bg-zinc-100 dark:hover:bg-zinc-900 border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800 transition-all"
          >
            <LinkedInIcon size={18} />
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="w-[1px] h-10 bg-gradient-to-b from-accent/60 to-transparent rounded-full"
        />
      </motion.div>
    </section>
  );
}
