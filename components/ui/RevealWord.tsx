"use client";

import { motion, useReducedMotion } from "framer-motion";

export function RevealWord({ word, delay, ready = true }: { word: string; delay: number; ready?: boolean }) {
  const reduced = useReducedMotion();
  if (reduced) return <span>{word}</span>;

  return (
    <motion.span
      className="inline-block whitespace-nowrap overflow-clip align-bottom"
      style={{ paddingBlock: "0.08em", marginBlock: "-0.08em", paddingRight: "0.065em" }}
      initial="hidden"
      whileInView={ready ? "visible" : "hidden"}
      viewport={{ once: true }}
      variants={{ visible: { transition: { delayChildren: delay, staggerChildren: 0.028 } } }}
    >
      {Array.from(word, (letter, index) => (
        <motion.span
          key={index}
          className="inline-block"
          variants={{
            hidden: { y: "100%", opacity: 0 },
            visible: { y: 0, opacity: 1, transition: { duration: 0.52, ease: [0.16, 1, 0.3, 1] } },
          }}
        >
          {letter}
        </motion.span>
      ))}
    </motion.span>
  );
}
