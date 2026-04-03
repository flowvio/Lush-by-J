"use client";

import { useState } from "react";

const TABS = [
  { id: "privacy", label: "Privacy Policy" },
  { id: "terms", label: "Terms of Service" },
  { id: "returns", label: "Return Policy" },
] as const;

type TabId = (typeof TABS)[number]["id"];

function PrivacyPolicy() {
  return (
    <div className="space-y-6 font-body text-warm-taupe leading-relaxed text-sm sm:text-base">
      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-rich-espresso">
        Privacy Policy
      </h2>
      <p className="text-xs text-warm-taupe/60">Last updated: March 1, 2026</p>

      <p>
        At Lush by J, we take your privacy seriously. This Privacy Policy
        explains how we collect, use, disclose, and safeguard your information
        when you visit our website or make a purchase. By using our site, you
        consent to the practices described in this policy. We encourage you to
        read it carefully and reach out to us at hello@lushbyj.com if you have
        any questions.
      </p>

      <h3 className="font-display text-xl font-semibold text-rich-espresso pt-2">
        Information We Collect
      </h3>
      <p>
        We collect information you provide directly, such as your name, email
        address, shipping address, phone number, and payment details when you
        place an order. We also automatically collect certain data when you
        browse our site, including your IP address, browser type, device
        information, pages visited, and referring URLs. This data helps us
        understand how customers interact with our store so we can improve your
        experience.
      </p>

      <h3 className="font-display text-xl font-semibold text-rich-espresso pt-2">
        How We Use Your Information
      </h3>
      <p>
        We use the information we collect to process and fulfill your orders,
        communicate with you about your purchases, send promotional emails (only
        if you have opted in), improve our website and product offerings, and
        prevent fraud. We do not sell, trade, or rent your personal information
        to third parties. We may share your data with trusted service providers
        who assist us in operating our website, processing payments, and
        delivering orders, but only to the extent necessary for them to perform
        these services.
      </p>

      <h3 className="font-display text-xl font-semibold text-rich-espresso pt-2">
        Cookies and Tracking
      </h3>
      <p>
        Our website uses cookies and similar tracking technologies to enhance
        your browsing experience, remember your preferences, and analyze site
        traffic. You can control cookie settings through your browser
        preferences. Disabling cookies may affect certain features of the site.
        We use analytics tools to understand aggregate visitor behavior, but
        these tools do not collect personally identifiable information without
        your consent.
      </p>

      <h3 className="font-display text-xl font-semibold text-rich-espresso pt-2">
        Data Security and Your Rights
      </h3>
      <p>
        We implement industry-standard security measures to protect your
        personal information, including SSL encryption for all transactions.
        However, no method of electronic transmission or storage is completely
        secure, and we cannot guarantee absolute security. You have the right to
        access, correct, or delete your personal information at any time by
        contacting us at hello@lushbyj.com. California residents and individuals
        in other applicable jurisdictions may have additional rights under local
        data protection laws. We will respond to all legitimate requests within
        30 days.
      </p>
    </div>
  );
}

function TermsOfService() {
  return (
    <div className="space-y-6 font-body text-warm-taupe leading-relaxed text-sm sm:text-base">
      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-rich-espresso">
        Terms of Service
      </h2>
      <p className="text-xs text-warm-taupe/60">Last updated: March 1, 2026</p>

      <p>
        Welcome to Lush by J. By accessing or using our website and purchasing
        our products, you agree to be bound by these Terms of Service. Please
        read them carefully before using our site. If you do not agree with any
        part of these terms, you should not use our website or services. We
        reserve the right to update these terms at any time, and continued use of
        the site constitutes acceptance of any changes.
      </p>

      <h3 className="font-display text-xl font-semibold text-rich-espresso pt-2">
        Products and Pricing
      </h3>
      <p>
        All products displayed on our website are subject to availability. We
        make every effort to accurately describe and photograph our products, but
        we cannot guarantee that your screen will display colors exactly as they
        appear in person. Prices are listed in US dollars and are subject to
        change without notice. We reserve the right to limit order quantities and
        to refuse or cancel any order at our discretion, including orders that
        appear to be placed by resellers or that use fraudulent payment methods.
      </p>

      <h3 className="font-display text-xl font-semibold text-rich-espresso pt-2">
        Intellectual Property
      </h3>
      <p>
        All content on this website, including but not limited to text, graphics,
        logos, images, product descriptions, and the Lush by J brand identity, is
        the exclusive property of Lush by J and is protected by applicable
        intellectual property laws. You may not reproduce, distribute, modify, or
        create derivative works from any content on this site without our
        express written permission. Unauthorized use of our intellectual property
        may result in legal action.
      </p>

      <h3 className="font-display text-xl font-semibold text-rich-espresso pt-2">
        Limitation of Liability
      </h3>
      <p>
        Lush by J provides its products and website on an &ldquo;as is&rdquo;
        basis. While we strive for the highest quality in everything we do, we
        make no warranties, express or implied, regarding the merchantability or
        fitness of our products for a particular purpose. In no event shall Lush
        by J be liable for any indirect, incidental, special, or consequential
        damages arising from the use of our products or website. Our total
        liability for any claim shall not exceed the amount you paid for the
        product in question.
      </p>

      <h3 className="font-display text-xl font-semibold text-rich-espresso pt-2">
        Governing Law
      </h3>
      <p>
        These Terms of Service are governed by and construed in accordance with
        the laws of the United States. Any disputes arising from these terms or
        your use of our website shall be resolved through binding arbitration in
        accordance with applicable rules. By using our site, you consent to this
        dispute resolution process. If any provision of these terms is found to
        be unenforceable, the remaining provisions will continue in full force
        and effect.
      </p>
    </div>
  );
}

function ReturnPolicy() {
  return (
    <div className="space-y-6 font-body text-warm-taupe leading-relaxed text-sm sm:text-base">
      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-rich-espresso">
        Return Policy
      </h2>
      <p className="text-xs text-warm-taupe/60">Last updated: March 1, 2026</p>

      <p>
        At Lush by J, we want you to be completely satisfied with your purchase.
        We understand that sometimes a product may not meet your expectations,
        and we are here to make the process as smooth as possible. Please review
        our return policy below for details on how to initiate a return or
        exchange.
      </p>

      <h3 className="font-display text-xl font-semibold text-rich-espresso pt-2">
        Return Eligibility
      </h3>
      <p>
        Unopened and unused products may be returned within 30 days of delivery
        for a full refund to your original payment method. Items must be in their
        original, sealed packaging and in resalable condition. Unfortunately, we
        cannot accept returns on opened or used products for hygiene and safety
        reasons, as our products are applied directly to the skin. If you
        received a damaged or defective item, please contact us within 7 days of
        delivery and we will arrange a replacement or refund at no additional
        cost.
      </p>

      <h3 className="font-display text-xl font-semibold text-rich-espresso pt-2">
        How to Initiate a Return
      </h3>
      <p>
        To begin a return, email us at hello@lushbyj.com with your order number,
        the item you wish to return, and the reason for the return. Our customer
        care team will respond within 24 hours with a return authorization and
        shipping instructions. Please do not send items back without first
        obtaining a return authorization, as unauthorized returns may not be
        processed. Return shipping costs are the responsibility of the customer
        unless the return is due to an error on our part or a defective product.
      </p>

      <h3 className="font-display text-xl font-semibold text-rich-espresso pt-2">
        Refund Processing
      </h3>
      <p>
        Once we receive your returned item and verify it meets our return
        criteria, we will process your refund within 5-7 business days. Refunds
        are issued to the original payment method used at checkout. Please allow
        an additional 3-5 business days for the refund to appear on your
        statement, depending on your financial institution. Gift card purchases
        will be refunded as store credit.
      </p>

      <h3 className="font-display text-xl font-semibold text-rich-espresso pt-2">
        Exchanges
      </h3>
      <p>
        If you would like to exchange a product for a different item, please
        initiate a return as described above and place a new order for the
        desired product. This ensures the fastest processing time and guarantees
        availability of your preferred item. If you have any questions about
        which product might be right for you, our team is happy to help you find
        your perfect match before you reorder.
      </p>
    </div>
  );
}

export default function PoliciesContent() {
  const [activeTab, setActiveTab] = useState<TabId>("privacy");

  return (
    <>
      {/* ---- Hero ---- */}
      <section className="relative py-24 sm:py-32 bg-hero-gradient overflow-hidden">
        <div
          className="sparkle-container absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          <span className="sparkle" style={{ top: "15%", left: "12%" }} />
          <span className="sparkle" style={{ top: "30%", right: "16%" }} />
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <p className="font-script text-3xl text-rose-chrome mb-3">
            the fine print
          </p>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-rich-espresso mb-6">
            Our Policies
          </h1>
          <div className="divider-gold" />
          <p className="font-body text-lg text-warm-taupe max-w-2xl mx-auto mt-6">
            Transparency is one of our core values. Here you will find everything
            about how we handle your data, our terms, and our return process.
          </p>
        </div>
      </section>

      {/* ---- Tab Navigation + Content ---- */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto px-6">
          {/* Tab Bar */}
          <div
            className="flex flex-wrap justify-center gap-2 mb-12"
            role="tablist"
            aria-label="Policy sections"
          >
            {TABS.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls={`panel-${tab.id}`}
                id={`tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={[
                  "px-6 py-3 rounded-full font-body text-sm font-semibold uppercase tracking-wider transition-all duration-200",
                  activeTab === tab.id
                    ? "bg-rose-chrome text-white shadow-md"
                    : "bg-soft-blush/40 text-warm-taupe hover:bg-soft-blush/70 hover:text-rich-espresso",
                ].join(" ")}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Panels */}
          <div
            id={`panel-${activeTab}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeTab}`}
            className="bg-white/60 backdrop-blur-sm rounded-2xl border border-soft-blush/40 p-8 sm:p-12"
          >
            {activeTab === "privacy" && <PrivacyPolicy />}
            {activeTab === "terms" && <TermsOfService />}
            {activeTab === "returns" && <ReturnPolicy />}
          </div>
        </div>
      </section>
    </>
  );
}
