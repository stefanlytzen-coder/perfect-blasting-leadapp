"use client";

import { FormEvent, useRef, useState } from "react";
import Image from "next/image";
import { Topbar } from "@/components/Topbar";
import { FAQ } from "@/components/FAQ";
import { CheckIcon, PhoneIcon, StarIcon } from "@/components/icons";

type FormValues = {
  name: string;
  phone: string;
  service: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const SERVICE_OPTIONS = [
  "Sandblæsning",
  "Højtryksvask",
  "Lakering",
  "Imprægnering",
  "Algebehandling",
] as const;

const TRUST_ITEMS = [
  {
    title: "200+ glade kunder",
    text: "Dokumenteret kvalitet og høj kundetilfredshed.",
    icon: "star",
  },
  {
    title: "Svar indenfor 24 timer",
    text: "Hurtig kontakt og realistisk vurdering af din opgave.",
    icon: "clock",
  },
  {
    title: "100% uforpligtende tilbud",
    text: "Du får en klar pris og anbefaling uden binding.",
    icon: "check",
  },
  {
    title: "Gratis overfladevurdering",
    text: "Vi vurderer metode ud fra materiale og ønsket finish.",
    icon: "surface",
  },
] as const;

const PHONE_PLACEHOLDER = "+45XXXXXXXX"; // TODO: Replace with real phone number.
const PHONE_PLACEHOLDER_PRETTY = "+45 XX XX XX XX"; // TODO: Replace with real phone number.

const SERVICE_CARDS = [
  {
    title: "Sandblæsning",
    bullets: [
      "Fjerner rust, maling og belægninger effektivt",
      "Tør eller våd metode tilpasset overfladen",
      "Klar til efterbehandling med holdbart resultat",
    ],
  },
  {
    title: "Højtryksvask",
    bullets: [
      "Rens af fliser, facade og tag",
      "Skånsomt tryk uden unødig slid",
      "Synligt løft med det samme",
    ],
  },
  {
    title: "Lakering",
    bullets: [
      "Professionel finish i ønsket farve",
      "Holdbar beskyttelse mod slid og vejr",
      "Ensartet resultat på hele emnet",
    ],
  },
  {
    title: "Imprægnering",
    bullets: [
      "Afviser vand, snavs og algevækst",
      "Forlænger levetid på behandlet overflade",
      "Ideel efter rensning",
    ],
  },
  {
    title: "Algebehandling",
    bullets: [
      "Bekæmper alger på facade og tag",
      "Skånsom behandling af overfladen",
      "Mindsker fremtidig belægning",
    ],
  },
] as const;

const WHY_US_ITEMS = [
  "Professionelt resultat hver gang",
  "Erfarne specialister med fokus på kvalitet",
  "Konkurrencedygtige priser uden skjulte gebyrer",
  "Fleksible løsninger til både private og erhverv",
] as const;

const PROCESS_STEPS = [
  {
    title: "Udfyld formularen",
    text: "Beskriv kort opgaven og vælg den service, du ønsker tilbud på.",
  },
  {
    title: "Vi kontakter dig indenfor 24t",
    text: "Vi gennemgår dine oplysninger og ringer eller skriver med afklaring.",
  },
  {
    title: "Modtag dit tilbud",
    text: "Du får et klart og uforpligtende tilbud med næste skridt.",
  },
] as const;

const TESTIMONIALS = [
  {
    quote:
      "Hurtig kontakt, tydelig pris og et virkelig flot resultat på vores facade.",
    name: "Mette, Vejle",
    project: "Facadebehandling",
  },
  {
    quote:
      "Sandblæsningen gav nyt liv til stålkonstruktionen. Meget professionelt forløb.",
    name: "Jesper, Kolding",
    project: "Sandblæsning af stål",
  },
  {
    quote:
      "Vi fik både rens og imprægnering. God rådgivning og høj kvalitet hele vejen.",
    name: "Lars, Esbjerg",
    project: "Fliserens + imprægnering",
  },
] as const;

const GALLERY_ITEMS = [
  "Terrassefliser",
  "Stålkonstruktion",
  "Facadeparti",
  "Industrikomponent",
] as const;

const PROOF_IMAGE_SRC = "/proof/5-before.jpg";

function TrustIcon({ type }: { type: (typeof TRUST_ITEMS)[number]["icon"] }) {
  if (type === "star") {
    return (
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--brand-light)] text-[var(--brandDark)]">
        <StarIcon className="h-4 w-4" />
      </span>
    );
  }

  if (type === "clock") {
    return (
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--brand-light)] text-[var(--brandDark)]">
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 3" />
        </svg>
      </span>
    );
  }

  if (type === "surface") {
    return (
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--brand-light)] text-[var(--brandDark)]">
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M4 12h16M12 4v16" />
        </svg>
      </span>
    );
  }

  return (
    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--brand-light)] text-[var(--brandDark)]">
      <CheckIcon className="h-5 w-5" />
    </span>
  );
}

function isValidPhone(phone: string): boolean {
  const trimmed = phone.trim();
  if (!/^[+]?[\d\s().-]{8,}$/.test(trimmed)) return false;
  return trimmed.replace(/\D/g, "").length >= 8;
}

export function LandingTestClientPage() {
  const formRef = useRef<HTMLElement>(null);

  const [values, setValues] = useState<FormValues>({
    name: "",
    phone: "",
    service: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      return { ...prev, [field]: undefined };
    });
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!values.name.trim()) {
      nextErrors.name = "Indtast dit navn.";
    }

    if (!values.phone.trim()) {
      nextErrors.phone = "Indtast telefonnummer.";
    } else if (!isValidPhone(values.phone)) {
      nextErrors.phone = "Indtast et gyldigt telefonnummer.";
    }

    if (!values.service) {
      nextErrors.service = "Vælg en service.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) return;
    setSubmitError("");

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...values,
          source: "landing-test",
          timestamp: new Date().toISOString(),
        }),
      });

      const result: unknown = await response.json();
      const ok =
        response.ok &&
        typeof result === "object" &&
        result !== null &&
        "ok" in result &&
        Boolean(result.ok);

      if (!ok) {
        throw new Error("Submit failed");
      }

      setIsSuccess(true);
    } catch {
      setSubmitError("Noget gik galt – prøv igen.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen text-[var(--text)]">
      <Topbar onGetQuote={scrollToForm} />

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-8 sm:gap-14 sm:px-6 sm:pb-20 sm:pt-12">
        <section className="rounded-3xl border border-[var(--border)] bg-white/90 p-6 shadow-[var(--shadow)] sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--brandDark)]">
                Professionel Overfladebehandling
              </p>
              <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
                Få et tilbud på 2 minutter
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                Professionel sandblæsning og overfladebehandling. Udfyld
                formularen – vi svarer indenfor 24 timer. Helt uforpligtende.
              </p>

              <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={scrollToForm}
                >
                  Få tilbud
                </button>
                <a href={`tel:${PHONE_PLACEHOLDER}`} className="btn btn-secondary">
                  <PhoneIcon />
                  Ring nu
                </a>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[var(--muted)]">
                <span>24t svar</span>
                <span>•</span>
                <span>5★ anmeldelser</span>
                <span>•</span>
                <span>10+ års erfaring</span>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-gradient-to-br from-white to-[var(--brand-light)] p-4 shadow-[var(--shadow-sm)] sm:p-5">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-[var(--border)] bg-white p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
                    Før
                  </p>
                  <Image
                    src={PROOF_IMAGE_SRC}
                    alt="Før billede af overfladebehandling"
                    width={900}
                    height={600}
                    className="mt-3 h-32 w-full rounded-lg object-cover"
                  />
                </div>
                <div className="rounded-xl border border-[var(--brand-border)] bg-white p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brandDark)]">
                    Efter
                  </p>
                  <Image
                    src={PROOF_IMAGE_SRC}
                    alt="Efter billede af overfladebehandling"
                    width={900}
                    height={600}
                    className="mt-3 h-32 w-full rounded-lg object-cover"
                  />
                </div>
              </div>
              <p className="mt-4 text-sm text-[var(--muted)]">
                Visuel dokumentation af kvalitet fra virkelige projekter.
              </p>
            </div>
          </div>
        </section>

        <section aria-label="Tillidssignaler">
          <div className="mb-4 flex items-end justify-between">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Tillid fra første kontakt
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {TRUST_ITEMS.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-[var(--border)] bg-white p-5 shadow-[var(--shadow-sm)]"
              >
                <TrustIcon type={item.icon} />
                <h3 className="mt-4 text-base font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="services-heading">
          <h2
            id="services-heading"
            className="text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            Vores services
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {SERVICE_CARDS.map((card) => (
              <article
                key={card.title}
                className="rounded-2xl border border-[var(--border)] bg-white p-5 shadow-[var(--shadow-sm)]"
              >
                <div className="mb-4 h-28 rounded-lg bg-[linear-gradient(135deg,#EEF2F7,#DDE5EE)]" />
                <h3 className="text-lg font-semibold">{card.title}</h3>
                <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
                  {card.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <CheckIcon className="mt-[2px] h-4 w-4 flex-none text-[var(--brandDark)]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="mt-4 text-sm font-semibold text-[var(--brandDark)] hover:underline"
                >
                  Læs mere
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-5 rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[var(--shadow)] lg:grid-cols-[1.1fr_0.9fr] lg:items-center sm:p-8">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Hvorfor vælge os
            </h2>
            <ul className="mt-5 space-y-3">
              {WHY_US_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[var(--text)]">
                  <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--brand-light)] text-[var(--brandDark)]">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm leading-relaxed sm:text-base">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[linear-gradient(135deg,#E9EEF4,#DCE6F1)] p-5">
            <div className="h-48 rounded-xl bg-[linear-gradient(135deg,#CED8E5,#AFC2DA)]" />
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-white/80 p-3">
                <p className="text-xs text-[var(--muted)]">Projekter</p>
                <p className="text-xl font-semibold">500+</p>
              </div>
              <div className="rounded-lg bg-white/80 p-3">
                <p className="text-xs text-[var(--muted)]">År i branchen</p>
                <p className="text-xl font-semibold">10+</p>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="process-heading">
          <h2
            id="process-heading"
            className="text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            Sådan fungerer det
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {PROCESS_STEPS.map((step, index) => (
              <article
                key={step.title}
                className="rounded-2xl border border-[var(--border)] bg-white p-5 shadow-[var(--shadow-sm)]"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--brand)] text-base font-semibold text-white">
                  {index + 1}
                </div>
                <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  {step.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="testimonial-heading">
          <h2
            id="testimonial-heading"
            className="text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            Det siger kunderne
          </h2>
          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.name}
                className="rounded-2xl border border-[var(--border)] bg-white p-5 shadow-[var(--shadow-sm)]"
              >
                <div className="mb-3 flex gap-1 text-[#EAB308]">
                  <StarIcon className="h-4 w-4" />
                  <StarIcon className="h-4 w-4" />
                  <StarIcon className="h-4 w-4" />
                  <StarIcon className="h-4 w-4" />
                  <StarIcon className="h-4 w-4" />
                </div>
                <p className="text-sm leading-relaxed text-[var(--text)]">
                  “{item.quote}”
                </p>
                <p className="mt-4 text-sm font-semibold">{item.name}</p>
                <p className="text-xs text-[var(--muted)]">{item.project}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="gallery-heading">
          <h2
            id="gallery-heading"
            className="text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            Før / efter resultater
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {GALLERY_ITEMS.map((item) => (
              <article
                key={item}
                className="rounded-2xl border border-[var(--border)] bg-white p-4 shadow-[var(--shadow-sm)]"
              >
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
                      Før
                    </p>
                    <Image
                      src={PROOF_IMAGE_SRC}
                      alt={`${item} før`}
                      width={900}
                      height={600}
                      className="mt-2 h-28 w-full rounded-lg object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brandDark)]">
                      Efter
                    </p>
                    <Image
                      src={PROOF_IMAGE_SRC}
                      alt={`${item} efter`}
                      width={900}
                      height={600}
                      className="mt-2 h-28 w-full rounded-lg object-cover"
                    />
                  </div>
                </div>
                <p className="mt-3 text-sm font-medium">{item}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="lead-form"
          ref={formRef}
          className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[var(--shadow)] sm:p-8"
        >
          <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Fortæl kort om opgaven
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                Vi vurderer opgaven og vender tilbage med et uforpligtende tilbud.
              </p>

              {isSuccess ? (
                <p className="mt-6 rounded-xl border border-[var(--brand-border)] bg-[var(--brand-light)] px-4 py-3 text-sm font-medium text-[var(--brandDark)] sm:text-base">
                  Tak! Vi vender tilbage indenfor 24 timer.
                </p>
              ) : (
                <form className="mt-6 space-y-5" onSubmit={handleSubmit} noValidate>
                  <div className="form-field">
                    <label className="form-label" htmlFor="name">
                      Navn<span className="form-required">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      className="form-input"
                      autoComplete="name"
                      value={values.name}
                      onChange={(event) =>
                        handleFieldChange("name", event.target.value)
                      }
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name && <p className="form-error">{errors.name}</p>}
                  </div>

                  <div className="form-field">
                    <label className="form-label" htmlFor="phone">
                      Telefon<span className="form-required">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      className="form-input"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={(event) =>
                        handleFieldChange("phone", event.target.value)
                      }
                      aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone && <p className="form-error">{errors.phone}</p>}
                  </div>

                  <div className="form-field">
                    <label className="form-label" htmlFor="service">
                      Service<span className="form-required">*</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      className="form-select"
                      value={values.service}
                      onChange={(event) =>
                        handleFieldChange("service", event.target.value)
                      }
                      aria-invalid={Boolean(errors.service)}
                    >
                      <option value="">Vælg service</option>
                      {SERVICE_OPTIONS.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                    {errors.service && <p className="form-error">{errors.service}</p>}
                  </div>

                  <div className="form-field">
                    <label className="form-label" htmlFor="message">
                      Besked
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      className="form-textarea"
                      placeholder="Valgfrit: Skriv lidt om opgaven"
                      value={values.message}
                      onChange={(event) =>
                        handleFieldChange("message", event.target.value)
                      }
                    />
                  </div>

                  {submitError && (
                    <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                      {submitError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="btn btn-primary w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Sender..." : "Send forespørgsel"}
                  </button>

                  <p className="text-xs text-[var(--muted)]">
                    Dine oplysninger behandles fortroligt.
                  </p>
                </form>
              )}
            </div>

            <aside className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5">
              <h3 className="text-lg font-semibold">Hvad sker der nu?</h3>
              <ol className="mt-4 space-y-3 text-sm text-[var(--muted)]">
                <li className="flex gap-3">
                  <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--brand)] text-xs font-semibold text-white">
                    1
                  </span>
                  <span>Vi læser din forespørgsel og vurderer opgaven.</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--brand)] text-xs font-semibold text-white">
                    2
                  </span>
                  <span>Du bliver kontaktet indenfor 24 timer.</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--brand)] text-xs font-semibold text-white">
                    3
                  </span>
                  <span>Du modtager et klart, uforpligtende tilbud.</span>
                </li>
              </ol>

              <div className="mt-5 rounded-xl border border-[var(--brand-border)] bg-white p-4">
                <p className="text-sm font-semibold">Kontakt direkte</p>
                <a
                  href={`tel:${PHONE_PLACEHOLDER}`}
                  className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-[var(--brandDark)] hover:underline"
                >
                  <PhoneIcon />
                  {PHONE_PLACEHOLDER_PRETTY}
                </a>
                <p className="mt-2 text-xs text-[var(--muted)]">
                  Man-fre: 08:00-17:00
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-[var(--border)] bg-white p-4">
                <p className="text-sm font-semibold">Tillid og kvalitet</p>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  5-stjernede anmeldelser • Svar indenfor 24 timer • Uforpligtende
                  tilbud
                </p>
              </div>
            </aside>
          </div>
        </section>

        <FAQ />

        <section className="rounded-3xl border border-[var(--border)] bg-white p-6 text-center shadow-[var(--shadow-sm)] sm:p-10">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Klar til at komme i gang?
          </h2>
          <p className="mt-3 text-sm text-[var(--muted)] sm:text-base">
            Få et gratis og uforpligtende tilbud på din opgave.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button type="button" className="btn btn-primary" onClick={scrollToForm}>
              Få dit gratis tilbud
            </button>
            <a href={`tel:${PHONE_PLACEHOLDER}`} className="btn btn-secondary">
              Ring nu
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
