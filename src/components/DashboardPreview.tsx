"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const teams = [
  { name: "Engineering", waste: 72 },
  { name: "Product", waste: 58 },
  { name: "Support", waste: 45 },
  { name: "Marketing", waste: 38 },
  { name: "Sales", waste: 31 },
];

const chartData = [
  { month: "Jan", spend: 42, output: 40 },
  { month: "Feb", spend: 48, output: 41 },
  { month: "Mar", spend: 55, output: 39 },
  { month: "Apr", spend: 61, output: 42 },
  { month: "May", spend: 68, output: 40 },
  { month: "Jun", spend: 74, output: 38 },
  { month: "Jul", spend: 82, output: 37 },
];

const alerts = [
  {
    level: "red" as const,
    title: "GPT-4 batch job — zero linked output",
    detail: "Engineering · $4,200/mo",
  },
  {
    level: "amber" as const,
    title: "Copilot seats underutilized",
    detail: "Product · 68% idle tokens",
  },
  {
    level: "green" as const,
    title: "Support triage — 3.2× ROI",
    detail: "Support · measurable output",
  },
];

const borderColors = {
  red: "border-l-red",
  amber: "border-l-amber",
  green: "border-l-green",
};

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { name: string; value: number; color: string }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-sm border border-black/[0.07] bg-white px-3 py-2 text-[11px]">
      <p className="mb-1 text-gray-500">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} style={{ color: entry.color }}>
          {entry.name}: {entry.value}
        </p>
      ))}
    </div>
  );
}

function BarChartCard() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className="rounded-lg bg-white p-5 card-border">
      <p className="mb-4 text-label uppercase text-gray-500">
        Token waste by team
      </p>
      <div className="space-y-3">
        {teams.map((team, i) => (
          <div key={team.name} className="flex items-center gap-3">
            <span className="w-24 text-secondary text-gray-700">{team.name}</span>
            <div className="h-1.5 flex-1 bg-gray-100">
              <motion.div
                className="h-full bg-green"
                initial={{ width: 0 }}
                animate={isInView ? { width: `${team.waste}%` } : { width: 0 }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </div>
            <span className="w-8 text-right font-mono text-secondary text-gray-700">
              {team.waste}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function LineChartCard() {
  return (
    <div className="rounded-lg bg-white p-5 card-border">
      <p className="mb-4 text-label uppercase text-gray-500">
        Spend vs output over time
      </p>
      <ResponsiveContainer width="100%" height={160}>
        <LineChart data={chartData}>
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: "#888883" }}
          />
          <YAxis hide domain={[30, 90]} />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="spend"
            name="Spend"
            stroke="#E24B4A"
            strokeWidth={1.5}
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="output"
            name="Output"
            stroke="#1D9E75"
            strokeWidth={1.5}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function AlertsCard() {
  return (
    <div className="rounded-lg bg-white p-5 card-border">
      <p className="mb-4 text-label uppercase text-gray-500">Live alerts</p>
      <div className="space-y-2">
        {alerts.map((alert) => (
          <div
            key={alert.title}
            className={`rounded-sm border border-black/[0.06] border-l-4 bg-gray-50 px-3 py-2.5 ${borderColors[alert.level]}`}
          >
            <p className="text-secondary text-black">{alert.title}</p>
            <p className="mt-0.5 text-[11px] text-gray-500">{alert.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DashboardPreview() {
  return (
    <section id="dashboard" className="bg-white">
      <div className="container-main section-pad">
        <p className="mb-3 text-label uppercase text-gray-500">Dashboard</p>
        <h2 className="mb-12 max-w-lg font-display text-section text-black">
          See exactly where money disappears
        </h2>

        <div className="grid gap-5 md:grid-cols-3">
          <BarChartCard />
          <LineChartCard />
          <AlertsCard />
        </div>
      </div>
    </section>
  );
}
