import Link from "next/link";
import { PieceCard } from "@/components/piece-card";
import { pieces } from "@/content/pieces";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-sm uppercase tracking-[0.2em] text-thread">{site.maker}</p>
      <h1 className="mt-4 max-w-3xl font-serif text-6xl leading-[0.95] text-ink sm:text-7xl">
        Clothes made slowly, then sent out into the world.
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-8 text-ink/75">{site.tagline}</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href="/work"
          className="bg-ink px-5 py-3 text-sm uppercase tracking-[0.16em] text-ivory"
        >
          See the work
        </Link>
        <Link
          href="/shop"
          className="border border-ink/20 px-5 py-3 text-sm uppercase tracking-[0.16em] text-ink"
        >
          Shop
        </Link>
      </div>

      <section className="mt-20">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="font-serif text-4xl">Recent pieces</h2>
          <Link href="/work" className="text-sm uppercase tracking-[0.16em] text-ink/60">
            All work
          </Link>
        </div>
        <div className="grid gap-10 sm:grid-cols-2">
          {pieces.slice(0, 2).map((piece) => (
            <PieceCard key={piece.slug} piece={piece} />
          ))}
        </div>
      </section>
    </div>
  );
}
