"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const bars = [
  { label: "Tokens spent", value: 100, color: "bg-red" },
  { label: "Linked to output", value: 34, color: "bg-green" },
  { label: "Measurable ROI", value: 19, color: "bg-amber" },
];

const metrics = [
  { value: "$38.4k", label: "wasted this quarter" },
  { value: "66%", label: "tokens with no output" },
  { value: "3.2×", label: "potential ROI" },
];

export function WasteSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="bg-white">
      <div className="container-main section-pad">
        <div className="grid items-start gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="mb-3 text-label uppercase text-gray-500">
              Waste analysis
            </p>
            <h2 className="font-display text-section text-black">
              One company. One quarter. $38,400 gone.
            </h2>
            <p className="mt-6 max-w-[480px] text-body text-gray-700">
              Acme Corp runs 12 AI integrations across 847 employees. Only 34%
              of token spend ties to a measurable outcome. Yieldmaxxer surfaces
              this gap in real time — before the next invoice.
            </p>
          </div>

          <div
            ref={ref}
            className="rounded-xl bg-white p-7 card-border"
          >
            <div className="mb-8 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 font-mono text-secondary text-gray-700">
                  AC
                </div>
                <div>
                  <p className="text-card font-medium text-black">Acme Corp</p>
                  <p className="text-secondary text-gray-500">Q2 2026 · 12 tools</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-display text-[28px] text-red">$38,400</p>
                <p className="text-secondary text-red">wasted</p>
              </div>
            </div>

            <div className="space-y-5">
              {bars.map((bar, i) => (
                <div key={bar.label}>
                  <div className="mb-2 flex justify-between text-secondary">
                    <span className="text-gray-700">{bar.label}</span>
                    <span className="font-mono text-black">{bar.value}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-100">
                    <motion.div
                      className={`h-full ${bar.color}`}
                      initial={{ width: 0 }}
                      animate={
                        isInView ? { width: `${bar.value}%` } : { width: 0 }
                      }
                      transition={{
                        duration: 0.8,
                        delay: i * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-sm bg-gray-50 px-4 py-3"
                >
                  <p className="font-display text-[20px] text-black">
                    {metric.value}
                  </p>
                  <p className="text-[12px] text-gray-500">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
