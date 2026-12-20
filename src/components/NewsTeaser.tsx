import { news } from "@/content/news";
import { Reveal } from "./ui";
import { ArrowLink } from "./blocks";
import { NewsCard } from "./NewsCard";

/** Home section 13 — one row of the three most recent stories, as in the reference. */
export function NewsTeaser() {
  const items = news.articles.slice(0, 3);
  return (
    <section className="bg-cream px-6 py-[90px] md:px-[60px]">
      <div className="mx-auto max-w-[1320px]">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="h-display text-4xl md:text-[56px]">{news.teaser.title}</h2>
          <ArrowLink href="/news" tone="plain">{news.teaser.viewAll}</ArrowLink>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((a, i) => <NewsCard key={a.title} article={a} delay={i * 0.06} />)}
        </div>
      </div>
    </section>
  );
}
