import Link from "next/link";
import Image from "next/image";
import { Product, RecommendationResult } from "@/src/types/domain";
import { formatNok } from "@/src/services/format/price";
import { AddToCartButton } from "@/src/components/cart/add-to-cart-button";
import { generatePackageSuggestions } from "@/src/services/compatibility/accessories";
import { productRepository } from "@/src/services/products/repository";
import { RecommendationPackageOffer } from "@/src/components/recommendations/recommendation-package-offer";

interface RecommendationCardProps {
  title: string;
  product: Product;
  recommendation: RecommendationResult;
}

export function RecommendationCard({
  title,
  product,
  recommendation,
}: RecommendationCardProps) {
  const highlightedSpecifications = product.specifications.slice(0, 3);
  const packageSuggestions = generatePackageSuggestions(
    product,
    productRepository.getAccessories(),
  );

  return (
    <section className="overflow-hidden rounded-2xl border border-orange-200 bg-white shadow-sm">
      <header className="border-b border-orange-100 bg-orange-50/60 px-5 py-4 sm:px-6">
        <p className="inline-flex rounded-full border border-orange-200 bg-white px-3 py-1 text-sm font-semibold text-orange-800">
          {title}
        </p>
      </header>

      <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(18rem,0.9fr)]">
        <div className="grid min-w-0 gap-5 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-50 sm:aspect-square">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="scale-110 object-contain p-3"
            />
          </div>

          <div className="min-w-0">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">{product.name}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{product.shortDescription}</p>
            <p className="mt-4 text-2xl font-bold text-slate-900">
              {formatNok(product.priceNok)}
            </p>

            {highlightedSpecifications.length > 0 ? (
              <div className="mt-4">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Viktige detaljer
                </h3>
                <dl className="mt-2 grid grid-cols-2 gap-2">
                  {highlightedSpecifications.map((spec) => (
                    <div
                      key={spec.name}
                      className="min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2"
                    >
                      <dt className="truncate text-xs text-slate-500">{spec.name}</dt>
                      <dd className="mt-1 text-sm font-semibold text-slate-900">
                        {spec.value}
                        {spec.unit ? ` ${spec.unit}` : ""}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}
          </div>
        </div>

        <div className="grid content-start gap-4">
          <section className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <h3 className="text-sm font-semibold text-slate-900">Derfor kan produktet passe</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-5 text-slate-600">
              {recommendation.reasons.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
            <h3 className="text-sm font-semibold text-slate-900">Dette bør du sjekke</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-5 text-slate-700">
              {recommendation.limitations.map((limitation) => (
                <li key={limitation}>{limitation}</li>
              ))}
            </ul>
          </section>

          {packageSuggestions.length > 0 ? (
            <RecommendationPackageOffer
              key={product.id}
              suggestions={packageSuggestions}
            />
          ) : (
            <aside className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <h3 className="text-sm font-semibold text-slate-900">Tilbehør til produktet</h3>
              <p className="mt-2 text-sm leading-5 text-slate-600">
                Vi har ikke registrert tilbehør som vi kan bekrefte passer til dette
                produktet ennå. Spør JDD Utstyr før du kjøper ekstrautstyr.
              </p>
            </aside>
          )}
        </div>
      </div>

      <div className="border-t border-slate-200 bg-slate-50/70 px-4 py-4 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <AddToCartButton
            productId={product.id}
            source="guide"
            label="Legg i handlekurv"
            className="w-full rounded-md bg-slate-900 px-5 py-3 text-sm font-semibold !text-white hover:bg-slate-800 sm:w-auto"
          />
          <div className="grid grid-cols-2 gap-3 sm:ml-auto sm:flex">
            <Link
              href={`/products/${product.slug}`}
              className="rounded-md border border-slate-300 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-900 hover:bg-slate-50"
            >
              Se produktdetaljer
            </Link>
            <Link
              href="/cart"
              className="rounded-md border-2 border-slate-900 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-900 hover:bg-slate-100"
            >
              Gå til handlekurv
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
