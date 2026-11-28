import { cacheLife } from "next/cache";
import type { Listing, ShopResult } from "./types";

function cleanDomain(value: string) {
  return value.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function money(amount: string, currency: string) {
  const value = Number(amount);
  if (!Number.isFinite(value)) return amount;
  try {
    return new Intl.NumberFormat("en-CA", {
      style: "currency",
      currency: currency || "CAD",
    }).format(value);
  } catch {
    return `${amount} ${currency}`.trim();
  }
}

async function loadWithToken(domain: string, token: string): Promise<ShopResult> {
  "use cache";
  cacheLife("minutes");

  const response = await fetch(`https://${domain}/api/2025-01/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": token,
    },
    body: JSON.stringify({
      query: `query SewingStudioProducts {
        products(first: 24) {
          nodes {
            id
            title
            handle
            onlineStoreUrl
            featuredImage { url }
            priceRange { minVariantPrice { amount currencyCode } }
          }
        }
      }`,
    }),
  });

  if (!response.ok) {
    return {
      configured: true,
      listings: [],
      shopUrl: `https://${domain}`,
      error: `Shopify returned ${response.status}. Check the store domain and Storefront token.`,
    };
  }

  const payload = (await response.json()) as {
    errors?: { message: string }[];
    data?: {
      products?: {
        nodes?: {
          id: string;
          title: string;
          handle: string;
          onlineStoreUrl?: string | null;
          featuredImage?: { url?: string | null } | null;
          priceRange?: {
            minVariantPrice?: { amount?: string; currencyCode?: string };
          };
        }[];
      };
    };
  };

  if (payload.errors?.length) {
    return {
      configured: true,
      listings: [],
      shopUrl: `https://${domain}`,
      error: payload.errors.map((error) => error.message).join(" "),
    };
  }

  const listings: Listing[] = (payload.data?.products?.nodes ?? []).map((product) => {
    const price = product.priceRange?.minVariantPrice;
    return {
      id: product.id,
      title: product.title,
      price: money(price?.amount ?? "", price?.currencyCode ?? "CAD"),
      image: product.featuredImage?.url ?? undefined,
      url: product.onlineStoreUrl || `https://${domain}/products/${product.handle}`,
    };
  });

  return { configured: true, listings, shopUrl: `https://${domain}` };
}

async function loadPublicCatalog(domain: string): Promise<ShopResult> {
  "use cache";
  cacheLife("minutes");

  const response = await fetch(`https://${domain}/products.json?limit=24`);
  if (!response.ok) {
    return {
      configured: true,
      listings: [],
      shopUrl: `https://${domain}`,
      error: `Shopify returned ${response.status}. The public catalog may be disabled. Add a Storefront API token to read products another way.`,
    };
  }

  const payload = (await response.json()) as {
    products?: {
      id: number;
      title: string;
      handle: string;
      images?: { src?: string }[];
      variants?: { price?: string }[];
    }[];
  };

  const listings: Listing[] = (payload.products ?? []).map((product) => ({
    id: String(product.id),
    title: product.title,
    price: product.variants?.[0]?.price
      ? money(product.variants[0].price, "CAD")
      : "",
    image: product.images?.[0]?.src,
    url: `https://${domain}/products/${product.handle}`,
  }));

  return { configured: true, listings, shopUrl: `https://${domain}` };
}

export async function getShopifyProducts(): Promise<ShopResult> {
  const rawDomain = process.env.SHOPIFY_STORE_DOMAIN?.trim();
  if (!rawDomain) {
    return { configured: false, listings: [] };
  }

  const domain = cleanDomain(rawDomain);
  const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN?.trim();
  try {
    if (token) return await loadWithToken(domain, token);
    return await loadPublicCatalog(domain);
  } catch {
    return {
      configured: true,
      listings: [],
      shopUrl: `https://${domain}`,
      error: "The Shopify store could not be reached.",
    };
  }
}
