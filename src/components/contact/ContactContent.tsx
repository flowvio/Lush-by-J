"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { BRAND } from "@/lib/constants";

const SUBJECTS = [
  "General Inquiry",
  "Order Status",
  "Product Question",
  "Return / Exchange",
  "Wholesale Inquiry",
  "Other",
] as const;

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function ContactContent() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  function validate(): FormErrors {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = "Please enter your name.";
    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.subject) newErrors.subject = "Please select a subject.";
    if (!formData.message.trim())
      newErrors.message = "Please enter a message.";
    else if (formData.message.trim().length < 10)
      newErrors.message = "Message must be at least 10 characters.";
    return newErrors;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setIsSubmitting(false);
    setIsSubmitted(true);
  }

  function handleChange(field: keyof FormData, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  return (
    <>
      {/* ---- Hero ---- */}
      <section className="relative py-24 sm:py-32 bg-hero-gradient overflow-hidden">
        <div
          className="sparkle-container absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          <span className="sparkle" style={{ top: "18%", left: "14%" }} />
          <span className="sparkle" style={{ top: "35%", right: "12%" }} />
          <span className="sparkle" style={{ top: "60%", left: "20%" }} />
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <p className="font-script text-3xl text-rose-chrome mb-3">
            let&rsquo;s chat
          </p>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-rich-espresso mb-6">
            Contact Us
          </h1>
          <div className="divider-gold" />
          <p className="font-body text-lg text-warm-taupe max-w-2xl mx-auto mt-6">
            Have a question, comment, or just want to say hi? We would love to
            hear from you.
          </p>
        </div>
      </section>

      {/* ---- Content ---- */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              {isSubmitted ? (
                <div className="p-8 sm:p-12 rounded-2xl bg-white/70 backdrop-blur-sm border border-soft-blush/40 text-center">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-champagne-gold/15 flex items-center justify-center">
                    <svg
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#C9A96E"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-rich-espresso mb-3">
                    Message Sent!
                  </h2>
                  <p className="font-body text-warm-taupe leading-relaxed max-w-md mx-auto mb-8">
                    Thank you for reaching out. Our team will get back to you
                    within 24 hours. In the meantime, feel free to browse our
                    collection.
                  </p>
                  <Link
                    href="/shop"
                    className="btn-primary text-sm px-8 py-3"
                  >
                    Shop the Collection
                  </Link>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="p-6 sm:p-10 rounded-2xl bg-white/70 backdrop-blur-sm border border-soft-blush/40"
                >
                  <h2 className="font-display text-2xl font-semibold text-rich-espresso mb-8">
                    Send Us a Message
                  </h2>

                  <div className="space-y-6">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-body text-sm font-semibold text-rich-espresso mb-2"
                      >
                        Name <span className="text-rose-chrome">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        aria-describedby={
                          errors.name ? "contact-name-error" : undefined
                        }
                        aria-invalid={!!errors.name}
                        className="w-full px-4 py-3 rounded-xl border border-soft-blush/60 bg-cream-silk/50 font-body text-sm text-rich-espresso placeholder:text-warm-taupe/40 focus:outline-none focus:ring-2 focus:ring-rose-chrome/40 focus:border-rose-chrome transition-all duration-200"
                        placeholder="Your name"
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 font-body text-xs text-rose-chrome"
                          role="alert"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-body text-sm font-semibold text-rich-espresso mb-2"
                      >
                        Email <span className="text-rose-chrome">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        aria-describedby={
                          errors.email ? "contact-email-error" : undefined
                        }
                        aria-invalid={!!errors.email}
                        className="w-full px-4 py-3 rounded-xl border border-soft-blush/60 bg-cream-silk/50 font-body text-sm text-rich-espresso placeholder:text-warm-taupe/40 focus:outline-none focus:ring-2 focus:ring-rose-chrome/40 focus:border-rose-chrome transition-all duration-200"
                        placeholder="your@email.com"
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 font-body text-xs text-rose-chrome"
                          role="alert"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Subject */}
                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block font-body text-sm font-semibold text-rich-espresso mb-2"
                      >
                        Subject <span className="text-rose-chrome">*</span>
                      </label>
                      <select
                        id="contact-subject"
                        value={formData.subject}
                        onChange={(e) =>
                          handleChange("subject", e.target.value)
                        }
                        aria-describedby={
                          errors.subject ? "contact-subject-error" : undefined
                        }
                        aria-invalid={!!errors.subject}
                        className="w-full px-4 py-3 rounded-xl border border-soft-blush/60 bg-cream-silk/50 font-body text-sm text-rich-espresso focus:outline-none focus:ring-2 focus:ring-rose-chrome/40 focus:border-rose-chrome transition-all duration-200 appearance-none"
                      >
                        <option value="">Select a subject</option>
                        {SUBJECTS.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      {errors.subject && (
                        <p
                          id="contact-subject-error"
                          className="mt-1.5 font-body text-xs text-rose-chrome"
                          role="alert"
                        >
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-body text-sm font-semibold text-rich-espresso mb-2"
                      >
                        Message <span className="text-rose-chrome">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        value={formData.message}
                        onChange={(e) =>
                          handleChange("message", e.target.value)
                        }
                        aria-describedby={
                          errors.message ? "contact-message-error" : undefined
                        }
                        aria-invalid={!!errors.message}
                        rows={5}
                        className="w-full px-4 py-3 rounded-xl border border-soft-blush/60 bg-cream-silk/50 font-body text-sm text-rich-espresso placeholder:text-warm-taupe/40 focus:outline-none focus:ring-2 focus:ring-rose-chrome/40 focus:border-rose-chrome transition-all duration-200 resize-vertical"
                        placeholder="How can we help?"
                      />
                      {errors.message && (
                        <p
                          id="contact-message-error"
                          className="mt-1.5 font-body text-xs text-rose-chrome"
                          role="alert"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full mt-8 py-3.5 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 space-y-6">
                {/* Email */}
                <div className="p-6 rounded-2xl bg-white/70 backdrop-blur-sm border border-soft-blush/40">
                  <div className="w-10 h-10 rounded-full bg-champagne-gold/15 flex items-center justify-center mb-4">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#C9A96E"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-rich-espresso mb-1">
                    Email Us
                  </h3>
                  <a
                    href={`mailto:${BRAND.social.email}`}
                    className="font-body text-sm text-rose-chrome hover:text-rose-chrome-dark transition-colors duration-200"
                  >
                    {BRAND.social.email}
                  </a>
                </div>

                {/* Response Time */}
                <div className="p-6 rounded-2xl bg-white/70 backdrop-blur-sm border border-soft-blush/40">
                  <div className="w-10 h-10 rounded-full bg-champagne-gold/15 flex items-center justify-center mb-4">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#C9A96E"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-rich-espresso mb-1">
                    Response Time
                  </h3>
                  <p className="font-body text-sm text-warm-taupe">
                    We typically respond within 24 hours during business days.
                  </p>
                </div>

                {/* Social Links */}
                <div className="p-6 rounded-2xl bg-white/70 backdrop-blur-sm border border-soft-blush/40">
                  <div className="w-10 h-10 rounded-full bg-champagne-gold/15 flex items-center justify-center mb-4">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#C9A96E"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-rich-espresso mb-3">
                    Follow Us
                  </h3>
                  <div className="flex flex-col gap-2">
                    <a
                      href={BRAND.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-sm text-warm-taupe hover:text-rose-chrome transition-colors duration-200"
                    >
                      Instagram
                    </a>
                    <a
                      href={BRAND.social.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-sm text-warm-taupe hover:text-rose-chrome transition-colors duration-200"
                    >
                      TikTok
                    </a>
                    <a
                      href={BRAND.social.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-sm text-warm-taupe hover:text-rose-chrome transition-colors duration-200"
                    >
                      Facebook
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
