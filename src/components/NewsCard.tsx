import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/content/news";
import { Reveal } from "./ui";

export function hrefFor(a: Article) {
  return a.slug && a.body ? `/news/${a.slug}` : (a.external ?? "#");
}

/** One story card — used in the homepage teaser and the newsroom list. */
/** `bare` is the reference's home-teaser treatment: no card chrome, no summary and
 *  a title clamped to two lines. The newsroom list keeps the full white card. */
export function NewsCard({ article, delay = 0, bare = false }: { article: Article; delay?: number; bare?: boolean }) {
  const href = hrefFor(article);
  const internal = href.startsWith("/");
  const Wrapper = internal ? Link : "a";
  return (
    <Reveal delay={delay} className="h-full">
      <article className={`group flex h-full flex-col ${bare ? "" : "overflow-hidden rounded-[24px] bg-white"}`}>
        <div className={`relative ${bare ? "aspect-4/3 overflow-hidden rounded-[16px]" : "aspect-16/10"}`}>
          <Image src={article.image} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
        </div>
        <div className={`flex flex-1 flex-col ${bare ? "pt-4" : "p-7"}`}>
          <p className="text-sm text-ink/50">
            <span className="font-semibold text-ink/70">{article.source}</span> · {article.date}
          </p>
          <h3 className={`mt-3 text-xl font-semibold leading-snug tracking-tight ${bare ? "line-clamp-2" : "md:text-2xl"}`}>{article.title}</h3>
          {!bare && article.summary && <p className="mt-3 text-ink/60">{article.summary}</p>}
          <Wrapper
            href={href}
            {...(internal ? {} : { target: "_blank", rel: "noreferrer" })}
            className={`mt-auto text-base font-semibold text-brand-600 hover:text-brand ${bare ? "pt-4" : "pt-6"}`}
          >
            Read More →
          </Wrapper>
        </div>
      </article>
    </Reveal>
  );
}
