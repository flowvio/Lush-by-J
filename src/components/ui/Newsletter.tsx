"use client";

import { useState, useRef, type FormEvent } from "react";
import { Button } from "./Button";

interface NewsletterProps {
  className?: string;
}

type SubmissionState = "idle" | "submitting" | "success" | "error";

export function Newsletter({ className }: NewsletterProps) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<SubmissionState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const validateEmail = (value: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const trimmed = email.trim();

    if (!trimmed) {
      setErrorMessage("Please enter your email address.");
      setState("error");
      inputRef.current?.focus();
      return;
    }

    if (!validateEmail(trimmed)) {
      setErrorMessage("Please enter a valid email address.");
      setState("error");
      inputRef.current?.focus();
      return;
    }

    setState("submitting");
    setErrorMessage("");

    // Mock API call
    await new Promise((resolve) => setTimeout(resolve, 1200));

    setState("success");
    setEmail("");
  };

  if (state === "success") {
    return (
      <div
        className={`text-center ${className ?? ""}`}
        role="status"
        aria-live="polite"
      >
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-champagne-gold/15 mb-4">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#C9A96E"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>
        <h3 className="font-display text-2xl font-semibold text-rich-espresso mb-2">
          Welcome to the glow!
        </h3>
        <p className="font-body text-sm text-warm-taupe">
          Check your inbox for your 10% off code.
        </p>
      </div>
    );
  }

  return (
    <div className={className ?? ""}>
      <div className="text-center mb-6">
        <h3 className="font-display text-2xl md:text-3xl font-semibold text-rich-espresso mb-2">
          Get 10% Off Your First Order
        </h3>
        <p className="font-body text-sm text-warm-taupe max-w-md mx-auto">
          Join the Lush by J community for exclusive drops, beauty tips, and your
          welcome discount.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-lg mx-auto"
      >
        <div className="flex-1 relative">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            ref={inputRef}
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (state === "error") {
                setState("idle");
                setErrorMessage("");
              }
            }}
            placeholder="Your email address"
            autoComplete="email"
            aria-invalid={state === "error" ? "true" : undefined}
            aria-describedby={state === "error" ? "newsletter-error" : undefined}
            className={[
              "w-full px-5 py-3 rounded-full font-body text-sm text-rich-espresso",
              "bg-white/80 backdrop-blur-sm",
              "border transition-colors duration-200",
              "placeholder:text-warm-taupe/60",
              "focus:outline-none focus:ring-2 focus:ring-rose-chrome focus:border-transparent",
              state === "error"
                ? "border-rose-chrome"
                : "border-soft-blush hover:border-rose-chrome/40",
            ].join(" ")}
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          size="md"
          disabled={state === "submitting"}
          className="shrink-0"
        >
          {state === "submitting" ? (
            <span className="inline-flex items-center gap-2">
              <svg
                className="animate-spin h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="3"
                  opacity="0.3"
                />
                <path
                  d="M12 2a10 10 0 0 1 10 10"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
              Joining...
            </span>
          ) : (
            "Subscribe"
          )}
        </Button>
      </form>

      {state === "error" && errorMessage && (
        <p
          id="newsletter-error"
          className="text-center text-rose-chrome text-xs font-body mt-2"
          role="alert"
        >
          {errorMessage}
        </p>
      )}
    </div>
  );
}
