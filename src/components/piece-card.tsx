import Link from "next/link";
import type { Piece } from "@/content/pieces";

export function PieceCard({ piece }: { piece: Piece }) {
  return (
    <Link href={`/work/${piece.slug}`} className="group block">
      <div
        className="relative aspect-[4/5] overflow-hidden"
        style={{ backgroundColor: piece.swatch }}
      >
        <div
          className="absolute inset-6 border border-dashed opacity-70"
          style={{ borderColor: piece.accent }}
        />
        <div
          className="absolute bottom-6 left-6 right-6 h-px"
          style={{ backgroundColor: piece.accent }}
        />
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h2 className="font-serif text-2xl text-ink group-hover:underline">
          {piece.title}
        </h2>
        <p className="text-sm text-ink/50">{piece.year}</p>
      </div>
      <p className="mt-2 text-sm leading-6 text-ink/70">{piece.summary}</p>
    </Link>
  );
}
