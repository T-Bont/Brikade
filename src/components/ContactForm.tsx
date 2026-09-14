"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { styleOptions } from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "error" | "missing-key";

/** 16px on small screens — anything smaller makes iOS Safari zoom in on focus. */
const fieldClass =
  "w-full min-h-11 border border-border bg-surface px-3.5 py-3 text-base text-foreground outline-none transition-colors focus:border-accent sm:text-[0.95rem]";

/** Roomy enough to tap reliably with a thumb. */
const choiceClass =
  "flex min-h-11 items-center gap-3 text-sm sm:min-h-0 sm:items-start";

const radioClass = "h-5 w-5 shrink-0 accent-accent sm:mt-0.5 sm:h-4 sm:w-4";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const anchorRef = useRef<HTMLDivElement>(null);

  // On a phone the submit button sits far below the fold, so bring the result
  // back into view instead of leaving the user staring at an empty form.
  useEffect(() => {
    if (status === "success" || status === "error" || status === "missing-key") {
      anchorRef.current?.scrollIntoView({ block: "center" });
    }
  }, [status]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    const form = event.currentTarget;
    const data = new FormData(form);
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    if (!accessKey) {
      setStatus("missing-key");
      return;
    }

    data.append("access_key", accessKey);
    data.append("subject", "Bontrager Event Rentals — Website Inquiry");
    data.append("from_name", "Bontrager Event Rentals Website");

    setStatus("submitting");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to submit form.");
      }

      form.reset();
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  }

  if (status === "success") {
    return (
      <div
        ref={anchorRef}
        className="rounded-sm border border-border bg-accent-soft px-5 py-10 text-center animate-fade-up sm:px-6"
      >
        <h2 className="font-serif text-3xl text-foreground">Thank you!</h2>
        <p className="mt-3 text-muted leading-relaxed">
          We will be in touch shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-7 animate-fade-up">
      <p className="text-muted leading-relaxed">
        Please complete the form below. The more descriptive you are up front,
        the faster we can send an accurate quote.
      </p>

      <Field label="Name" required>
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            name="first_name"
            required
            autoComplete="given-name"
            aria-label="First name"
            placeholder="First name"
            className={fieldClass}
          />
          <input
            name="last_name"
            required
            autoComplete="family-name"
            aria-label="Last name"
            placeholder="Last name"
            className={fieldClass}
          />
        </div>
      </Field>

      <Field label="Email Address" required>
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          inputMode="email"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          className={fieldClass}
        />
      </Field>

      <Field label="Event Date" required>
        <input type="date" name="event_date" required className={fieldClass} />
      </Field>

      <Field
        label="Event Location"
        hint="Where will the ceremony occur? (city, venue, indoor or outdoor?)"
        required
      >
        <input
          name="event_location"
          required
          placeholder="Wichita Botanical Gardens, outdoor lawn"
          className={fieldClass}
        />
      </Field>

      <fieldset className="space-y-3">
        <legend className="text-sm font-medium text-foreground">
          Does your venue require same-day setup and removal?
        </legend>
        <p className="text-sm text-muted">
          Please check with your venue — some do not allow structures to stay
          overnight.
        </p>
        {["Yes", "No", "Unsure (you will have to ask)"].map((option) => (
          <label key={option} className={choiceClass}>
            <input
              type="radio"
              name="same_day"
              value={option}
              className={radioClass}
            />
            <span>{option}</span>
          </label>
        ))}
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="text-sm font-medium text-foreground">
          Which style are you interested in?{" "}
          <span className="text-accent">*</span>
        </legend>
        {styleOptions.map((option) => (
          <label key={option} className={choiceClass}>
            <input
              type="radio"
              name="style"
              value={option}
              required
              className={radioClass}
            />
            <span>{option}</span>
          </label>
        ))}
      </fieldset>

      <Field
        label="Message"
        hint="Describe the location, setup time, style preferences, and anything else we should know."
        required
      >
        <textarea
          name="message"
          required
          rows={5}
          className={`${fieldClass} resize-y`}
        />
      </Field>

      <Field
        label="Phone (Optional)"
        hint="Optional — helpful if we need a quick follow-up."
      >
        <input
          type="tel"
          name="phone"
          autoComplete="tel"
          className={fieldClass}
        />
      </Field>

      {status === "missing-key" || status === "error" ? (
        <div ref={anchorRef} aria-live="polite">
          {status === "missing-key" ? (
            <p className="rounded-sm border border-border bg-surface px-4 py-3 text-sm text-muted">
              Form submissions need a Web3Forms access key. Add{" "}
              <code className="break-all text-foreground">
                NEXT_PUBLIC_WEB3FORMS_KEY
              </code>{" "}
              to your <code className="text-foreground">.env.local</code> file
              (see the README), then restart the dev server.
            </p>
          ) : (
            <p className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
              {errorMessage}
            </p>
          )}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex min-h-12 w-full items-center justify-center bg-accent px-6 py-3 text-base font-medium tracking-wide text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:text-sm"
      >
        {status === "submitting" ? "Submitting…" : "Submit"}
      </button>
    </form>
  );
}

function Field({
  label,
  hint,
  required,
  children,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-foreground">
        {label}
        {required ? <span className="text-accent"> *</span> : null}
      </span>
      {hint ? <span className="block text-sm text-muted">{hint}</span> : null}
      {children}
    </label>
  );
}
