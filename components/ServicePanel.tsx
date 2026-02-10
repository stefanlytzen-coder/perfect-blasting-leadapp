"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { Service } from "@/src/data/services";
import { UtmParams } from "@/src/utils/getUtmParams";
import { CloseIcon, PhoneIcon, StarIcon, ChevronLeftIcon } from "./icons";
import { FormRenderer } from "./FormRenderer";
import { SuccessView } from "./SuccessView";

interface ServicePanelProps {
  service: Service | null;
  isOpen: boolean;
  onClose: () => void;
  utm: UtmParams;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function validateEmail(email: string): boolean {
  if (!email) return true; // Optional
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function ServicePanel({ service, isOpen, onClose, utm }: ServicePanelProps) {
  const panelRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const scrollYRef = useRef(0);

  const [currentStep, setCurrentStep] = useState(1);
  const [formValues, setFormValues] = useState<Record<string, string | boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Reset form when service changes
  useEffect(() => {
    if (service) {
      setCurrentStep(1);
      setFormValues({});
      setErrors({});
      setIsSubmitting(false);
      setIsSuccess(false);
    }
  }, [service?.slug]);

  // Scroll lock
  useEffect(() => {
    if (isOpen) {
      scrollYRef.current = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollYRef.current}px`;
      document.body.style.left = "0";
      document.body.style.right = "0";
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.overflow = "";
      window.scrollTo(0, scrollYRef.current);
    }

    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Focus close button when panel opens
  useEffect(() => {
    if (isOpen && closeButtonRef.current) {
      const timer = setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // ESC key closes panel
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Focus trap
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key !== "Tab" || !panelRef.current) return;

    const focusableElements = panelRef.current.querySelectorAll(
      FOCUSABLE_SELECTOR
    ) as NodeListOf<HTMLElement>;

    if (focusableElements.length === 0) return;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      }
    } else {
      if (document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    }
  }, []);

  const handleChange = useCallback((name: string, value: string | boolean) => {
    setFormValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }, []);

  const getCurrentFields = useCallback(() => {
    if (!service) return [];
    const step = `step${currentStep}` as keyof typeof service.formSchema;
    return service.formSchema[step] || [];
  }, [service, currentStep]);

  const validateStep = useCallback((): boolean => {
    const fields = getCurrentFields();
    const newErrors: Record<string, string> = {};

    for (const field of fields) {
      const value = formValues[field.name];

      if (field.required) {
        if (field.type === "checkbox") {
          if (!value) {
            newErrors[field.name] = "Dette felt er påkrævet";
          }
        } else {
          if (!value || (typeof value === "string" && !value.trim())) {
            newErrors[field.name] = "Dette felt er påkrævet";
          }
        }
      }

      if (field.type === "email" && value && typeof value === "string") {
        if (!validateEmail(value)) {
          newErrors[field.name] = "Ugyldig email adresse";
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formValues, getCurrentFields]);

  const handleNext = useCallback(() => {
    if (validateStep()) {
      setCurrentStep((prev) => Math.min(prev + 1, 3));
    }
  }, [validateStep]);

  const handleBack = useCallback(() => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!validateStep() || !service) return;

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceSlug: service.slug,
          answers: formValues,
          timestamp: new Date().toISOString(),
          utm,
        }),
      });

      const data = await response.json();

      if (data.ok) {
        setIsSuccess(true);
      } else {
        setErrors({ _form: data.error || "Der opstod en fejl" });
      }
    } catch {
      setErrors({ _form: "Der opstod en fejl. Prøv igen." });
    } finally {
      setIsSubmitting(false);
    }
  }, [validateStep, service, formValues, utm]);

  const handleReset = useCallback(() => {
    setCurrentStep(1);
    setFormValues({});
    setErrors({});
    setIsSubmitting(false);
    setIsSuccess(false);
    onClose();
  }, [onClose]);

  const stepTitles = ["Opgavebeskrivelse", "Lokation & tidspunkt", "Kontaktinfo"];

  return (
    <>
      {/* Backdrop */}
      <div
        className={`panel-backdrop ${isOpen ? "open" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <aside
        ref={panelRef}
        className={`service-panel ${isOpen ? "open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={service?.title ?? "Service panel"}
        aria-hidden={!isOpen}
        onKeyDown={handleKeyDown}
      >
        {/* Mobile handle */}
        <div className="panel-handle" aria-hidden="true" />

        {/* Header */}
        <header className="panel-header">
          <h2 className="panel-title">{service?.title ?? "Service"}</h2>
          <button
            ref={closeButtonRef}
            type="button"
            className="panel-close"
            onClick={onClose}
            aria-label="Luk panel"
            tabIndex={isOpen ? 0 : -1}
          >
            <CloseIcon />
          </button>
        </header>

        {isSuccess ? (
          <div className="panel-content">
            <SuccessView onReset={handleReset} />
          </div>
        ) : (
          <>
            {/* Content */}
            <div className="panel-content">
              {/* Intro section - only on step 1 */}
              {currentStep === 1 && service && (
                <>
                  {/* Mini-proof badge */}
                  <div className="proof-badge">
                    <StarIcon />
                    <StarIcon />
                    <StarIcon />
                    <StarIcon />
                    <StarIcon />
                    <span>5-stjernede anmeldelser</span>
                  </div>

                  {/* Panel intro */}
                  <p className="panel-intro">{service.panelIntro}</p>

                  {/* Panel benefits */}
                  <ul className="panel-bullets">
                    {service.panelBullets.map((bullet, index) => (
                      <li key={index}>{bullet}</li>
                    ))}
                  </ul>

                  {/* Process section */}
                  <div className="panel-process">
                    <h3 className="panel-process__title">Sådan foregår det</h3>
                    <ol className="panel-process__list">
                      {service.panelProcess.map((step, index) => (
                        <li key={index}>{step}</li>
                      ))}
                    </ol>
                  </div>

                  {/* Trust line */}
                  <p className="panel-trust">{service.trustLine}</p>
                </>
              )}

              {/* Stepper */}
              <div className="stepper">
                <div className="stepper-header">
                  <span className="stepper-step">Trin {currentStep} af 3</span>
                  <span className="stepper-title">{stepTitles[currentStep - 1]}</span>
                </div>
                <div className="stepper-track">
                  <div
                    className="stepper-progress"
                    style={{ width: `${(currentStep / 3) * 100}%` }}
                  />
                </div>
              </div>

              {/* Form */}
              <FormRenderer
                fields={getCurrentFields()}
                values={formValues}
                errors={errors}
                onChange={handleChange}
              />

              {/* Form error */}
              {errors._form && <p className="form-error">{errors._form}</p>}
            </div>

            {/* Footer */}
            <footer className="panel-footer">
              {/* Microcopy */}
              <span className="panel-footer__microcopy">Det tager ca. 30–60 sek</span>

              {currentStep > 1 && (
                <button
                  type="button"
                  className="btn btn-secondary w-full"
                  onClick={handleBack}
                  disabled={isSubmitting}
                  tabIndex={isOpen ? 0 : -1}
                >
                  <ChevronLeftIcon />
                  Tilbage
                </button>
              )}

              {currentStep < 3 ? (
                <button
                  type="button"
                  className="btn btn-primary w-full"
                  onClick={handleNext}
                  tabIndex={isOpen ? 0 : -1}
                >
                  Næste
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-primary w-full"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  tabIndex={isOpen ? 0 : -1}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner" />
                      Sender...
                    </>
                  ) : (
                    "Send forespørgsel"
                  )}
                </button>
              )}

              <a
                href="tel:42411179"
                className="btn btn-ghost w-full"
                tabIndex={isOpen ? 0 : -1}
              >
                <PhoneIcon />
                Ring nu: 42 41 11 79
              </a>
            </footer>
          </>
        )}
      </aside>
    </>
  );
}

export default ServicePanel;
