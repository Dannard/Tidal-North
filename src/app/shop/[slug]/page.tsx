import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProductBySlug, getProducts } from "@/lib/products";
import { formatMoney } from "@/lib/format";
import { AddToCartButton } from "@/components/product/add-to-cart-button";
import { createMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  return getProducts().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return createMetadata({
      title: "Product",
      description: "Product detail",
      path: `/shop/${slug}`,
    });
  }

  return createMetadata({
    title: product.name,
    description: product.shortDescription,
    path: `/shop/${product.slug}`,
    image: product.images[0],
  });
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 md:px-10">
      <div className="grid gap-10 md:grid-cols-2">
        <div className="space-y-4">
          {product.images.map((image) => (
            <Image
              key={image}
              src={image}
              alt={product.name}
              width={1400}
              height={1400}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="h-[420px] w-full object-cover"
            />
          ))}
        </div>

        <div className="space-y-8">
          <div>
            <p className="text-xs uppercase tracking-[0.15em] text-seafoam">{product.category}</p>
            <h1 className="mt-2 font-display text-6xl uppercase leading-[0.9]">{product.name}</h1>
            <p className="mt-4 text-lg text-white/80">{product.shortDescription}</p>
            <p className="mt-3 text-2xl font-semibold text-seafoam">{formatMoney(product.price, product.currency)}</p>
            <p className="mt-2 text-xs uppercase tracking-[0.12em] text-white/60">
              {product.inStock ? "In stock" : "Currently out of stock"}
            </p>
          </div>

          <AddToCartButton
            productId={product.id}
            slug={product.slug}
            name={product.name}
            image={product.images[0]}
            unitPrice={product.price}
          />

          <div className="space-y-4 border-t border-white/10 pt-6 text-sm text-white/80">
            <p>{product.longDescription}</p>
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.12em] text-white/60">Sizes</p>
              <ul className="flex flex-wrap gap-2">
                {product.sizes.map((item) => (
                  <li key={item} className="border border-white/20 px-3 py-1 text-xs uppercase tracking-[0.1em]">{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.12em] text-white/60">Materials</p>
              <ul className="list-disc space-y-1 pl-5">
                {product.materials.map((material) => (
                  <li key={material}>{material}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
