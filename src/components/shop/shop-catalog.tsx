"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import type { Product } from "@/types/domain";
import { formatMoney } from "@/lib/format";

type SortKey = "featured" | "price-asc" | "price-desc";

export function ShopCatalog({ products }: { products: Product[] }) {
  const [category, setCategory] = useState<string>("all");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [size, setSize] = useState<string>("all");
  const [sort, setSort] = useState<SortKey>("featured");

  const categories = Array.from(new Set(products.map((product) => product.category)));
  const sizes = Array.from(new Set(products.flatMap((product) => product.sizes)));

  const filteredProducts = useMemo(() => {
    const scoped = products.filter((product) => {
      if (category !== "all" && product.category !== category) return false;
      if (inStockOnly && !product.inStock) return false;
      if (size !== "all" && !product.sizes.includes(size)) return false;
      return true;
    });

    if (sort === "price-asc") return [...scoped].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...scoped].sort((a, b) => b.price - a.price);

    return [...scoped].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [category, inStockOnly, products, size, sort]);

  return (
    <div className="space-y-10">
      <section className="border border-white/10 p-4 md:p-6">
        <div className="grid gap-4 md:grid-cols-4">
          <label className="space-y-2 text-sm">
            <span className="block text-xs uppercase tracking-[0.12em] text-white/70">Category</span>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="w-full border border-white/20 bg-transparent px-3 py-2"
            >
              <option value="all">All</option>
              {categories.map((item) => (
                <option key={item} value={item} className="text-ink">
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2 text-sm">
            <span className="block text-xs uppercase tracking-[0.12em] text-white/70">Size</span>
            <select
              value={size}
              onChange={(event) => setSize(event.target.value)}
              className="w-full border border-white/20 bg-transparent px-3 py-2"
            >
              <option value="all">All</option>
              {sizes.map((item) => (
                <option key={item} value={item} className="text-ink">
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2 text-sm">
            <span className="block text-xs uppercase tracking-[0.12em] text-white/70">Sort</span>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as SortKey)}
              className="w-full border border-white/20 bg-transparent px-3 py-2"
            >
              <option value="featured" className="text-ink">Featured</option>
              <option value="price-asc" className="text-ink">Price: Low to High</option>
              <option value="price-desc" className="text-ink">Price: High to Low</option>
            </select>
          </label>

          <label className="mt-7 inline-flex items-center gap-3 text-sm">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(event) => setInStockOnly(event.target.checked)}
              className="size-4 accent-seafoam"
            />
            In-stock only
          </label>
        </div>
      </section>

      <section className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => (
          <article key={product.id} className="group space-y-4">
            <Link href={`/shop/${product.slug}`} className="block overflow-hidden">
              <Image
                src={product.images[0]}
                alt={product.name}
                width={1200}
                height={1400}
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="h-80 w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </Link>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.12em] text-white/60">{product.category}</p>
                <h3 className="mt-1 text-lg font-semibold">
                  <Link href={`/shop/${product.slug}`}>{product.name}</Link>
                </h3>
                <p className="mt-2 text-sm text-white/70">{product.shortDescription}</p>
              </div>
              <p className="whitespace-nowrap text-sm font-semibold">{formatMoney(product.price, product.currency)}</p>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
