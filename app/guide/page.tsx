"use client";

import { useEffect, useState, type FormEvent, type KeyboardEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  clearGuideAnswers,
  loadGuideAnswers,
  saveGuideAnswers,
} from "@/src/services/guide/session";
import { GuideAnswers, Priority, ValuePreference } from "@/src/types/domain";

const steps = ["Behovet ditt", "Om bruken", "Hva er viktigst?"];

const field = "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2";
const primary =
  "rounded-lg bg-slate-900 px-4 py-2 font-semibold !text-white hover:bg-slate-800 disabled:opacity-50";
const secondary =
  "rounded-lg border border-slate-300 bg-white px-4 py-2 font-semibold !text-slate-900 hover:bg-slate-50";

function contextModeForNeedText(text: string): "vehicle" | "equipment" | "worksite" {
  const value = text.toLocaleLowerCase("nb");
  if (/(kjøretøy|bil|traktor|tilhenger|kamera|arbeidslys|ryggekamera)/.test(value)) {
    return "vehicle";
  }
  if (/(maskin|verksted|verktøy|hydraul|generator)/.test(value)) {
    return "equipment";
  }
  return "worksite";
}

const priorities: Array<{ value: Priority; label: string }> = [
  { value: "price", label: "Lavest mulig pris" },
  { value: "quality", label: "Best mulig kvalitet" },
  { value: "capacity", label: "Kraft og ytelse" },
  { value: "flexibility", label: "Kan brukes på flere måter" },
  { value: "durability", label: "Tåler tøff bruk" },
];

const valuePreferences: Array<{ value: ValuePreference; label: string; description: string }> = [
  {
    value: "best",
    label: "Best mulig match",
    description: "Vi legger mest vekt på at produktet dekker behovet ditt.",
  },
  {
    value: "cheapest",
    label: "Billigste relevante",
    description: "Vi ser først etter rimelige produkter som passer.",
  },
  {
    value: "balanced",
    label: "Balansert",
    description: "Vi balanserer pris, kvalitet og behovet ditt.",
  },
];

export default function GuidePage() {
  const router = useRouter();

  const [step, setStep] = useState(0);
  const [needText, setNeedText] = useState("");
  const [contextDetails, setContextDetails] = useState("");
  const [valuePreference, setValuePreference] = useState<ValuePreference>("balanced");
  const [priority, setPriority] = useState<Priority | "">("");
  const [budgetNok, setBudgetNok] = useState<string>("");
  const [specialRequirements, setSpecialRequirements] = useState("");

  function resetGuideState() {
    setStep(0);
    setNeedText("");
    setContextDetails("");
    setValuePreference("balanced");
    setPriority("");
    setBudgetNok("");
    setSpecialRequirements("");
  }

  useEffect(() => {
    const shouldResume = new URLSearchParams(window.location.search).get("resume") === "1";

    if (!shouldResume) {
      clearGuideAnswers();
      // eslint-disable-next-line react-hooks/set-state-in-effect
      resetGuideState();
      return;
    }

    const stored = loadGuideAnswers();
    setStep(0);
    setNeedText(stored.needText ?? stored.categoryIntent ?? "");
    setContextDetails(stored.contextDetails ?? "");
    setValuePreference(stored.valuePreference ?? "balanced");
    setPriority(stored.priority ?? "");
    setBudgetNok(stored.budgetNok ? String(stored.budgetNok) : "");
    setSpecialRequirements(stored.specialRequirements ?? "");
  }, []);

  const contextMode = needText.trim()
    ? contextModeForNeedText(needText)
    : "worksite";

  const hasNeedType = needText.trim().length >= 2;
  const hasContextInput = contextDetails.trim().length >= 2;

  const canNext =
    (step === 0 && hasNeedType) ||
    (step === 1 && hasContextInput) ||
    step === 2;

  function handleStepSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canNext) return;

    if (step < steps.length - 1) {
      setStep((value) => value + 1);
      return;
    }

    persistAndGoToResults();
  }

  function handleEnterToContinue(
    event: KeyboardEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;

    event.preventDefault();
    event.currentTarget.form?.requestSubmit();
  }

  function canJumpToStep(index: number) {
    if (index <= step) return true;
    if (index === 0) return true;
    if (index === 1) return hasNeedType;
    if (index === 2) return hasNeedType && hasContextInput;
    return false;
  }

  function persistAndGoToResults() {
    const answers: GuideAnswers = {
      runId: crypto.randomUUID(),
      needText: needText.trim() || undefined,
      productIntentText: needText.trim() || undefined,
      contextMode,
      contextDetails: contextDetails.trim() || undefined,
      valuePreference,
      priority: priority || undefined,
      budgetNok: budgetNok ? Number(budgetNok) : undefined,
      specialRequirements: specialRequirements.trim() || undefined,
    };

    saveGuideAnswers(answers);
    router.push("/results");
  }

  return (
    <section className="mx-auto max-w-6xl text-slate-900">
      <p className="mb-1 text-sm font-semibold text-slate-800">Produktguide</p>
      <h1 className="text-3xl font-bold tracking-tight">Vi hjelper deg med å finne riktig utstyr</h1>
      <p className="mt-2 text-slate-600">
        Fortell oss hva du trenger. Du trenger ikke kunne produktnavn eller modell – vi finner
        produkter som kan passe.
      </p>

      <ol
        aria-label="Fremdrift"
        className="my-6 grid grid-cols-2 gap-2 rounded-xl bg-slate-200 p-2 text-center text-xs sm:grid-cols-4 sm:text-sm"
      >
        {steps.map((label, index) => (
          <li key={label}>
            <button
              type="button"
              aria-current={step === index ? "step" : undefined}
              disabled={!canJumpToStep(index)}
              onClick={() => setStep(index)}
              className={`w-full rounded-lg px-2 py-2 text-center transition ${
                step === index
                  ? "bg-slate-900 !text-white"
                  : "bg-white text-slate-900 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
              }`}
            >
              <span className="mx-auto mb-1 block text-base font-bold">{index < step ? "✓" : index + 1}</span>
              <span className="font-semibold">{label}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <form className="p-5 sm:p-8" onSubmit={handleStepSubmit}>
          {step === 0 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold">Hva trenger du hjelp med?</h2>
              <p className="text-sm text-slate-600">
                Beskriv gjerne hva du vil gjøre eller få til. Vi hjelper deg med å finne aktuelle
                produkter.
              </p>

              <textarea
                className={`${field} min-h-28`}
                placeholder="F.eks. Jeg vil ha bedre lys rundt bilen om vinteren"
                value={needText}
                onChange={(event) => setNeedText(event.target.value)}
                onKeyDown={handleEnterToContinue}
              />
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold">Fortell litt om bruken</h2>

              <label className="block text-sm font-medium">
                Hvor og hvordan skal du bruke produktet?
                <textarea
                  className={`${field} min-h-24`}
                  placeholder={
                    contextMode === "vehicle"
                      ? "F.eks. på en Toyota Hilux fra 2016, mest på mørke veier"
                      : contextMode === "equipment"
                        ? "F.eks. på verksted med støv og vibrasjoner"
                        : "F.eks. utendørs i regn og mørke"
                  }
                  value={contextDetails}
                  onChange={(event) => setContextDetails(event.target.value)}
                  onKeyDown={handleEnterToContinue}
                />
              </label>

              <label className="block text-sm font-medium">
                Må produktet passe sammen med noe du allerede har? (Valgfritt)
                <textarea
                  className={`${field} min-h-20`}
                  placeholder="F.eks. en kabel eller et feste du vil bruke videre"
                  value={specialRequirements}
                  onChange={(event) => setSpecialRequirements(event.target.value)}
                  onKeyDown={handleEnterToContinue}
                />
              </label>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold">Hva er viktig for deg?</h2>
              <div className="grid gap-3 sm:grid-cols-3">
                {valuePreferences.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setValuePreference(option.value)}
                    className={`rounded-lg border p-3 text-left ${
                      valuePreference === option.value
                        ? "border-slate-900 bg-slate-100"
                        : "border-slate-200"
                    }`}
                  >
                    <p className="font-semibold">{option.label}</p>
                    <p className="text-xs text-slate-600">{option.description}</p>
                  </button>
                ))}
              </div>

              <label className="block text-sm font-medium">
                Hva er viktigst for deg? (Valgfritt)
                <select
                  className={field}
                  value={priority}
                  onChange={(event) => setPriority(event.target.value as Priority)}
                  onKeyDown={handleEnterToContinue}
                >
                  <option value="">Ingen valgt</option>
                  {priorities.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-sm font-medium">
                Omtrentlig makspris (valgfritt)
                <input
                  className={field}
                  type="number"
                  min={0}
                  inputMode="numeric"
                  placeholder="F.eks. 5000"
                  value={budgetNok}
                  onChange={(event) => setBudgetNok(event.target.value)}
                  onKeyDown={handleEnterToContinue}
                />
              </label>

            </div>
          )}

          <div className="mt-6 flex gap-3">
            {step > 0 ? (
              <button type="button" className={secondary} onClick={() => setStep((value) => value - 1)}>
                Tilbake
              </button>
            ) : null}

            {step < steps.length - 1 ? (
              <button type="submit" className={`${primary} ml-auto`} disabled={!canNext}>
                Neste
              </button>
            ) : (
              <button type="submit" className={`${primary} ml-auto`}>
                Se forslagene mine
              </button>
            )}
          </div>
        </form>

        <aside className="min-w-0 border-t border-slate-200 bg-slate-50 p-5 sm:p-8 md:border-l md:border-t-0">
          <h2 className="text-lg font-bold">Dette har vi forstått</h2>
          <dl className="mt-3 space-y-3 break-words text-sm">
            <div>
              <dt className="font-semibold">Du ser etter</dt>
              <dd>{needText || "–"}</dd>
            </div>
            <div>
              <dt className="font-semibold">Bruk</dt>
              <dd>{contextDetails || "–"}</dd>
            </div>
            <div>
              <dt className="font-semibold">Skal passe sammen med</dt>
              <dd>{specialRequirements || "–"}</dd>
            </div>
            <div>
              <dt className="font-semibold">Du prioriterer</dt>
              <dd>{valuePreferences.find((item) => item.value === valuePreference)?.label ?? "–"}</dd>
            </div>
          </dl>

          <div className="mt-6 border-t border-slate-200 pt-5 text-xs text-slate-500">
            Vi bruker svarene dine til å finne forslag. Sjekk alltid at produktet passer til
            kjøretøyet eller utstyret ditt før du bestiller.
          </div>
        </aside>
      </div>

      <div className="mt-4">
        <Link href="/products" className="text-sm font-semibold text-slate-700 underline">
          Eller se alle produktene
        </Link>
      </div>

      <aside className="mt-6 flex flex-col gap-3 rounded-xl border border-[#b51218] bg-[#d71920] p-5 text-white sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-bold">Trenger du hjelp med montering?</h2>
          <p className="mt-1 text-sm text-white">
            JDD Utstyrs YouTube-kanal har monteringsvideoer og praktiske hjelpetips.
          </p>
        </div>
        <a
          href="https://www.youtube.com/@JDDutstyr"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-md bg-white px-4 py-2 text-sm font-bold !text-black hover:bg-slate-100"
        >
          Se JDD Utstyr på YouTube
        </a>
      </aside>
    </section>
  );
}
