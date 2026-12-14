"use client";

import { useInView } from "framer-motion";
import { useRef } from "react";
import { stackData } from "@/data/stack";
import { MotionSection } from "@/components/ui/MotionSection";

const duplicate = [...stackData, ...stackData];

function MarqueeRow({ reverse = false, items }: { reverse?: boolean; items: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  return (
    <div ref={ref} data-visible={visible} className="tech-marquee__viewport" aria-label="Technology stack">
      <div className={reverse ? "tech-marquee__track is-reversed" : "tech-marquee__track"}>
        {items.map((item, index) => (
          <span aria-hidden={reverse || index >= stackData.length} key={`${item}-${index}`} className="tech-marquee__item">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function TechMarquee() {
  return (
    <MotionSection id="tech-marquee" className="py-0">
      <section className="section-container overflow-hidden">
        <div className="mb-8 flex flex-col gap-4 border-b border-[var(--border-default)] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="label block">Stack / In motion</span>
            <h2 className="heading-major mt-4 text-[var(--text-primary)]">
              Tools that move <span className="text-[var(--text-muted)]">ideas forward.</span>
            </h2>
          </div>
          <p className="body-text-sm max-w-xs">Hover to pause the stack stream.</p>
        </div>
        <div className="space-y-3" aria-label="Technology stack marquee" onMouseEnter={(event) => event.currentTarget.classList.add("is-paused")} onMouseLeave={(event) => event.currentTarget.classList.remove("is-paused")}>
          <MarqueeRow items={duplicate} aria-hidden="true" />
          <MarqueeRow items={duplicate} reverse aria-hidden="true" />
        </div>
      </section>
    </MotionSection>
  );
}

export default TechMarquee;
