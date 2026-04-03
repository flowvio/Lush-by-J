"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { SHIPPING } from "@/lib/constants";

/* ── Types ── */

interface ShippingInfo {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
}

interface PaymentInfo {
  cardNumber: string;
  expiry: string;
  cvv: string;
  nameOnCard: string;
}

type FieldErrors = Record<string, string>;

const STEPS = ["Shipping", "Payment", "Review"] as const;
type Step = 0 | 1 | 2;

/* ── Gradient map ── */
const PRODUCT_GRADIENTS: Record<string, string> = {
  "jasmine-gloss": "from-cream-silk via-soft-blush to-champagne-gold-light/50",
  "lush-gloss": "from-rose-chrome-light/40 via-soft-blush to-cream-silk",
  "lash-serum": "from-soft-blush via-cream-silk to-warm-taupe-light/40",
};

function getGradient(id: string) {
  return (
    PRODUCT_GRADIENTS[id] ??
    "from-soft-blush via-cream-silk to-champagne-gold-light/50"
  );
}

/* ── Step Indicator ── */
function StepIndicator({ current }: { current: Step }) {
  return (
    <div className="flex items-center justify-center gap-0 mb-10">
      {STEPS.map((label, i) => {
        const isCompleted = i < current;
        const isCurrent = i === current;
        return (
          <div key={label} className="flex items-center">
            {i > 0 && (
              <div
                className={`w-10 sm:w-16 h-0.5 ${
                  isCompleted
                    ? "bg-champagne-gold"
                    : "bg-soft-blush/60"
                }`}
              />
            )}
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={[
                  "w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300",
                  isCompleted
                    ? "bg-champagne-gold text-white"
                    : isCurrent
                      ? "bg-rose-chrome text-white ring-4 ring-rose-chrome/20"
                      : "bg-soft-blush/40 text-warm-taupe",
                ].join(" ")}
              >
                {isCompleted ? (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  i + 1
                )}
              </div>
              <span
                className={`font-body text-xs uppercase tracking-wider ${
                  isCurrent
                    ? "text-rose-chrome font-semibold"
                    : isCompleted
                      ? "text-champagne-gold font-semibold"
                      : "text-warm-taupe/60"
                }`}
              >
                {label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ── Reusable Form Input ── */
function FormInput({
  id,
  label,
  type = "text",
  value,
  onChange,
  error,
  placeholder,
  required = true,
  autoComplete,
  maxLength,
  inputMode,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (val: string) => void;
  error?: string;
  placeholder?: string;
  required?: boolean;
  autoComplete?: string;
  maxLength?: number;
  inputMode?: "text" | "numeric" | "email" | "tel";
}) {
  const errorId = `${id}-error`;
  return (
    <div>
      <label
        htmlFor={id}
        className="block font-body text-sm font-semibold text-rich-espresso mb-2"
      >
        {label}
        {required && <span className="text-rose-chrome ml-0.5">*</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        maxLength={maxLength}
        inputMode={inputMode}
        aria-describedby={error ? errorId : undefined}
        aria-invalid={!!error}
        className="w-full px-4 py-3 rounded-xl border border-soft-blush/60 bg-cream-silk/50 font-body text-sm text-rich-espresso placeholder:text-warm-taupe/40 focus:outline-none focus:ring-2 focus:ring-rose-chrome/40 focus:border-rose-chrome transition-all duration-200"
      />
      {error && (
        <p
          id={errorId}
          className="mt-1.5 font-body text-xs text-rose-chrome"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}

/* ── Order Summary Sidebar ── */
function OrderSummary({
  items,
  subtotal,
  shipping,
  total,
  itemCount,
}: {
  items: { product: { id: string; name: string; price: number }; quantity: number }[];
  subtotal: number;
  shipping: number;
  total: number;
  itemCount: number;
}) {
  return (
    <div className="p-6 sm:p-8 rounded-2xl bg-white/70 backdrop-blur-sm border border-soft-blush/40">
      <h2 className="font-display text-xl font-semibold text-rich-espresso mb-6">
        Order Summary
      </h2>

      {/* Items */}
      <div className="space-y-4 mb-6">
        {items.map((item) => (
          <div key={item.product.id} className="flex gap-3">
            <div
              className={`shrink-0 w-14 h-14 rounded-lg bg-gradient-to-br ${getGradient(item.product.id)} flex items-center justify-center`}
            >
              <span className="font-script text-lg text-rose-chrome/40">
                {item.product.name[0]}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-body text-sm font-semibold text-rich-espresso truncate">
                {item.product.name}
              </p>
              <p className="font-body text-xs text-warm-taupe">
                Qty: {item.quantity}
              </p>
            </div>
            <p className="font-body text-sm font-semibold text-rich-espresso">
              ${(item.product.price * item.quantity).toFixed(2)}
            </p>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="space-y-2 font-body text-sm border-t border-soft-blush/60 pt-4">
        <div className="flex justify-between text-warm-taupe">
          <span>Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-warm-taupe">
          <span>Shipping</span>
          <span>
            {shipping === 0 ? (
              <span className="text-champagne-gold font-semibold">Free</span>
            ) : (
              `$${shipping.toFixed(2)}`
            )}
          </span>
        </div>
        <div className="flex justify-between text-rich-espresso font-semibold text-base border-t border-soft-blush/60 pt-3 mt-2">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}

/* ── Main Checkout Content ── */
export default function CheckoutContent() {
  const router = useRouter();
  const { items, subtotal, shipping, total, itemCount } = useCart();

  const [step, setStep] = useState<Step>(0);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isProcessing, setIsProcessing] = useState(false);

  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    phone: "",
  });

  const [paymentInfo, setPaymentInfo] = useState<PaymentInfo>({
    cardNumber: "",
    expiry: "",
    cvv: "",
    nameOnCard: "",
  });

  /* ── Helpers ── */
  function updateShipping(field: keyof ShippingInfo, value: string) {
    setShippingInfo((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function updatePayment(field: keyof PaymentInfo, value: string) {
    setPaymentInfo((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  /* ── Validation ── */
  function validateShipping(): FieldErrors {
    const e: FieldErrors = {};
    if (!shippingInfo.email.trim()) e.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shippingInfo.email))
      e.email = "Please enter a valid email address.";
    if (!shippingInfo.firstName.trim()) e.firstName = "First name is required.";
    if (!shippingInfo.lastName.trim()) e.lastName = "Last name is required.";
    if (!shippingInfo.address.trim()) e.address = "Address is required.";
    if (!shippingInfo.city.trim()) e.city = "City is required.";
    if (!shippingInfo.state.trim()) e.state = "State is required.";
    if (!shippingInfo.zip.trim()) e.zip = "ZIP code is required.";
    else if (!/^\d{5}(-\d{4})?$/.test(shippingInfo.zip))
      e.zip = "Please enter a valid ZIP code.";
    return e;
  }

  function validatePayment(): FieldErrors {
    const e: FieldErrors = {};
    if (!paymentInfo.nameOnCard.trim())
      e.nameOnCard = "Name on card is required.";
    if (!paymentInfo.cardNumber.trim())
      e.cardNumber = "Card number is required.";
    else if (paymentInfo.cardNumber.replace(/\s/g, "").length < 15)
      e.cardNumber = "Please enter a valid card number.";
    if (!paymentInfo.expiry.trim()) e.expiry = "Expiry date is required.";
    else if (!/^\d{2}\/\d{2}$/.test(paymentInfo.expiry))
      e.expiry = "Use format MM/YY.";
    if (!paymentInfo.cvv.trim()) e.cvv = "CVV is required.";
    else if (!/^\d{3,4}$/.test(paymentInfo.cvv))
      e.cvv = "Please enter a valid CVV.";
    return e;
  }

  /* ── Step handlers ── */
  function handleShippingSubmit(e: FormEvent) {
    e.preventDefault();
    const validationErrors = validateShipping();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setStep(1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handlePaymentSubmit(e: FormEvent) {
    e.preventDefault();
    const validationErrors = validatePayment();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setStep(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  async function handlePlaceOrder() {
    setIsProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    router.push("/checkout/confirmation");
  }

  /* ── Empty Cart Redirect ── */
  if (items.length === 0 && !isProcessing) {
    return (
      <section className="section-padding">
        <div className="max-w-lg mx-auto px-6 text-center">
          <h1 className="font-display text-3xl font-semibold text-rich-espresso mb-4">
            Your cart is empty
          </h1>
          <p className="font-body text-warm-taupe mb-8">
            Add some items to your cart before checking out.
          </p>
          <Link href="/shop" className="btn-primary text-sm px-8 py-3">
            Shop Now
          </Link>
        </div>
      </section>
    );
  }

  /* ── Mask card number for display ── */
  const maskedCard = paymentInfo.cardNumber
    ? `**** **** **** ${paymentInfo.cardNumber.replace(/\s/g, "").slice(-4)}`
    : "";

  return (
    <>
      {/* Hero */}
      <section className="relative py-14 sm:py-18 bg-hero-gradient overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <p className="font-script text-3xl text-rose-chrome mb-3">
            almost there
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-rich-espresso mb-4">
            Checkout
          </h1>
          <div className="divider-gold" />
        </div>
      </section>

      {/* Checkout Body */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto px-6">
          <StepIndicator current={step} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14">
            {/* Main Form Area */}
            <div className="lg:col-span-2">
              {/* Step 1: Shipping */}
              {step === 0 && (
                <form
                  onSubmit={handleShippingSubmit}
                  noValidate
                  className="p-6 sm:p-10 rounded-2xl bg-white/70 backdrop-blur-sm border border-soft-blush/40"
                >
                  <h2 className="font-display text-2xl font-semibold text-rich-espresso mb-8">
                    Shipping Information
                  </h2>

                  <div className="space-y-5">
                    <FormInput
                      id="checkout-email"
                      label="Email Address"
                      type="email"
                      value={shippingInfo.email}
                      onChange={(v) => updateShipping("email", v)}
                      error={errors.email}
                      placeholder="your@email.com"
                      autoComplete="email"
                      inputMode="email"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <FormInput
                        id="checkout-firstName"
                        label="First Name"
                        value={shippingInfo.firstName}
                        onChange={(v) => updateShipping("firstName", v)}
                        error={errors.firstName}
                        placeholder="First name"
                        autoComplete="given-name"
                      />
                      <FormInput
                        id="checkout-lastName"
                        label="Last Name"
                        value={shippingInfo.lastName}
                        onChange={(v) => updateShipping("lastName", v)}
                        error={errors.lastName}
                        placeholder="Last name"
                        autoComplete="family-name"
                      />
                    </div>

                    <FormInput
                      id="checkout-address"
                      label="Street Address"
                      value={shippingInfo.address}
                      onChange={(v) => updateShipping("address", v)}
                      error={errors.address}
                      placeholder="123 Main St, Apt 4"
                      autoComplete="street-address"
                    />

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
                      <FormInput
                        id="checkout-city"
                        label="City"
                        value={shippingInfo.city}
                        onChange={(v) => updateShipping("city", v)}
                        error={errors.city}
                        placeholder="City"
                        autoComplete="address-level2"
                      />
                      <FormInput
                        id="checkout-state"
                        label="State"
                        value={shippingInfo.state}
                        onChange={(v) => updateShipping("state", v)}
                        error={errors.state}
                        placeholder="State"
                        autoComplete="address-level1"
                      />
                      <FormInput
                        id="checkout-zip"
                        label="ZIP Code"
                        value={shippingInfo.zip}
                        onChange={(v) => updateShipping("zip", v)}
                        error={errors.zip}
                        placeholder="12345"
                        autoComplete="postal-code"
                        inputMode="numeric"
                      />
                    </div>

                    <FormInput
                      id="checkout-phone"
                      label="Phone (optional)"
                      type="tel"
                      value={shippingInfo.phone}
                      onChange={(v) => updateShipping("phone", v)}
                      placeholder="(555) 123-4567"
                      required={false}
                      autoComplete="tel"
                      inputMode="tel"
                    />
                  </div>

                  <div className="flex items-center justify-between mt-8 gap-4">
                    <Link
                      href="/cart"
                      className="font-body text-sm text-rose-chrome hover:text-rose-chrome-dark transition-colors duration-200"
                    >
                      Back to Cart
                    </Link>
                    <button
                      type="submit"
                      className="btn-primary text-sm px-8 py-3"
                    >
                      Continue to Payment
                    </button>
                  </div>
                </form>
              )}

              {/* Step 2: Payment */}
              {step === 1 && (
                <form
                  onSubmit={handlePaymentSubmit}
                  noValidate
                  className="p-6 sm:p-10 rounded-2xl bg-white/70 backdrop-blur-sm border border-soft-blush/40"
                >
                  <h2 className="font-display text-2xl font-semibold text-rich-espresso mb-8">
                    Payment Information
                  </h2>

                  <div className="p-4 rounded-xl bg-champagne-gold/8 border border-champagne-gold/20 mb-6">
                    <p className="font-body text-xs text-warm-taupe flex items-center gap-2">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#C9A96E"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect
                          x="3"
                          y="11"
                          width="18"
                          height="11"
                          rx="2"
                          ry="2"
                        />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                      </svg>
                      This is a demo checkout. No real payment will be
                      processed.
                    </p>
                  </div>

                  <div className="space-y-5">
                    <FormInput
                      id="checkout-nameOnCard"
                      label="Name on Card"
                      value={paymentInfo.nameOnCard}
                      onChange={(v) => updatePayment("nameOnCard", v)}
                      error={errors.nameOnCard}
                      placeholder="Full name as on card"
                      autoComplete="cc-name"
                    />

                    <FormInput
                      id="checkout-cardNumber"
                      label="Card Number"
                      value={paymentInfo.cardNumber}
                      onChange={(v) => updatePayment("cardNumber", v)}
                      error={errors.cardNumber}
                      placeholder="1234 5678 9012 3456"
                      autoComplete="cc-number"
                      inputMode="numeric"
                      maxLength={19}
                    />

                    <div className="grid grid-cols-2 gap-5">
                      <FormInput
                        id="checkout-expiry"
                        label="Expiry Date"
                        value={paymentInfo.expiry}
                        onChange={(v) => updatePayment("expiry", v)}
                        error={errors.expiry}
                        placeholder="MM/YY"
                        autoComplete="cc-exp"
                        maxLength={5}
                      />
                      <FormInput
                        id="checkout-cvv"
                        label="CVV"
                        value={paymentInfo.cvv}
                        onChange={(v) => updatePayment("cvv", v)}
                        error={errors.cvv}
                        placeholder="123"
                        autoComplete="cc-csc"
                        inputMode="numeric"
                        maxLength={4}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-8 gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setStep(0);
                        setErrors({});
                      }}
                      className="font-body text-sm text-rose-chrome hover:text-rose-chrome-dark transition-colors duration-200"
                    >
                      Back to Shipping
                    </button>
                    <button
                      type="submit"
                      className="btn-primary text-sm px-8 py-3"
                    >
                      Review Order
                    </button>
                  </div>
                </form>
              )}

              {/* Step 3: Review */}
              {step === 2 && (
                <div className="p-6 sm:p-10 rounded-2xl bg-white/70 backdrop-blur-sm border border-soft-blush/40">
                  <h2 className="font-display text-2xl font-semibold text-rich-espresso mb-8">
                    Review Your Order
                  </h2>

                  {/* Shipping Summary */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-display text-lg font-semibold text-rich-espresso">
                        Shipping Address
                      </h3>
                      <button
                        type="button"
                        onClick={() => {
                          setStep(0);
                          setErrors({});
                        }}
                        className="font-body text-xs text-rose-chrome hover:text-rose-chrome-dark uppercase tracking-wider"
                      >
                        Edit
                      </button>
                    </div>
                    <div className="p-4 rounded-xl bg-cream-silk/50 border border-soft-blush/30 font-body text-sm text-warm-taupe space-y-0.5">
                      <p className="text-rich-espresso font-semibold">
                        {shippingInfo.firstName} {shippingInfo.lastName}
                      </p>
                      <p>{shippingInfo.address}</p>
                      <p>
                        {shippingInfo.city}, {shippingInfo.state}{" "}
                        {shippingInfo.zip}
                      </p>
                      <p>{shippingInfo.email}</p>
                      {shippingInfo.phone && <p>{shippingInfo.phone}</p>}
                    </div>
                  </div>

                  {/* Payment Summary */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-display text-lg font-semibold text-rich-espresso">
                        Payment Method
                      </h3>
                      <button
                        type="button"
                        onClick={() => {
                          setStep(1);
                          setErrors({});
                        }}
                        className="font-body text-xs text-rose-chrome hover:text-rose-chrome-dark uppercase tracking-wider"
                      >
                        Edit
                      </button>
                    </div>
                    <div className="p-4 rounded-xl bg-cream-silk/50 border border-soft-blush/30 font-body text-sm text-warm-taupe space-y-0.5">
                      <p className="text-rich-espresso font-semibold">
                        {paymentInfo.nameOnCard}
                      </p>
                      <p>{maskedCard}</p>
                      <p>Expires {paymentInfo.expiry}</p>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="mb-8">
                    <h3 className="font-display text-lg font-semibold text-rich-espresso mb-3">
                      Items ({itemCount})
                    </h3>
                    <div className="space-y-3">
                      {items.map((item) => (
                        <div
                          key={item.product.id}
                          className="flex items-center gap-3 p-3 rounded-xl bg-cream-silk/50 border border-soft-blush/30"
                        >
                          <div
                            className={`shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br ${getGradient(item.product.id)} flex items-center justify-center`}
                          >
                            <span className="font-script text-base text-rose-chrome/40">
                              {item.product.name[0]}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-body text-sm font-semibold text-rich-espresso">
                              {item.product.name}
                            </p>
                            <p className="font-body text-xs text-warm-taupe">
                              Qty: {item.quantity} &times; $
                              {item.product.price.toFixed(2)}
                            </p>
                          </div>
                          <p className="font-body text-sm font-semibold text-rich-espresso">
                            $
                            {(item.product.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Place Order */}
                  <div className="flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setStep(1);
                        setErrors({});
                      }}
                      className="font-body text-sm text-rose-chrome hover:text-rose-chrome-dark transition-colors duration-200"
                    >
                      Back to Payment
                    </button>
                    <button
                      type="button"
                      onClick={handlePlaceOrder}
                      disabled={isProcessing}
                      className="btn-primary text-sm px-10 py-3.5 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isProcessing ? (
                        <span className="flex items-center gap-2">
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
                              className="opacity-25"
                            />
                            <path
                              d="M4 12a8 8 0 018-8"
                              stroke="currentColor"
                              strokeWidth="3"
                              strokeLinecap="round"
                              className="opacity-75"
                            />
                          </svg>
                          Processing...
                        </span>
                      ) : (
                        `Place Order - $${total.toFixed(2)}`
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-28">
                <OrderSummary
                  items={items}
                  subtotal={subtotal}
                  shipping={shipping}
                  total={total}
                  itemCount={itemCount}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
