"use client";

import { useRef } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projectsData } from "@/data/projects";

const drawings: Record<string, string> = {
  pcpilot: "M36 91V17H85L97 29H205V91Z M36 91L53 40H222L205 91 M107 52L121 64L107 76 M128 76H153",
  evalai: "M69 100V8H150L171 29V100Z M150 8V29H171 M85 32H124 M85 48H144 M85 64H136 M85 80H120 M137 69L151 83L191 43",
  safecut: "M38 52L89 12L100 90L38 52 M89 12L100 90 M38 52H95 M202 52L151 12L140 90L202 52 M151 12L140 90 M202 52H145 M132 9L108 98",
  resumeiq: "M56 94V13H161V94Z M94 40a11 11 0 1 0-22 0a11 11 0 1 0 22 0 M67 70Q83 40 99 70 M109 33H145 M109 45H135 M109 59H129 M185 62a24 24 0 1 0-48 0a24 24 0 1 0 48 0 M178 79L201 102",
};

interface Props {
  index: number;
  onSelect: (index: number) => void;
  onOpen: () => void;
}

export function ProjectStage({ index, onSelect, onOpen }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["13%", "-13%"]);
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-32, -9, 24]);
  const rotateZ = useTransform(scrollYProgress, [0, 1], [-9, 7]);
  const y = useTransform(scrollYProgress, [0, 1], [34, -34]);
  const project = projectsData[index];
  const step = (by: number) => onSelect((index + by + projectsData.length) % projectsData.length);

  return (
    <div ref={stage} className="project-stage">
      <motion.div className="stage-type font-display" aria-hidden="true" style={reduced ? {} : { x }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={project.id} initial={{ opacity: 0, y: "35%" }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-30%" }} transition={{ duration: reduced ? 0 : 0.24 }}>
            {project.title} <span>{project.title}</span> {project.title}
          </motion.span>
        </AnimatePresence>
      </motion.div>
      <motion.div style={reduced ? {} : { rotateY, rotateZ, y }}>
        <motion.button
          key={project.id}
          type="button"
          aria-label={"Open " + project.title + " case study"}
          onClick={onOpen}
          className="stage-card font-mono"
          initial={reduced ? false : { opacity: 0, rotateX: 26, scale: 0.85 }}
          whileInView={{ opacity: 1, rotateX: 0, scale: 1 }}
          viewport={{ once: true }}
          whileHover={reduced ? {} : { scale: 1.045, y: -5 }}
          transition={{ duration: reduced ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="flex items-center justify-between">0{index + 1} / {project.title}<ArrowUpRight size={16} /></span>
          <svg viewBox="0 0 240 110" fill="none" aria-hidden="true">
            <motion.path d={drawings[project.id]} stroke="currentColor" strokeWidth="1.7"
              strokeLinejoin="round" strokeLinecap="round"
              initial={reduced ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }}
              viewport={{ once: true }} transition={{ duration: 1.12, ease: "easeInOut" }} />
          </svg>
          <span>{project.badge}</span>
        </motion.button>
      </motion.div>
      <button className="stage-arrow left-2" type="button" aria-label="Previous project" onClick={() => step(-1)}><ArrowLeft size={18} /></button>
      <button className="stage-arrow right-2" type="button" aria-label="Next project" onClick={() => step(1)}><ArrowRight size={18} /></button>
    </div>
  );
}
