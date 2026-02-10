"use client";

import { PhoneIcon, CheckIcon } from "./icons";

interface SuccessViewProps {
  onReset: () => void;
}

export function SuccessView({ onReset }: SuccessViewProps) {
  return (
    <div className="success-view">
      <div className="success-icon">
        <CheckIcon />
      </div>
      <h2 className="success-title">Tak — vi har modtaget din forespørgsel</h2>
      <p className="success-text">Vi vender tilbage inden for 24 timer.</p>
      <p className="success-phone">
        Har du spørgsmål?
        <br />
        <a href="tel:42411179" className="success-phone-link">
          42 41 11 79
        </a>
      </p>
      <div className="success-actions">
        <a href="tel:42411179" className="btn btn-primary w-full">
          <PhoneIcon />
          Ring nu
        </a>
        <button type="button" className="btn btn-secondary w-full" onClick={onReset}>
          Send en ny forespørgsel
        </button>
      </div>
    </div>
  );
}

export default SuccessView;
