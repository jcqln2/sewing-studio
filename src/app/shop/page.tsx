import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopChannel } from "@/components/shop-channel";
import { getPoshmarkListings } from "@/lib/poshmark";
import { getShopifyProducts } from "@/lib/shopify";

export const metadata: Metadata = {
  title: "Shop",
  description: "Pieces listed on Poshmark and Shopify.",
};

function ShopFallback() {
  return <div className="h-48 animate-pulse border border-ink/10 bg-paper" />;
}

async function ShopifyBlock() {
  const result = await getShopifyProducts();
  return (
    <ShopChannel
      name="Shopify"
      result={result}
      missing="Add SHOPIFY_STORE_DOMAIN to the project environment. A Storefront API token is optional and reads the catalog when the public product feed is turned off."
    />
  );
}

async function PoshmarkBlock() {
  const result = await getPoshmarkListings();
  return (
    <ShopChannel
      name="Poshmark"
      result={result}
      missing="Add POSHMARK_USERNAME to the project environment. POSHMARK_HOST defaults to poshmark.ca. Listings appear here only after the closet can be read."
    />
  );
}

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-sm uppercase tracking-[0.2em] text-thread">For sale</p>
      <h1 className="mt-3 font-serif text-6xl text-ink">Shop</h1>
      <p className="mt-4 max-w-xl text-lg leading-8 text-ink/75">
        Live listings from the connected shops. Nothing is invented when a shop
        is not connected.
      </p>
      <div className="mt-12 grid gap-8">
        <Suspense fallback={<ShopFallback />}>
          <ShopifyBlock />
        </Suspense>
        <Suspense fallback={<ShopFallback />}>
          <PoshmarkBlock />
        </Suspense>
      </div>
    </div>
  );
}
