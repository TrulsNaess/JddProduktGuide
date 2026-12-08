import { ProductCatalog } from "@/src/components/products/product-catalog";
import { Section } from "@/src/components/ui/section";
import { productRepository } from "@/src/services/products/repository";
import { Product } from "@/src/types/domain";
import { Suspense } from "react";

const categoryOrder = [
  "Arbeidslys",
  "Baklykter",
  "Bil- og maskinpleie",
  "Ekstralys",
  "Hodelykter",
  "Installasjonsmateriell",
  "Landbruk",
  "Lastsikring",
  "Lommelykter",
  "Ryggekamera",
  "Tilhenger",
  "Varsellys",
  "Verktøy",
];

function getDisplayCategory(product: Product): string {
  const category = product.category.split(" · ")[0];

  if (category === "Bilpleie") {
    return "Bil- og maskinpleie";
  }

  if (category === "Lommelykter" && /hodelykt/i.test(product.name)) {
    return "Hodelykter";
  }

  return category;
}

async function ProductsContent({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[]; q?: string | string[] }>;
}) {
  const params = await searchParams;
  const initialCategory =
    typeof params.category === "string" ? params.category : undefined;
  const initialQuery =
    typeof params.q === "string" ? params.q : "";
  const productsByCategory = new Map<string, Product[]>();
  for (const product of productRepository.getAll()) {
    const category = getDisplayCategory(product);
    const categoryProducts = productsByCategory.get(category) ?? [];
    categoryProducts.push(product);
    productsByCategory.set(category, categoryProducts);
  }

  const categories = [...productsByCategory.entries()].sort(([a], [b]) => {
    const aOrder = categoryOrder.indexOf(a);
    const bOrder = categoryOrder.indexOf(b);
    return (
      (aOrder < 0 ? Number.MAX_SAFE_INTEGER : aOrder) -
        (bOrder < 0 ? Number.MAX_SAFE_INTEGER : bOrder) ||
      a.localeCompare(b, "nb")
    );
  });
  const productCount = categories.reduce(
    (total, [, products]) => total + products.length,
    0,
  );

  return (
    <div className="space-y-6">
      <Section
        eyebrow="Produktutvalg fra JDD Utstyr"
        title="Produkter"
        description={`${productCount} produkter fordelt på ${categories.length} kategorier. Tilbehør vises sammen med resten av katalogen.`}
      >
        <ProductCatalog
          categories={categories.map(([name, products]) => ({ name, products }))}
          initialCategory={initialCategory}
          initialQuery={initialQuery}
        />
      </Section>
    </div>
  );
}

export default function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[]; q?: string | string[] }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="border border-slate-300 bg-white p-6 text-sm text-slate-600">
          Laster produkter…
        </div>
      }
    >
      <ProductsContent searchParams={searchParams} />
    </Suspense>
  );
}
