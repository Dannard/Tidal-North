export type ProductCategory = "Wetsuits" | "Boards" | "Accessories" | "Apparel";

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  currency: "USD";
  shortDescription: string;
  longDescription: string;
  images: string[];
  sizes: string[];
  materials: string[];
  featured: boolean;
  inStock: boolean;
  imageMeta?: {
    width?: number;
    height?: number;
    altQuality?: "descriptive" | "decorative";
  };
};

export type EventStatus = "upcoming" | "past";

export type Event = {
  id: string;
  slug: string;
  title: string;
  dateStart: string;
  dateEnd?: string;
  location: string;
  summary: string;
  description: string;
  heroImage: string;
  status: EventStatus;
  registrationUrl: string;
  recap?: string;
  imageMeta?: {
    width?: number;
    height?: number;
    altQuality?: "descriptive" | "decorative";
  };
};

export type JournalPost = {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  publishedAt: string;
  author: string;
  tags: string[];
  readingTime: string;
  imageMeta?: {
    width?: number;
    height?: number;
    altQuality?: "descriptive" | "decorative";
  };
};

export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  image: string;
  quantity: number;
  unitPrice: number;
  currency: "USD";
  size?: string;
};

export type NewsletterPayload = {
  email: string;
};
