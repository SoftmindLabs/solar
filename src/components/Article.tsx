import Image from "next/image";
import Link from "next/link";
import type { Article as ArticleType } from "@/content/news";
import { Reveal } from "./ui";

/** /news/[slug] — sections 00 Article header, 01 Hero, 02 Body, 03 Back. */
export function ArticleHeader({ article }: { article: ArticleType }) {
  return (
    <section className="bg-cream px-6 pb-10 pt-36">
      <Reveal className="mx-auto max-w-4xl">
        <p className="text-base text-ink/50">
          <span className="font-semibold text-ink/70">{article.source}</span> · {article.date}
        </p>
        <h1 className="h-display mt-5 text-[26px] leading-[34px] md:text-[44px]">{article.title}</h1>
      </Reveal>
    </section>
  );
}

export function ArticleHero({ article }: { article: ArticleType }) {
  return (
    <Reveal className="mx-auto max-w-5xl px-6">
      <div className="relative aspect-16/9 overflow-hidden rounded-[30px]">
        <Image src={article.image} alt="" fill priority sizes="(min-width: 1024px) 64rem, 100vw" className="object-cover" />
      </div>
    </Reveal>
  );
}

export function ArticleBody({ article }: { article: ArticleType }) {
  return (
    <section className="bg-cream px-6 py-16">
      <div className="mx-auto max-w-3xl space-y-6">
        {article.body?.map((b, i) => (
          <Reveal key={i} delay={Math.min(i * 0.04, 0.3)}>
            {b.heading && <h2 className="mt-10 text-lg font-bold md:text-xl">{b.heading}</h2>}
            <p className={b.lead ? "text-lg font-bold leading-relaxed md:text-xl" : "text-lg leading-relaxed text-ink/75"}>
              {b.text}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function ArticleBack() {
  return (
    <section className="bg-cream pb-20 text-center">
      <Link href="/news" className="text-xl font-semibold text-brand-600 hover:text-brand">← Back to Newsroom</Link>
    </section>
  );
}
