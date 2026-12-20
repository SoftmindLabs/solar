import type { Metadata } from "next";
import { news } from "@/content/news";
import { Nav } from "@/components/Nav";
import { NewsList } from "@/components/NewsList";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = news.meta;

/** All three sections of the reference newsroom, in the same order. */
export default function NewsPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="bg-sand px-6 pb-4 pt-36"> {/* 00 News header */}
          <h1 className="h-display mx-auto max-w-7xl text-[clamp(2.5rem,7vw,4.5rem)]">{news.header.title}</h1>
        </section>
        <NewsList /> {/* 01 Latest coverage */}
      </main>
      <Footer />     {/* 02 Footer */}
    </>
  );
}
