"use client";

import { useRef } from "react";
import Image from "next/image";
import { personalData } from "@/data/personal";
import { ArrowRight, Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { motion, useReducedMotion, useTransform } from "framer-motion";
import { useFrameSequence } from "@/components/scroll/useFrameSequence";
import { framePath } from "@/components/scroll/frameSequence";
import { MagneticElement } from "@/components/motion/MagneticElement";
import { TrueFocus } from "@/components/ui/TrueFocus";
import { RevealWord } from "@/components/ui/RevealWord";
import { ClickSpark } from "@/components/ui/ClickSpark";

const ease = [0.16, 1, 0.3, 1] as const;

export const Hero = ({ ready }: { ready: boolean }) => {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { canvasRef, wrapRef, progress } = useFrameSequence({
    targetRef: sectionRef,
    offset: ["start start", "end end"],
  });

  const heroContentY = useTransform(progress, [0, 0.5, 1], [0, -5, -14]);
  const backgroundY = useTransform(progress, [0, 1], [0, shouldReduceMotion ? 0 : -90]);
  const scrollCueOpacity = useTransform(progress, [0, 0.12], [1, 0]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full bg-[var(--bg-primary)]"

    >
      <div className="hero-stage sticky top-0 w-full overflow-hidden">
        {/* Atmospheric field behind the copy and the single foreground portrait. */}
        <motion.div
          aria-hidden="true"
          style={{ y: backgroundY }}
          className="pointer-events-none absolute -inset-[12%] z-0"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_74%_38%,rgba(255,255,255,0.11),transparent_26%),radial-gradient(circle_at_18%_68%,rgba(255,255,255,0.06),transparent_32%)]" />
          <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.09)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.09)_1px,transparent_1px)] [background-size:96px_96px] [mask-image:radial-gradient(ellipse_at_center,black_28%,transparent_72%)]" />
        </motion.div>
        {/* Background gradients for legibility */}
        <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
          <div className="absolute inset-y-0 left-0 w-1/2 max-w-[600px] bg-gradient-to-r from-[var(--bg-primary)]/95 via-[var(--bg-primary)]/70 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--bg-primary)] to-transparent" />
        </div>

        {/* Main Hero Composition */}
        <div className="hero-composition relative z-10">

          {/* Keep the image full-bleed and behind the copy at every breakpoint. */}
          <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
            <motion.div
              ref={wrapRef}
              className="hero-portrait absolute overflow-hidden"
              aria-hidden="true"
            >
              <div className="absolute inset-0">
                <Image
                  src={framePath(0)}
                  alt=""
                  fill
                  loading="eager"
                  fetchPriority="high"
                  unoptimized
                  className="object-cover"
                  style={{ objectPosition: "76% 8%" }}
                />
                <motion.canvas
                  ref={canvasRef}
                  aria-hidden="true"
                  className="absolute inset-0 block size-full"
                />
              </div>
            </motion.div>
          </div>

          <motion.div className="orbit-notes" aria-hidden="true" style={{ y: backgroundY }}>
            <span>� x?</span><span>��</span><span>P(A | B)</span>
          </motion.div>

          {/* LEFT: Hero Copy */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: ready ? 1 : 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease }}
            style={{ y: shouldReduceMotion ? 0 : heroContentY }}
            className="hero-copy relative z-10"
          >
            {/* Eyebrow */}
            <span className="hero-role flex items-center gap-2">
              <span className="h-px w-8 bg-[var(--text-primary)]" />
              <span className="label leading-relaxed">Computer Science Engineer � Data Science</span>
            </span>

            {/* Name */}
            <motion.h1
              initial="hidden"
              animate={ready ? "visible" : "hidden"}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.08 } },
              }}
               aria-label="RJ - Rishabh Jain, Data Science"
               className="hero-name font-display font-bold uppercase"
            >
              {[
                { text: "Rishabh", className: "text-[var(--text-primary)]" },
                { text: "Jain", className: "text-[var(--text-primary)]" },
                { text: "Data Science", className: "text-[var(--text-muted)]" },
              ].map((line, idx) => (
                <motion.span
                  key={line.text}
                  variants={{
                    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 26 },
                    visible: { opacity: 1, y: 0, transition: { duration: shouldReduceMotion ? 0 : 0.7, ease } },
                  }}
                  className={`block ${idx === 2 ? "hero-discipline" : ""} ${line.className}`}
                >
                  <RevealWord ready={ready} word={line.text.replace(" ", "\u00a0")} delay={idx * 0.14} />
                </motion.span>
              ))}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.7, delay: shouldReduceMotion ? 0 : 0.25, ease }}
              className="hero-tagline text-[var(--text-secondary)]"
            >
              {personalData.tagline}
            </motion.p>

            <TrueFocus
              sentence="Building Intelligent Systems"
              focusWords={["Building", "Intelligent", "Systems"]}
              blurAmount={3}
              focusScale={1.05}
              unfocusedOpacity={0.6}
              cornerSize={10}
              borderWidth={1.5}
              animationDuration={0.6}
              pauseBetweenAnimations={1.2}
              className="hero-focus"
            />

            {/* CTA Buttons */}
            <ClickSpark
              className="hero-actions w-fit max-w-full"
              sparkSize={9}
              sparkRadius={24}
              sparkCount={6}
              sparkWidth={1.7}
              duration={400}
              randomness={0.18}
              glow={0.08}
              data-click-spark="hero-cta"
            >
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <MagneticElement>
                  <a
                    href="#projects"
                    data-cursor-hover
                    className="btn-primary group min-h-11 px-5 py-3.5 text-[var(--text-label-sm)] sm:px-7"
                  >
                    <span>View Work</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </MagneticElement>

                <a
                  href={personalData.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-hover
                  className="btn-secondary min-h-11 px-5 py-3.5 text-[var(--text-label-sm)] sm:px-6"
                >
                  <Download className="h-4 w-4" />
                  <span>R�sum�</span>
                </a>
              </div>
            </ClickSpark>

            {/* Social Links */}
            <div className="hero-social flex items-center gap-5">
              <a
                href={personalData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-[var(--text-muted)] transition-colors duration-300 hover:text-[var(--text-primary)]"
                data-cursor-hover
              >
                <LinkedinIcon className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={personalData.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-[var(--text-muted)] transition-colors duration-300 hover:text-[var(--text-primary)]"
                data-cursor-hover
              >
                <GithubIcon className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${personalData.email}`}
                aria-label="Email"
                className="text-[var(--text-muted)] transition-colors duration-300 hover:text-[var(--text-primary)]"
                data-cursor-hover
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

        </div>

        <motion.a
          href="#projects"
          style={{ opacity: shouldReduceMotion ? 1 : scrollCueOpacity }}
          className="hero-scroll-cue absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-secondary)]"
          data-cursor-hover
        >
          <span className="flex items-center gap-3"><span className="h-px w-8 bg-[var(--border-strong)]" /> Scroll down <span className="h-px w-8 bg-[var(--border-strong)]" /></span>
          <span className="text-[var(--text-dim)]">to start the journey</span>
        </motion.a>
      </div>

    </section>
  );
};

export default Hero;
