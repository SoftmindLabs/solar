import { news } from "@/content/news";
import { Reveal, RailProgress } from "./ui";
import { ArrowLink } from "./blocks";
import { NewsCard } from "./NewsCard";

/** Home section 13 — one row of the three most recent stories, as in the reference. */
export function NewsTeaser() {
  const items = news.articles.slice(0, 3);
  return (
    <section className="bg-cream px-6 py-[60px] md:py-[90px] md:px-[60px]">
      <div className="mx-auto max-w-[1320px]">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="h-display text-[28px] leading-[36px] md:text-[56px]">{news.teaser.title}</h2>
          <span className="hidden md:block"><ArrowLink href="/news" tone="light">{news.teaser.viewAll}</ArrowLink></span>
        </Reveal>
        <div className="no-scrollbar -mx-6 mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto md:mt-12 md:gap-6 scroll-px-6 px-6 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-3">
          {items.map((a, i) => (
            <div key={a.title} className="w-[300px] shrink-0 snap-start md:w-auto">
              <NewsCard article={a} delay={i * 0.06} bare />
            </div>
          ))}
        </div>
        <RailProgress />
      </div>
    </section>
  );
}
