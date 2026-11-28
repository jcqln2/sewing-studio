import { cacheLife } from "next/cache";
import type { Listing, ShopResult } from "./types";

function record(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function text(value: unknown) {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function postsFrom(payload: unknown): Record<string, unknown>[] {
  if (Array.isArray(payload)) {
    return payload.map(record).filter((item): item is Record<string, unknown> => Boolean(item));
  }
  const root = record(payload);
  if (!root) return [];
  const data = record(root.data);
  const buckets = [root.data, root.posts, data?.posts, data?.catalog, data?.data];
  for (const bucket of buckets) {
    if (Array.isArray(bucket)) {
      return bucket.map(record).filter((item): item is Record<string, unknown> => Boolean(item));
    }
  }
  return [];
}

function listingFrom(post: Record<string, unknown>, host: string): Listing | null {
  const title = text(post.title) ?? text(post.name);
  const id = text(post.id) ?? text(post.post_id);
  if (!title || !id) return null;

  const priceAmount = record(post.price_amount);
  let price = "";
  if (priceAmount && (typeof priceAmount.val === "string" || typeof priceAmount.val === "number")) {
    const symbol = text(priceAmount.currency_symbol) ?? "$";
    price = `${symbol}${priceAmount.val}`;
  } else if (typeof post.price === "number" || typeof post.price === "string") {
    price = `$${post.price}`;
  }

  const cover = record(post.cover_shot) ?? record(post.picture);
  const image = text(cover?.url) ?? text(cover?.url_small) ?? text(post.picture_url);
  const url = text(post.share_url) ?? text(post.url) ?? `https://${host}/listing/${id}`;

  return { id, title, price, image, url };
}

async function loadCloset(username: string, host: string): Promise<ShopResult> {
  "use cache";
  cacheLife("minutes");

  const closetUrl = `https://${host}/closet/${encodeURIComponent(username)}`;
  const request = encodeURIComponent(
    JSON.stringify({
      filters: { department: "All", inventory_status: ["available"] },
      experience: "all",
      count: 24,
    }),
  );

  const response = await fetch(
    `https://${host}/vm-rest/users/${encodeURIComponent(username)}/posts?request=${request}`,
    {
      headers: {
        Accept: "application/json",
        "User-Agent": "sewing-studio",
      },
    },
  );

  if (!response.ok) {
    return {
      configured: true,
      listings: [],
      shopUrl: closetUrl,
      error: `Poshmark returned ${response.status}. The closet link still opens the live shop.`,
    };
  }

  const listings = postsFrom(await response.json())
    .map((post) => listingFrom(post, host))
    .filter((item): item is Listing => Boolean(item));

  if (listings.length === 0) {
    return {
      configured: true,
      listings: [],
      shopUrl: closetUrl,
      error:
        "The closet responded, but no available listings could be read. Open Poshmark to see the shop.",
    };
  }

  return { configured: true, listings, shopUrl: closetUrl };
}

export async function getPoshmarkListings(): Promise<ShopResult> {
  const username = process.env.POSHMARK_USERNAME?.trim();
  const host = (process.env.POSHMARK_HOST?.trim() || "poshmark.ca").replace(
    /^https?:\/\//,
    "",
  );
  if (!username) return { configured: false, listings: [] };

  try {
    return await loadCloset(username, host);
  } catch {
    return {
      configured: true,
      listings: [],
      shopUrl: `https://${host}/closet/${encodeURIComponent(username)}`,
      error: "The Poshmark closet could not be reached.",
    };
  }
}
