"use client";

import { useState } from "react";
import { news } from "@/content/news";
import { NewsCard } from "./NewsCard";

/** /news section 01 — News / Blog tabs over the full archive. */
export function NewsList() {
  const [tab, setTab] = useState<"news" | "blog">("news");
  const items = news.articles.filter((a) => a.kind === tab);

  return (
    <section className="bg-sand pb-24 pt-14">
      <div className="mx-auto max-w-[1320px]">
        <div role="tablist" className="flex gap-3">
          {news.tabs.map((label, i) => {
            const value = (i === 0 ? "news" : "blog") as "news" | "blog";
            return (
              <button key={label} role="tab" aria-selected={tab === value} onClick={() => setTab(value)}
                className={`rounded-full px-6 py-3 text-lg font-semibold transition ${
                  tab === value ? "bg-night text-white" : "bg-white text-ink hover:bg-cream"
                }`}>
                {label}
              </button>
            );
          })}
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((a, i) => <NewsCard key={a.title} article={a} delay={i * 0.05} />)}
        </div>
      </div>
    </section>
  );
}
