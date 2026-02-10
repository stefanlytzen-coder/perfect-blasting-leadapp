"use client";

import { useState, useCallback } from "react";

const FAQ_ITEMS = [
  {
    q: "Hvordan fastsættes prisen?",
    a: "Typisk ud fra ca. m², overfladetype og adgangsforhold. Du får altid et uforpligtende tilbud først.",
  },
  {
    q: "Hvor hurtigt får jeg svar?",
    a: "Vi svarer som regel indenfor 24 timer på hverdage.",
  },
  {
    q: "Skal jeg forberede noget?",
    a: "Fortæl os kort om opgaven og send gerne et billede. Vi guider dig, hvis noget bør dækkes af.",
  },
  {
    q: "Kan I arbejde udendørs i al slags vejr?",
    a: "Vi planlægger efter forholdene. Ved regn eller frost kan vi foreslå en alternativ løsning eller tidspunkt.",
  },
  {
    q: "Kan man kombinere flere services?",
    a: "Ja — mange vælger fx rens + imprægnering eller sandblæsning + lakering for et samlet, holdbart resultat.",
  },
];

function ChevronIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 6L8 10L12 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

function FAQItem({ question, answer, isOpen, onToggle }: FAQItemProps) {
  return (
    <div className={`faq-card ${isOpen ? "faq-card--open" : ""}`}>
      <button
        type="button"
        className="faq-card__trigger"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className="faq-card__question">{question}</span>
        <span className="faq-card__icon">
          <ChevronIcon />
        </span>
      </button>
      <div className="faq-card__content">
        <div className="faq-card__answer">
          <p>{answer}</p>
        </div>
      </div>
    </div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = useCallback((index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  }, []);

  return (
    <section className="faq-section" aria-labelledby="faq-heading">
      <div className="faq-section__header">
        <span className="faq-section__eyebrow">FAQ</span>
        <h2 id="faq-heading" className="faq-section__title">
          Spørgsmål &amp; svar
        </h2>
        <p className="faq-section__desc">
          Her er de mest almindelige spørgsmål, før man går i gang.
        </p>
      </div>
      <div className="faq-section__list">
        {FAQ_ITEMS.map((item, i) => (
          <FAQItem
            key={i}
            question={item.q}
            answer={item.a}
            isOpen={openIndex === i}
            onToggle={() => handleToggle(i)}
          />
        ))}
      </div>
    </section>
  );
}

export default FAQ;
