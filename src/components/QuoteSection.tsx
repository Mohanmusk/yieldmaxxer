const quotes = [
  {
    text: "We're spending six figures on AI tooling and I still can't tell you which prompts actually shipped code.",
    highlight: "six figures",
    name: "Sarah Chen",
    role: "VP Engineering · Series C fintech",
    initials: "SC",
    featured: false,
  },
  {
    text: "Token costs are the fastest-growing line item in our infra budget — with zero attribution to revenue.",
    highlight: "zero attribution",
    name: "Aravind Srinivas",
    role: "CEO · Perplexity",
    initials: "AS",
    featured: true,
    badge: "CNBC · Jun 2026",
  },
  {
    text: "Every team has Copilot seats. Maybe 30% of token usage maps to a ticket closed or a PR merged.",
    highlight: "30%",
    name: "Marcus Webb",
    role: "Head of Platform · Enterprise SaaS",
    initials: "MW",
    featured: false,
  },
];

function renderQuote(text: string, highlight: string) {
  const parts = text.split(highlight);
  return (
    <>
      {parts[0]}
      <mark>{highlight}</mark>
      {parts[1]}
    </>
  );
}

export function QuoteSection() {
  return (
    <section className="bg-gray-50">
      <div className="container-main section-pad">
        <p className="mb-12 text-center text-label uppercase text-gray-500">
          What the market already knows
        </p>

        <div className="grid gap-6 md:grid-cols-3">
          {quotes.map((quote) => (
            <article
              key={quote.name}
              className={`relative rounded-lg bg-white p-6 card-border ${
                quote.featured ? "border-[1.5px] border-green" : ""
              }`}
            >
              {quote.featured && quote.badge && (
                <span className="mb-4 inline-block text-label uppercase text-green">
                  {quote.badge}
                </span>
              )}
              <blockquote className="font-display text-[15px] italic leading-[1.65] text-black">
                &ldquo;{renderQuote(quote.text, quote.highlight)}&rdquo;
              </blockquote>
              <footer className="mt-6 flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 font-mono text-[10px] text-gray-700">
                  {quote.initials}
                </div>
                <div>
                  <p className="text-secondary font-medium text-black">
                    {quote.name}
                  </p>
                  <p className="text-[12px] text-gray-500">{quote.role}</p>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
