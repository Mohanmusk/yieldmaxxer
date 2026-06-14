"use client";

import { motion } from "framer-motion";
import { useModal } from "./ModalProvider";

const avatars = ["JK", "SL", "MR", "AP"];

const barData = [
  { label: "Eng", value: 72 },
  { label: "Prod", value: 58 },
  { label: "Sup", value: 45 },
];

const spendPoints = [42, 48, 55, 61, 68, 74, 82];
const outputPoints = [40, 41, 39, 42, 40, 38, 37];

function MiniDashboard() {
  const w = 240;
  const h = 56;
  const pad = 4;

  const toPath = (data: number[]) => {
    const max = 100;
    return data
      .map((v, i) => {
        const x = pad + (i / (data.length - 1)) * (w - pad * 2);
        const y = h - pad - (v / max) * (h - pad * 2);
        return `${i === 0 ? "M" : "L"} ${x} ${y}`;
      })
      .join(" ");
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-lg border border-black/[0.06] bg-white p-6 shadow-dashboard"
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="text-label uppercase text-gray-500">
          Token yield · Q2
        </span>
        <span className="font-mono text-label text-red">−$38.4k</span>
      </div>

      <div className="mb-6 space-y-2">
        {barData.map((bar) => (
          <div key={bar.label} className="flex items-center gap-2">
            <span className="w-8 font-mono text-[11px] text-gray-500">
              {bar.label}
            </span>
            <div className="h-1.5 flex-1 bg-gray-100">
              <div
                className="h-full bg-green"
                style={{ width: `${bar.value}%` }}
              />
            </div>
            <span className="w-8 text-right font-mono text-[11px] text-gray-700">
              {bar.value}%
            </span>
          </div>
        ))}
      </div>

      <div className="border-t border-black/[0.06] pt-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[11px] text-gray-500">Spend vs output</span>
          <div className="flex gap-3 text-[11px] text-gray-500">
            <span className="flex items-center gap-1">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-red" />
              Spend
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-green" />
              Output
            </span>
          </div>
        </div>
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full">
          <path
            d={toPath(outputPoints)}
            fill="none"
            stroke="#1D9E75"
            strokeWidth={1.5}
          />
          <path
            d={toPath(spendPoints)}
            fill="none"
            stroke="#E24B4A"
            strokeWidth={1.5}
          />
        </svg>
      </div>
    </motion.div>
  );
}

export function Hero() {
  const { openModal } = useModal();

  const scrollToPreview = () => {
    document.getElementById("dashboard")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="bg-white pt-16">
      <div className="container-main section-pad">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-2 rounded-sm bg-green-bg px-3 py-1.5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-green" />
              <span className="text-label uppercase text-green-dark">
                Solving the tokenmaxxing crisis
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="max-w-[680px] font-display text-hero text-black"
            >
              Your AI bill is growing.{" "}
              <span className="italic text-green">Your output isn&apos;t.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 max-w-[520px] text-body text-gray-700"
            >
              Yieldmaxxer connects AI spend to business outcomes — so you see
              which teams, tools, and workflows burn tokens without moving the
              needle.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                onClick={scrollToPreview}
                className="rounded-sm bg-green px-5 py-2.5 text-secondary text-white transition-opacity duration-150 hover:opacity-85"
              >
                See it in action
              </button>
              <button
                type="button"
                onClick={openModal}
                className="rounded-sm border border-gray-300 bg-transparent px-5 py-2.5 text-secondary text-black transition-colors duration-150 hover:border-gray-500"
              >
                Request a demo
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-12 flex items-center gap-3"
            >
              <div className="flex -space-x-2">
                {avatars.map((initials) => (
                  <div
                    key={initials}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white bg-gray-100 font-mono text-[10px] text-gray-700"
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <p className="text-secondary text-gray-500">
                <span className="text-black">47 engineering leaders</span> joined
                the waitlist this week
              </p>
            </motion.div>
          </div>

          <MiniDashboard />
        </div>
      </div>
    </section>
  );
}
