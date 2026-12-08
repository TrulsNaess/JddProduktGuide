import { ProductCatalog } from "@/src/components/products/product-catalog";
import { productRepository } from "@/src/services/products/repository";
import { Product } from "@/src/types/domain";

function getDisplayCategory(product: Product): string {
  const category = product.category.split(" · ")[0];
  if (category === "Bilpleie") return "Bil- og maskinpleie";
  if (category === "Lommelykter" && /hodelykt/i.test(product.name)) return "Hodelykter";
  return category;
}

export default function Home() {
  const productsByCategory = new Map<string, Product[]>();
  for (const product of productRepository.getAll()) {
    const category = getDisplayCategory(product);
    productsByCategory.set(category, [...(productsByCategory.get(category) ?? []), product]);
  }
  const categories = [...productsByCategory.entries()]
    .sort(([a], [b]) => a.localeCompare(b, "nb"));

  return (
    <div className="space-y-6">
      <section className="border border-slate-300 bg-white p-5">
        <div className="mb-5 flex items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-[#d71920]">Hele sortimentet</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">Alle produkter</h2>
          </div>
        </div>
        <ProductCatalog
          categories={categories.map(([name, products]) => ({
            name,
            products,
          }))}
        />
      </section>
    </div>
  );
}
