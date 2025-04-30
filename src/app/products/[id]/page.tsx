import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductById } from "@/services/products";
import ProductGallery from "@/components/ProductGallery";
import ProductActions from "@/features/products/ProductActions";
import RatingStars from "@/components/RatingStars";
import { formatCategoryLabel } from "@/services/categories";

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const product = await getProductById(Number(id));
    return {
      title: `${product.title} — ShopVerse`,
      description: product.description.slice(0, 160),
    };
  } catch {
    return { title: "Product Not Found — ShopVerse" };
  }
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { id } = await params;
  const productId = Number(id);

  if (Number.isNaN(productId)) {
    notFound();
  }

  let product;
  try {
    product = await getProductById(productId);
  } catch {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery images={product.images} title={product.title} />

        <div className="space-y-6">
          <div>
            <p className="text-sm font-medium capitalize text-amber-600 dark:text-amber-400">
              {formatCategoryLabel(product.category)}
            </p>
            <h1 className="mt-2 text-3xl font-bold text-zinc-900 dark:text-zinc-100">
              {product.title}
            </h1>
            <p className="mt-1 text-sm text-zinc-500">Brand: {product.brand}</p>
          </div>

          <RatingStars rating={product.rating} size="md" />

          <ProductActions product={product} />

          <div className="space-y-4 border-t border-zinc-200 pt-6 dark:border-zinc-800">
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              Description
            </h2>
            <p className="leading-relaxed text-zinc-600 dark:text-zinc-400">
              {product.description}
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-4 rounded-xl bg-zinc-50 p-4 dark:bg-zinc-900/50">
            <div>
              <dt className="text-xs font-medium uppercase text-zinc-500">Category</dt>
              <dd className="mt-1 capitalize text-zinc-900 dark:text-zinc-100">
                {formatCategoryLabel(product.category)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase text-zinc-500">Brand</dt>
              <dd className="mt-1 text-zinc-900 dark:text-zinc-100">{product.brand}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase text-zinc-500">Stock</dt>
              <dd className="mt-1 text-zinc-900 dark:text-zinc-100">
                {product.stock > 0 ? `${product.stock} available` : "Out of stock"}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase text-zinc-500">Rating</dt>
              <dd className="mt-1 text-zinc-900 dark:text-zinc-100">
                {product.rating} / 5
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase text-zinc-500">SKU</dt>
              <dd className="mt-1 text-zinc-900 dark:text-zinc-100">{product.sku}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase text-zinc-500">Availability</dt>
              <dd className="mt-1 text-zinc-900 dark:text-zinc-100">
                {product.availabilityStatus}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
