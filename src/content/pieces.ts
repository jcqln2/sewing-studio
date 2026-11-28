export type Piece = {
  slug: string;
  title: string;
  year: string;
  summary: string;
  details: string;
  materials: string[];
  swatch: string;
  accent: string;
};

/**
 * Starter gallery so the studio page has a shape.
 * Replace these with finished pieces and photos.
 */
export const pieces: Piece[] = [
  {
    slug: "linen-shift",
    title: "Linen shift",
    year: "2026",
    summary: "A straight shift with a faced neckline and in-seam pockets.",
    details:
      "Cut from mid-weight linen and finished with French seams. The hem is a deep turn so it hangs clean after washing.",
    materials: ["Linen", "Cotton thread"],
    swatch: "#c4a484",
    accent: "#6b4b32",
  },
  {
    slug: "quilted-jacket",
    title: "Quilted jacket",
    year: "2026",
    summary: "A boxy jacket with a hand-guided diamond quilt and bound edges.",
    details:
      "Two layers of cotton with a thin batting, quilted on the machine in a wide diamond. The binding is cut on the bias from the same cloth.",
    materials: ["Cotton", "Batting", "Bias binding"],
    swatch: "#8fa387",
    accent: "#2f3d34",
  },
  {
    slug: "wool-skirt",
    title: "Wool skirt",
    year: "2025",
    summary: "A high-waisted skirt with a side vent and a lined waistband.",
    details:
      "The wool is left mostly unpressed so the grain stays soft. A cotton lining keeps the waistband from stretching.",
    materials: ["Wool", "Cotton lining"],
    swatch: "#7d6a78",
    accent: "#3a2c34",
  },
  {
    slug: "patched-shirt",
    title: "Patched shirt",
    year: "2025",
    summary: "A worn shirt brought back with visible mending at the cuff and elbow.",
    details:
      "The patches are cut from a scrap of the same weave and stitched by hand so the repair stays part of the shirt.",
    materials: ["Cotton shirting", "Sashiko thread"],
    swatch: "#d7c7ae",
    accent: "#8a3b24",
  },
];

export function getPiece(slug: string) {
  return pieces.find((piece) => piece.slug === slug);
}
