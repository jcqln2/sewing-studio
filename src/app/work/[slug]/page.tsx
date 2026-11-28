import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPiece, pieces } from "@/content/pieces";

export function generateStaticParams() {
  return pieces.map((piece) => ({ slug: piece.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const piece = getPiece(slug);
  if (!piece) return { title: "Piece" };
  return { title: piece.title, description: piece.summary };
}

export default async function PiecePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const piece = getPiece(slug);
  if (!piece) notFound();

  return (
    <article className="mx-auto grid max-w-5xl gap-10 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="relative aspect-[4/5]" style={{ backgroundColor: piece.swatch }}>
        <div
          className="absolute inset-8 border border-dashed"
          style={{ borderColor: piece.accent }}
        />
      </div>
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-thread">{piece.year}</p>
        <h1 className="mt-3 font-serif text-6xl text-ink">{piece.title}</h1>
        <p className="mt-6 text-lg leading-8 text-ink/75">{piece.details}</p>
        <ul className="mt-8 flex flex-wrap gap-2">
          {piece.materials.map((material) => (
            <li key={material} className="border border-ink/15 px-3 py-1 text-sm text-ink/70">
              {material}
            </li>
          ))}
        </ul>
        <Link
          href="/shop"
          className="mt-10 inline-block bg-ink px-5 py-3 text-sm uppercase tracking-[0.16em] text-ivory"
        >
          Find it in the shop
        </Link>
      </div>
    </article>
  );
}
