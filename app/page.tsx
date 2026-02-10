"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { Topbar } from "@/components/Topbar";
import { ServiceGrid } from "@/components/ServiceGrid";
import { ServicePanel } from "@/components/ServicePanel";
import { FAQ } from "@/components/FAQ";
import { services, Service, getServiceBySlug, businessInfo } from "@/src/data/services";
import { getUtmParams, UtmParams } from "@/src/utils/getUtmParams";

// ============================================
// IMAGE DATA — Edit these arrays to add/replace images
// ============================================

// Before/After proof images
// Drop files in: /public/proof/
// Naming: 1-before.jpg, 1-after.jpg, 2-before.jpg, 2-after.jpg, etc.
const PROOF_IMAGES = [
  { before: "/proof/1-before.jpg", after: "/proof/1-after.jpg", label: "Sandblæsning" },
  { before: "/proof/2-before.jpg", after: "/proof/2-after.jpg", label: "Højtryksvask" },
  { before: "/proof/3-before.jpg", after: "/proof/3-after.jpg", label: "Lakering" },
  { before: "/proof/4-before.jpg", after: "/proof/4-after.jpg", label: "Fliserens" },
  { before: "/proof/5-before.jpg", after: "/proof/5-after.jpg", label: "Algebehandling" },
  { before: "/proof/6-before.jpg", after: "/proof/6-after.jpg", label: "Facade" },
];

// Client logos (optional — section hides if empty)
// Drop files in: /public/clients/
const CLIENT_LOGOS: { src: string; alt: string }[] = [
  // { src: "/clients/logo-1.svg", alt: "Kunde 1" },
  // { src: "/clients/logo-2.svg", alt: "Kunde 2" },
];

// ============================================
// TESTIMONIALS DATA
// ============================================
const TESTIMONIALS = [
  {
    text: "Grundig kommunikation, flot finish og et resultat der holder.",
    name: "Henrik",
    city: "Esbjerg",
  },
  {
    text: "De tilpassede metoden til vores overflade. Flot finish og hurtigt svar.",
    name: "Jonas",
    city: "Kolding",
  },
  {
    text: "Nemt at få pris og plan. Professionelt hele vejen.",
    name: "Sara",
    city: "Fredericia",
  },
];

// ============================================
// PROCESS STEPS
// ============================================
const PROCESS_STEPS = [
  {
    num: "1",
    title: "Beskriv opgaven",
    desc: "Fortæl os hvad der skal laves, og send gerne et billede.",
  },
  {
    num: "2",
    title: "Vi vurderer",
    desc: "Vi kigger på opgaven og vælger den rigtige metode.",
  },
  {
    num: "3",
    title: "Pris og næste skridt",
    desc: "Du får et klart tilbud — uden forpligtelse.",
  },
];

// ============================================
// TRUST ITEMS
// ============================================
const TRUST_ITEMS = [
  { icon: "stars", label: "5-stjernede anmeldelser" },
  { icon: "clock", label: "Svar indenfor 24 timer" },
  { icon: "check", label: "Uforpligtende tilbud" },
  { icon: "surface", label: "Vurderes efter overflade" },
];

// ============================================
// COMPONENTS
// ============================================

function TrustIcon({ type }: { type: string }) {
  switch (type) {
    case "stars":
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 1L12.39 6.26L18 7.27L14 11.14L14.76 17L10 14.27L5.24 17L6 11.14L2 7.27L7.61 6.26L10 1Z" fill="#FFB800" />
        </svg>
      );
    case "clock":
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10 5V10L13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "check":
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
          <path d="M6 10L9 13L14 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "surface":
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <rect x="3" y="3" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M3 10H17M10 3V17" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    default:
      return null;
  }
}

function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="#FFB800">
      <path d="M7 0L8.67 4.38L13.3 5.08L9.8 8.48L10.64 13.08L7 11.08L3.36 13.08L4.2 8.48L0.7 5.08L5.33 4.38L7 0Z" />
    </svg>
  );
}

function ProofImage({ src, label }: { src: string; label: string }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="proof-placeholder">
        <span>Billede kommer</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={label}
      width={400}
      height={300}
      className="proof-img"
      onError={() => setHasError(true)}
    />
  );
}

function ProofCard({ item, onClick }: { item: typeof PROOF_IMAGES[0]; onClick: () => void }) {
  return (
    <button type="button" className="proof-card" onClick={onClick}>
      <div className="proof-card__images">
        <div className="proof-card__image">
          <span className="proof-chip">Før</span>
          <ProofImage src={item.before} label={`${item.label} før`} />
        </div>
        <div className="proof-card__image">
          <span className="proof-chip proof-chip--after">Efter</span>
          <ProofImage src={item.after} label={`${item.label} efter`} />
        </div>
      </div>
      <span className="proof-card__label">{item.label}</span>
    </button>
  );
}

function Lightbox({
  item,
  onClose,
}: {
  item: typeof PROOF_IMAGES[0] | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!item) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div className="lightbox" onClick={onClose}>
      <div className="lightbox__content" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="lightbox__close" onClick={onClose} aria-label="Luk">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
        <div className="lightbox__images">
          <div className="lightbox__image-wrap">
            <span className="proof-chip proof-chip--lg">Før</span>
            <ProofImage src={item.before} label={`${item.label} før`} />
          </div>
          <div className="lightbox__image-wrap">
            <span className="proof-chip proof-chip--lg proof-chip--after">Efter</span>
            <ProofImage src={item.after} label={`${item.label} efter`} />
          </div>
        </div>
        <p className="lightbox__label">{item.label}</p>
      </div>
    </div>
  );
}

// ============================================
// MAIN CONTENT
// ============================================
function HomeContent() {
  const searchParams = useSearchParams();
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [initialLoad, setInitialLoad] = useState(true);
  const [utm, setUtm] = useState<UtmParams>({ source: "direct" });
  const [lightboxItem, setLightboxItem] = useState<typeof PROOF_IMAGES[0] | null>(null);

  useEffect(() => {
    setUtm(getUtmParams());
  }, []);

  useEffect(() => {
    if (!initialLoad) return;

    const serviceSlug = searchParams.get("service");
    if (serviceSlug) {
      const service = getServiceBySlug(serviceSlug);
      if (service) {
        const timer = setTimeout(() => {
          setSelectedService(service);
          setPanelOpen(true);
        }, 120);
        return () => clearTimeout(timer);
      }
    }
    setInitialLoad(false);
  }, [searchParams, initialLoad]);

  const updateURL = useCallback((serviceSlug: string | null) => {
    const url = new URL(window.location.href);
    if (serviceSlug) {
      url.searchParams.set("service", serviceSlug);
    } else {
      url.searchParams.delete("service");
    }
    window.history.replaceState({}, "", url.toString());
  }, []);

  const handleSelectService = useCallback(
    (service: Service) => {
      setSelectedService(service);
      setPanelOpen(true);
      updateURL(service.slug);
      setInitialLoad(false);
    },
    [updateURL]
  );

  const handleClosePanel = useCallback(() => {
    setPanelOpen(false);
    updateURL(null);
  }, [updateURL]);

  const handleGetQuote = useCallback(() => {
    handleSelectService(services[0]);
  }, [handleSelectService]);

  return (
    <>
      <Topbar onGetQuote={handleGetQuote} />

      {/* Trust Stripe */}
      <div className="trust-strip">
        <div className="trust-strip__inner">
          {TRUST_ITEMS.map((item, i) => (
            <div key={i} className="trust-strip__item">
              <TrustIcon type={item.icon} />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      <main>
        {/* Hero */}
        <section className="hero">
          <h1 className="hero-title">Professionel overfladebehandling</h1>
          <p className="hero-subtitle">
            Få et uforpligtende tilbud på sandblæsning, højtryksvask, lakering og mere.
          </p>
        </section>

        {/* Services */}
        <div className="main-content">
          <section className="page-section" aria-labelledby="services-heading">
            <div className="section-intro">
              <h2 id="services-heading" className="section-heading">Vælg en service</h2>
              <p className="section-desc">
                Vælg det, der passer til opgaven — du får en klar anbefaling og en pris, du kan regne med.
              </p>
            </div>
            <ServiceGrid services={services} onSelectService={handleSelectService} />
          </section>

          {/* Proof Gallery */}
          {PROOF_IMAGES.length > 0 && (
            <section className="page-section" aria-labelledby="proof-heading">
              <div className="section-intro">
                <h2 id="proof-heading" className="section-heading">Dokumentation</h2>
                <p className="section-desc">
                  Se forskellen. Vi arbejder rent, præcist og med respekt for underlaget.
                </p>
              </div>
              <div className="proof-grid">
                {PROOF_IMAGES.map((item, i) => (
                  <ProofCard key={i} item={item} onClick={() => setLightboxItem(item)} />
                ))}
              </div>
            </section>
          )}

          {/* Testimonials */}
          <section className="page-section" aria-labelledby="testimonials-heading">
            <div className="section-intro">
              <h2 id="testimonials-heading" className="section-heading">Anmeldelser</h2>
              <p className="section-desc">
                Grundig kommunikation, flot finish og et resultat der holder.
              </p>
            </div>
            <div className="testimonials-grid">
              {TESTIMONIALS.map((t, i) => (
                <div key={i} className="testimonial-card">
                  <div className="testimonial-stars">
                    <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
                  </div>
                  <p className="testimonial-text">&ldquo;{t.text}&rdquo;</p>
                  <p className="testimonial-author">{t.name}, {t.city}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Process Steps */}
          <section className="page-section" aria-labelledby="process-heading">
            <div className="section-intro">
              <h2 id="process-heading" className="section-heading">Sådan foregår det</h2>
              <p className="section-desc">
                Tre enkle trin — ingen bøvl. Du beskriver opgaven, vi vurderer, og du får et tilbud.
              </p>
            </div>
            <div className="process-grid">
              {PROCESS_STEPS.map((step, i) => (
                <div key={i} className="process-step">
                  <span className="process-num">{step.num}</span>
                  <h3 className="process-title">{step.title}</h3>
                  <p className="process-desc">{step.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <FAQ />

          {/* Client Logos (only if array is not empty) */}
          {CLIENT_LOGOS.length > 0 && (
            <section className="page-section">
              <div className="client-logos">
                {CLIENT_LOGOS.map((logo, i) => (
                  <Image key={i} src={logo.src} alt={logo.alt} width={120} height={40} className="client-logo" />
                ))}
              </div>
            </section>
          )}

          {/* Final CTA */}
          <section className="final-cta">
            <p className="final-cta__text">Klar til at komme i gang?</p>
            <button type="button" className="btn btn-primary" onClick={handleGetQuote}>
              Få et uforpligtende tilbud
            </button>
          </section>
        </div>
      </main>

      {/* Panel */}
      <ServicePanel
        service={selectedService}
        isOpen={panelOpen}
        onClose={handleClosePanel}
        utm={utm}
      />

      {/* Lightbox */}
      <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </>
  );
}

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: businessInfo.name,
    telephone: businessInfo.telephone,
    email: businessInfo.email,
    url: businessInfo.url,
    address: {
      "@type": "PostalAddress",
      streetAddress: businessInfo.address.streetAddress,
      postalCode: businessInfo.address.postalCode,
      addressLocality: businessInfo.address.addressLocality,
      addressCountry: businessInfo.address.addressCountry,
    },
    areaServed: businessInfo.areaServed,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5",
      reviewCount: "12",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: services.map((service, index) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.seoDescription,
        },
        position: index + 1,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Suspense fallback={null}>
        <HomeContent />
      </Suspense>
    </>
  );
}
