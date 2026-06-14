const quotes = [
  {
    text: "Whoever is able to maximize this particular objective — balancing accuracy, latency, cost, privacy and intelligence — they're going to win. That's what's going to win long term.",
    highlight: "token value per watt per user",
    prefix: "On what separates AI winners: ",
    attribution: "Aravind Srinivas, CEO of Perplexity",
    source: "CNBC",
    date: "Jun 3, 2026",
    link: "https://www.cnbc.com/2026/06/03/perplexity-ceo-ai-valuations-computer-agentic.html",
  },
  {
    text: "I am spending a ton of money on AI. And I know some great stuff is happening, but I know there's a ton of waste. How long do I have to wait for it to really show up in revenue?",
    highlight: "a ton of waste",
    prefix: "",
    attribution: "Aravind Srinivas, CEO of Perplexity",
    source: "CNBC",
    date: "Jun 3, 2026",
    link: "https://www.cnbc.com/2026/06/03/perplexity-ceo-ai-valuations-computer-agentic.html",
  },
  {
    text: "Median companies now spend nearly 15% of their total software budget on AI tools — much of it remains totally unmanaged.",
    highlight: "15%",
    prefix: "",
    attribution: "Ramp",
    source: "Ramp Research",
    date: "2026",
    link: null,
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
          {quotes.map((quote, i) => (
            <article
              key={i}
              className="relative rounded-lg bg-white p-6 card-border"
            >
              <span className="mb-4 inline-block rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[1.5px] text-gray-700">
                {quote.source} · {quote.date}
              </span>
              <blockquote className="font-display text-[15px] italic leading-[1.65] text-black">
                &ldquo;{quote.prefix}
                {renderQuote(quote.text, quote.highlight)}&rdquo;
              </blockquote>
              <footer className="mt-6">
                {quote.link ? (
                  
                    href={quote.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-secondary font-medium text-black hover:text-green transition-colors"
                  >
                    — {quote.attribution}
                  </a>
                ) : (
                  <p className="text-secondary font-medium text-black">
                    — {quote.attribution}
                  </p>
                )}
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}