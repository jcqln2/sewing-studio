export type Listing = {
  id: string;
  title: string;
  price: string;
  image?: string;
  url: string;
};

export type ShopResult = {
  configured: boolean;
  listings: Listing[];
  error?: string;
  shopUrl?: string;
};
