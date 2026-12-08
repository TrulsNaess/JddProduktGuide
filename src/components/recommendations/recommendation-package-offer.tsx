import Image from "next/image";
import { formatNok } from "@/src/services/format/price";
import { AccessorySuggestion } from "@/src/types/domain";

interface RecommendationPackageOfferProps {
  suggestions: AccessorySuggestion[];
}

export function RecommendationPackageOffer({
  suggestions,
}: RecommendationPackageOfferProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-base font-semibold text-slate-900">Tilbehør som kan være nyttig</h3>
      <p className="mt-1 text-sm text-slate-600">
        Dette tilbehøret kan være nyttig sammen med hovedproduktet. Når du legger det i
        handlekurven, kan du velge om du vil ta det med.
      </p>

      <div className="mt-4 space-y-3">
        {suggestions.map((suggestion) => (
          <div
            key={suggestion.product.id}
            className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-3"
          >
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md border border-slate-200 bg-white">
              <Image
                src={suggestion.product.image}
                alt={suggestion.product.name}
                fill
                sizes="56px"
                className="object-contain p-1"
              />
            </div>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-slate-900">
                {suggestion.product.name}
              </span>
              <span className="mt-1 block text-xs text-slate-600">
                {suggestion.status === "unknown"
                  ? "Må bekreftes"
                  : suggestion.relationship === "required"
                    ? "Nødvendig"
                    : suggestion.relationship === "recommended"
                      ? "Anbefalt"
                      : "Valgfritt"}{" "}
                · {suggestion.reason}
              </span>
            </span>
            <span className="shrink-0 text-sm font-semibold text-slate-900">
              {formatNok(suggestion.product.priceNok)}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
