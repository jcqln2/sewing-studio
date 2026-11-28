import type { ShopResult } from "@/lib/types";

export function ShopChannel({
  name,
  result,
  missing,
}: {
  name: string;
  result: ShopResult;
  missing: string;
}) {
  return (
    <section className="border border-ink/10 bg-paper p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-serif text-3xl text-ink">{name}</h2>
        {result.shopUrl ? (
          <a
            href={result.shopUrl}
            className="text-sm uppercase tracking-[0.16em] text-thread hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            Open shop
          </a>
        ) : null}
      </div>

      {!result.configured ? (
        <div className="mt-6 border border-dashed border-ink/20 bg-ivory px-5 py-6">
          <p className="font-serif text-xl text-ink">Not connected</p>
          <p className="mt-2 max-w-xl text-sm leading-6 text-ink/70">{missing}</p>
        </div>
      ) : null}

      {result.configured && result.error ? (
        <p className="mt-6 max-w-xl text-sm leading-6 text-ink/70">{result.error}</p>
      ) : null}

      {result.listings.length > 0 ? (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2">
          {result.listings.map((listing) => (
            <li key={listing.id}>
              <a href={listing.url} target="_blank" rel="noreferrer" className="group block">
                <div className="aspect-square overflow-hidden bg-sand">
                  {listing.image ? (
                    // External shop images are served from Poshmark and Shopify.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={listing.image}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-3">
                  <h3 className="text-base text-ink group-hover:underline">{listing.title}</h3>
                  {listing.price ? (
                    <p className="shrink-0 text-sm text-ink/60">{listing.price}</p>
                  ) : null}
                </div>
              </a>
            </li>
          ))}
        </ul>
      ) : null}

      {result.configured && !result.error && result.listings.length === 0 ? (
        <p className="mt-6 text-sm text-ink/70">No listings were returned.</p>
      ) : null}
    </section>
  );
}
