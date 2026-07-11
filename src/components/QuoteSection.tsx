import React from 'react';

const quotes = [
  { text: "Whoever is able to maximize this objective - they are going to win.", highlight: "they are going to win", attribution: "Aravind Srinivas, CEO of Perplexity", source: "CNBC", date: "Jun 3, 2026", link: "https://www.cnbc.com" },
  { text: "I know there is a ton of waste. How long do I have to wait for it to show up in revenue?", highlight: "a ton of waste", attribution: "Aravind Srinivas, CEO of Perplexity", source: "CNBC", date: "Jun 3, 2026", link: "https://www.cnbc.com" },
  { text: "Median companies spend nearly 15% of their software budget on AI tools. Much of it is unmanaged.", highlight: "15%", attribution: "Ramp", source: "Ramp Research", date: "2026", link: null },
];

export function QuoteSection() {
  return (
    <section className="bg-gray-50">
      <div className="container-main section-pad">
        <p className="mb-12 text-center text-label uppercase text-gray-500">What the market already knows</p>
        <div className="grid gap-6 md:grid-cols-3">
          {quotes.map((quote, i) => (
            <article key={i} className="relative rounded-lg bg-white p-6 card-border">
              <span className="mb-4 inline-block rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[1.5px] text-gray-700">{quote.source} - {quote.date}</span>
              <blockquote className="font-display text-[15px] italic leading-[1.65] text-black">{quote.text}</blockquote>
              <footer className="mt-6">
                {quote.link ? (
                  <a href={quote.link} target="_blank" rel="noopener noreferrer" className="text-[13px] font-medium text-gray-700">{quote.attribution}</a>
                ) : (
                  <p className="text-[13px] font-medium text-gray-700">{quote.attribution}</p>
                )}
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}