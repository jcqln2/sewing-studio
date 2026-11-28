import type { Metadata } from "next";
import { PieceCard } from "@/components/piece-card";
import { pieces } from "@/content/pieces";

export const metadata: Metadata = {
  title: "Work",
  description: "Finished sewing pieces from the studio.",
};

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-sm uppercase tracking-[0.2em] text-thread">Studio</p>
      <h1 className="mt-3 font-serif text-6xl text-ink">Work</h1>
      <p className="mt-4 max-w-xl text-lg leading-8 text-ink/75">
        Garments and mends from the sewing table. Swap these starter pieces for
        photographs of finished work when you have them.
      </p>
      <div className="mt-12 grid gap-12 sm:grid-cols-2">
        {pieces.map((piece) => (
          <PieceCard key={piece.slug} piece={piece} />
        ))}
      </div>
    </div>
  );
}
