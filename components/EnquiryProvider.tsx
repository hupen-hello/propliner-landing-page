"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { PHONE_DISPLAY } from "@/lib/site";

type EnquiryContextValue = {
  openEnquiry: (propertyName?: string) => void;
};

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function useEnquiry() {
  const value = useContext(EnquiryContext);
  if (!value) throw new Error("useEnquiry must be used inside EnquiryProvider");
  return value;
}

type Fields = {
  name: string;
  mobile: string;
  email: string;
};

const emptyFields: Fields = { name: "", mobile: "", email: "" };

function validate(fields: Fields, emailRequired: boolean) {
  const errors: Partial<Fields> = {};
  if (fields.name.trim().length < 2) errors.name = "Enter your name";
  const mobile = fields.mobile.replace(/\s+/g, "").replace(/^\+91/, "");
  if (!/^[6-9]\d{9}$/.test(mobile)) errors.mobile = "Enter a 10-digit mobile number";
  if (emailRequired && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    errors.email = "Enter a valid email";
  }
  if (
    !emailRequired &&
    fields.email.trim() &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())
  ) {
    errors.email = "Enter a valid email";
  }
  return errors;
}

export function LeadForm({
  id,
  emailRequired = false,
  emailLabel = "Email Address (Optional)",
  submitLabel,
  tone,
  layout = "stack",
  showMessage = false,
  dialCode = false,
}: {
  id: string;
  emailRequired?: boolean;
  emailLabel?: string;
  submitLabel: string;
  tone: "light" | "dark";
  layout?: "inline" | "stack";
  showMessage?: boolean;
  dialCode?: boolean;
}) {
  const [fields, setFields] = useState<Fields>(emptyFields);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [sent, setSent] = useState(false);
  const visibleEmailLabel = emailRequired ? "Email *" : emailLabel;
  const namePlaceholder = dialCode ? "Name *" : "Enter your name";
  const mobilePlaceholder = dialCode ? "Mobile *" : "Mobile Number";

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(fields, emailRequired);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSent(true);
  }

  if (sent) {
    return (
      <p className={`form-success form-success--${tone}`} role="status">
        Thank you. A Propliners advisor will call you on {fields.mobile}. You can also reach us at{" "}
        {PHONE_DISPLAY}.
      </p>
    );
  }

  return (
    <form className={`lead-form lead-form--${layout} lead-form--${tone}`} onSubmit={onSubmit} noValidate>
      <label className="field">
        <span className="sr-only">Name</span>
        <input
          name={`${id}-name`}
          placeholder={namePlaceholder}
          value={fields.name}
          onChange={(event) => setFields({ ...fields, name: event.target.value })}
          aria-invalid={Boolean(errors.name)}
          required
        />
        {errors.name ? <small>{errors.name}</small> : null}
      </label>
      <label className="field">
        <span className="sr-only">Mobile number</span>
        {dialCode ? (
          <span className="phone-field">
            <span className="phone-prefix">+91</span>
            <input
              name={`${id}-mobile`}
              placeholder={mobilePlaceholder}
              inputMode="tel"
              value={fields.mobile}
              onChange={(event) => setFields({ ...fields, mobile: event.target.value })}
              aria-invalid={Boolean(errors.mobile)}
              required
            />
          </span>
        ) : (
          <input
            name={`${id}-mobile`}
            placeholder={mobilePlaceholder}
            inputMode="tel"
            value={fields.mobile}
            onChange={(event) => setFields({ ...fields, mobile: event.target.value })}
            aria-invalid={Boolean(errors.mobile)}
            required
          />
        )}
        {errors.mobile ? <small>{errors.mobile}</small> : null}
      </label>
      <label className="field">
        <span className="sr-only">{visibleEmailLabel}</span>
        <input
          name={`${id}-email`}
          type="email"
          placeholder={visibleEmailLabel}
          value={fields.email}
          onChange={(event) => setFields({ ...fields, email: event.target.value })}
          aria-invalid={Boolean(errors.email)}
          required={emailRequired}
        />
        {errors.email ? <small>{errors.email}</small> : null}
      </label>
      {showMessage ? (
        <label className="field field--wide">
          <span className="sr-only">Message</span>
          <textarea
            name={`${id}-message`}
            placeholder="Message (Optional)"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
        </label>
      ) : null}
      <button className="btn btn-gold" type="submit">
        {submitLabel}
      </button>
    </form>
  );
}

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  const value = useMemo<EnquiryContextValue>(
    () => ({
      openEnquiry: () => {
        setOpen(true);
      },
    }),
    [],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <EnquiryContext.Provider value={value}>
      {children}
      {open ? (
        <div className="modal-backdrop" onClick={() => setOpen(false)} role="presentation">
          <div
            className="modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button className="modal-close" type="button" onClick={() => setOpen(false)} aria-label="Close">
              ×
            </button>
            <h2 id="enquiry-title">Enquire Now</h2>
            <p>
              Fill in your details and our <strong>property expert</strong> will get back to you shortly.
            </p>
            <LeadForm id="modal" emailRequired submitLabel="Send Query" tone="light" dialCode />
          </div>
        </div>
      ) : null}
    </EnquiryContext.Provider>
  );
}
