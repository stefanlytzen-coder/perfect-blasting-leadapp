"use client";

import { FormField } from "@/src/data/services";

interface FormRendererProps {
  fields: FormField[];
  values: Record<string, string | boolean>;
  errors: Record<string, string>;
  onChange: (name: string, value: string | boolean) => void;
}

export function FormRenderer({ fields, values, errors, onChange }: FormRendererProps) {
  return (
    <div className="form-fields">
      {fields.map((field) => (
        <div key={field.name} className="form-field">
          {field.type !== "checkbox" && (
            <label className="form-label" htmlFor={field.name}>
              {field.label}
              {field.required && <span className="form-required">*</span>}
            </label>
          )}

          {field.type === "chips" && field.options && (
            <div className="form-chips">
              {field.options.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`form-chip ${values[field.name] === option ? "selected" : ""}`}
                  onClick={() => onChange(field.name, option)}
                >
                  {option}
                </button>
              ))}
            </div>
          )}

          {field.type === "select" && field.options && (
            <select
              id={field.name}
              className="form-select"
              value={(values[field.name] as string) || ""}
              onChange={(e) => onChange(field.name, e.target.value)}
            >
              <option value="">Vælg...</option>
              {field.options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          )}

          {field.type === "text" && (
            <input
              id={field.name}
              type="text"
              className="form-input"
              value={(values[field.name] as string) || ""}
              onChange={(e) => onChange(field.name, e.target.value)}
              placeholder={field.placeholder}
            />
          )}

          {field.type === "textarea" && (
            <textarea
              id={field.name}
              className="form-textarea"
              value={(values[field.name] as string) || ""}
              onChange={(e) => onChange(field.name, e.target.value)}
              placeholder={field.placeholder}
              rows={3}
            />
          )}

          {field.type === "number" && (
            <input
              id={field.name}
              type="number"
              className="form-input"
              value={(values[field.name] as string) || ""}
              onChange={(e) => onChange(field.name, e.target.value)}
              placeholder={field.placeholder}
              min={0}
            />
          )}

          {field.type === "phone" && (
            <input
              id={field.name}
              type="tel"
              className="form-input"
              value={(values[field.name] as string) || ""}
              onChange={(e) => onChange(field.name, e.target.value)}
              placeholder={field.placeholder}
            />
          )}

          {field.type === "email" && (
            <input
              id={field.name}
              type="email"
              className="form-input"
              value={(values[field.name] as string) || ""}
              onChange={(e) => onChange(field.name, e.target.value)}
              placeholder={field.placeholder}
            />
          )}

          {field.type === "checkbox" && (
            <label className="form-checkbox-label" htmlFor={field.name}>
              <input
                id={field.name}
                type="checkbox"
                className="form-checkbox"
                checked={Boolean(values[field.name])}
                onChange={(e) => onChange(field.name, e.target.checked)}
              />
              <span className="form-checkbox-text">
                {field.label}
                {field.required && <span className="form-required">*</span>}
              </span>
            </label>
          )}

          {field.helperText && <p className="form-helper">{field.helperText}</p>}
          {errors[field.name] && <p className="form-error">{errors[field.name]}</p>}
        </div>
      ))}
    </div>
  );
}

export default FormRenderer;
