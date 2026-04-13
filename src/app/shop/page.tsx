import { ShopCatalog } from "@/components/shop/shop-catalog";
import { getProducts } from "@/lib/products";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Shop",
  description: "Browse wetsuits, boards, accessories, and apparel built for local surf conditions.",
  path: "/shop",
});

export default function ShopPage() {
  const products = getProducts();

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 md:px-10">
      <div className="mb-12 flex flex-col gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.15em] text-seafoam">Shop</p>
          <h1 className="font-display text-6xl uppercase">Gear for regional water and weather.</h1>
        </div>
        <p className="max-w-md text-sm text-white/70">
          Explore practical equipment and apparel tested for cold dawn sessions, changing wind, and
          unpredictable shoreline conditions.
        </p>
      </div>

      <div className="mb-10 border border-seafoam/35 bg-seafoam/10 p-4 text-sm text-seafoam">
        Free local pickup this month for Harbor County orders over $120.
      </div>

      <ShopCatalog products={products} />
    </div>
  );
}
