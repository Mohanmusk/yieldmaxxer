"use client";

const steps = [
  {
    number: "01",
    title: "Connect your AI tools",
    description:
      "Plug in OpenAI, Anthropic, Copilot, and internal LLM endpoints. We ingest usage data without touching your prompts.",
  },
  {
    number: "02",
    title: "Define what done looks like",
    description:
      "Map token spend to outcomes — shipped features, resolved tickets, closed deals. You set the yardstick for yield.",
  },
  {
    number: "03",
    title: "See the truth in real time",
    description:
      "Dashboards reveal waste by team, tool, and workflow. Alerts fire when spend diverges from output.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white">
      <div className="container-main section-pad">
        <p className="mb-3 text-label uppercase text-gray-500">Process</p>
        <h2 className="mb-16 font-display text-section text-black">
          How it works
        </h2>

        <div className="relative max-w-xl">
          <div className="absolute bottom-4 left-[7px] top-4 w-px bg-gray-100" />

          <div className="space-y-12">
            {steps.map((step) => (
              <div key={step.number} className="group relative flex gap-6">
                <span className="relative z-10 font-mono text-secondary text-gray-300">
                  {step.number}
                </span>
                <div>
                  <h3 className="text-card font-medium text-black transition-colors duration-150 group-hover:text-green">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-[480px] text-body text-gray-700">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
