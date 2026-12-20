"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { products } from "@/lib/products";
import { site } from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "error" | "missing-key";

const topics = [
  { id: "order", label: "Order question" },
  { id: "parts", label: "Missing or broken piece" },
  { id: "review", label: "Review submission" },
  { id: "other", label: "Other" },
] as const;

type TopicId = (typeof topics)[number]["id"];

const fieldClass =
  "w-full min-h-11 border border-border bg-surface px-3.5 py-3 text-base text-foreground outline-none transition-colors focus:border-accent sm:text-[0.95rem]";

const choiceClass =
  "flex min-h-11 items-center gap-3 text-sm sm:min-h-0 sm:items-start";

const radioClass = "h-5 w-5 shrink-0 accent-accent sm:mt-0.5 sm:h-4 sm:w-4";

function topicFromQuery(value: string | null): TopicId {
  if (
    value === "parts" ||
    value === "review" ||
    value === "order" ||
    value === "other"
  ) {
    return value;
  }
  return "order";
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const queryTopic = topicFromQuery(searchParams.get("topic"));
  const [topicOverride, setTopicOverride] = useState<TopicId | null>(null);
  const topic = topicOverride ?? queryTopic;
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const anchorRef = useRef<HTMLDivElement>(null);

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
    data.append(
      "subject",
      `${site.name}: ${data.get("topic") || "Website Inquiry"}`,
    );
    data.append("from_name", `${site.name} Website`);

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
        className="border border-border bg-accent-soft px-5 py-10 text-center animate-fade-up sm:px-6"
      >
        <h2 className="font-display text-3xl font-bold uppercase tracking-wide text-foreground">
          Message sent
        </h2>
        <p className="mt-3 text-muted leading-relaxed">
          We&apos;ll get back to you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-7 animate-fade-up">
      <p className="text-muted leading-relaxed">
        Prefer email?{" "}
        <a
          href={`mailto:${site.email}`}
          className="text-accent underline decoration-accent/40 underline-offset-4"
        >
          {site.email}
        </a>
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

      <fieldset className="space-y-3">
        <legend className="text-sm font-medium text-foreground">
          Topic <span className="text-accent">*</span>
        </legend>
        {topics.map((option) => (
          <label key={option.id} className={choiceClass}>
            <input
              type="radio"
              name="topic"
              value={option.label}
              required
              checked={topic === option.id}
              onChange={() => setTopicOverride(option.id)}
              className={radioClass}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </fieldset>

      {topic === "parts" ? (
        <div className="space-y-5 border border-border bg-surface px-4 py-5">
          <p className="text-sm text-muted">
            Free replacement for the life of your kit. Include bag and step so
            we can ship the right piece.
          </p>
          <Field label="Kit" required>
            <select
              name="kit"
              required
              className={fieldClass}
              defaultValue="Sturmtiger"
            >
              {products.map((product) => (
                <option key={product.slug} value={product.title}>
                  {product.title}
                </option>
              ))}
            </select>
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Bag number" required>
              <input name="bag_number" required className={fieldClass} />
            </Field>
            <Field label="Step number" required>
              <input name="step_number" required className={fieldClass} />
            </Field>
          </div>
        </div>
      ) : null}

      <Field
        label="Message"
        hint={
          topic === "review"
            ? "Share your rating, what you built, and anything future builders should know."
            : "Include order details or anything else we should know."
        }
        required
      >
        <textarea
          name="message"
          required
          rows={5}
          className={`${fieldClass} resize-y`}
        />
      </Field>

      <Field label="Phone (Optional)">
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
            <p className="border border-border bg-surface px-4 py-3 text-sm text-muted">
              Form submissions need a Web3Forms access key. Add{" "}
              <code className="break-all text-foreground">
                NEXT_PUBLIC_WEB3FORMS_KEY
              </code>{" "}
              to your <code className="text-foreground">.env.local</code> file,
              then restart the dev server.
            </p>
          ) : (
            <p className="border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger">
              {errorMessage}
            </p>
          )}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex min-h-12 w-full items-center justify-center bg-accent px-6 py-3 text-base font-semibold uppercase tracking-[0.12em] text-background transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:text-sm"
      >
        {status === "submitting" ? "Sending…" : "Send message"}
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
