"use client";

import { useState } from "react";
import { site, whatsappLink } from "@/config/site";
import type { PropertyCategory } from "@/data/properties";

const inquiryOptions: Array<{ value: PropertyCategory | "general"; label: string }> = [
  { value: "shortlet", label: "Shortlet stay" },
  { value: "event", label: "Pool / Gym / BBQ event" },
  { value: "annual", label: "Annual rent" },
  { value: "sale", label: "Commercial / Warehouse / Sale" },
  { value: "general", label: "Something else" },
];

export function InquiryForm({
  initialCategory,
  propertyName,
  propertyInquiryFollowUp,
}: {
  initialCategory?: PropertyCategory;
  propertyName?: string;
  propertyInquiryFollowUp?: string;
}) {
  const [sent, setSent] = useState(false);

  function submitInquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const type = String(formData.get("type") ?? "general");
    const message = String(formData.get("message") ?? "").trim();
    if (!name) return;
    const category = inquiryOptions.find((option) => option.value === type)?.label ?? "General inquiry";
    const text = propertyInquiryFollowUp
      ? `Hello ZephyrPlace, my name is ${name}. I am enquiring about ${propertyName ? `${propertyName} (${category})` : category}. ${propertyInquiryFollowUp}${message ? ` Additional details: ${message}` : ""}`
      : `Hello ZephyrPlace, my name is ${name}. I am enquiring about ${propertyName ? `${propertyName} (${category})` : category}.${message ? ` ${message}` : ""}`;
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form className="inquiry-form" onSubmit={submitInquiry}>
      <label>
        <span>Your name</span>
        <input autoComplete="name" name="name" placeholder="How should we address you?" required />
      </label>
      <label>
        <span>What are you interested in?</span>
        <select defaultValue={initialCategory ?? "general"} name="type">
          {inquiryOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
      </label>
      <label>
        <span>A note for us <i>Optional</i></span>
        <textarea name="message" placeholder="Tell us what you have in mind..." rows={3} />
      </label>
      <button className="button button-dark form-submit" type="submit">
        {sent ? "Continue your WhatsApp inquiry" : "Start an inquiry"} <span aria-hidden="true">↗</span>
      </button>
      <p className="form-note">Your message opens in WhatsApp so our team can help directly.</p>
      <a className="form-direct" href={`tel:${site.displayPhone.replace(/\s/g, "")}`}>Prefer to call? {site.displayPhone}</a>
    </form>
  );
}
