"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/common/section-heading";
import { processSteps } from "@/data/process";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function Process() {
  return (
    <section id="process" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="How I Work"
          title={
            <>
              From brief to <span className="text-gradient">shipped</span>
            </>
          }
          description="A predictable way of working — so you always know what is being built, why, and what lands next."
        />

        <motion.ol
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {/* connector rail — desktop only, sits behind the cards */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-0 right-0 top-16 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block"
          />

          {processSteps.map((s) => {
            const isAccent = s.accent === "accent";
            return (
              <motion.li
                key={s.step}
                variants={fadeUp}
                className="group relative flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-lift"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-110",
                      isAccent
                        ? "border-accent/20 bg-accent-soft text-accent"
                        : "border-secondary/20 bg-secondary-soft text-secondary",
                    )}
                  >
                    <s.icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-xs font-semibold tracking-widest text-muted">
                    {s.step}
                  </span>
                </div>

                <h3 className="mt-5 font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {s.description}
                </p>
              </motion.li>
            );
          })}
        </motion.ol>
      </div>
    </section>
  );
}
