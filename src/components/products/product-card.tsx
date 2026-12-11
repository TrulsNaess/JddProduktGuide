import Link from "next/link";
import Image from "next/image";
import { Product } from "@/src/types/domain";
import { formatNok } from "@/src/services/format/price";
import { Tag } from "@/src/components/ui/tag";
import { AddToCartButton } from "@/src/components/cart/add-to-cart-button";

interface ProductCardProps {
  product: Product;
  label?: string;
  fullCardLink?: boolean;
  showAddToCart?: boolean;
}

export function ProductCard({
  product,
  label,
  fullCardLink = true,
  showAddToCart = false,
}: ProductCardProps) {
  const productImage = (
    <div className="relative mb-4 aspect-[4/3] overflow-hidden border border-slate-200 bg-white">
      <Image
        src={product.image}
        alt={product.name}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
        className="object-contain p-3"
      />
    </div>
  );

  const content = (
    <article className="flex h-full flex-col border border-slate-300 bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.06)] transition group-hover:border-[#d71920] group-hover:shadow-md">
      {productImage}
      <div className="mb-2 flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold text-slate-900">{product.name}</h3>
        {label ? <Tag text={label} tone="highlight" /> : null}
      </div>
      <p className="mb-4 text-sm text-slate-600">{product.shortDescription}</p>
      <p className="mb-3 text-sm font-semibold text-slate-900">{formatNok(product.priceNok)}</p>
      <ul className="mb-5 list-disc space-y-1 pl-5 text-sm text-slate-600">
        {product.features.slice(0, 2).map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <div className="mt-auto flex items-center justify-between gap-3">
        <Tag text={product.isDemo ? "Demodata" : "JDD Utstyr"} tone="neutral" />
      </div>
      {showAddToCart ? (
        <AddToCartButton
          productId={product.id}
          source="catalog"
          className="mt-3 w-full border-2 border-[#d71920] bg-[#d71920] px-4 py-2 text-sm font-bold !text-white hover:border-[#b51218] hover:bg-[#b51218]"
        />
      ) : null}
    </article>
  );

  if (!fullCardLink) {
    return (
      <article className="group flex h-full flex-col border border-slate-300 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.06)] transition group-hover:border-[#d71920] group-hover:shadow-md">
        <Link
          href={`/products/${product.slug}`}
          aria-label={`Se detaljer for ${product.name}`}
          className="flex h-full flex-1 flex-col p-4"
        >
          {productImage}
          <div className="mb-2 flex items-start justify-between gap-3">
            <h3 className="text-lg font-semibold text-slate-900">{product.name}</h3>
            {label ? <Tag text={label} tone="highlight" /> : null}
          </div>
          <p className="mb-4 text-sm text-slate-600">{product.shortDescription}</p>
          <p className="mb-3 text-sm font-semibold text-slate-900">{formatNok(product.priceNok)}</p>
          <ul className="mb-5 list-disc space-y-1 pl-5 text-sm text-slate-600">
            {product.features.slice(0, 2).map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <div className="mt-auto flex items-center justify-between gap-3">
            <Tag text={product.isDemo ? "Demodata" : "JDD Utstyr"} tone="neutral" />
          </div>
        </Link>
        {showAddToCart ? (
          <div className="p-4 pt-0">
            <AddToCartButton
              productId={product.id}
              source="catalog"
              className="w-full border-2 border-[#d71920] bg-[#d71920] px-4 py-2 text-sm font-bold !text-white hover:border-[#b51218] hover:bg-[#b51218]"
            />
          </div>
        ) : null}
      </article>
    );
  }

  return (
    <Link href={`/products/${product.slug}`} className="group block h-full">
      {content}
    </Link>
  );
}
