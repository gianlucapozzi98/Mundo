"use client";

import { useState } from "react";
import {
  GIFT_CUSTOMER_OPTIONS,
  GIFT_PACKAGE_OPTIONS,
  GIFT_QUANTITY_OPTIONS,
} from "@/lib/regali-aziendali";

const inputClass =
  "w-full px-4 py-3 bg-mundo-white border border-mundo-black/20 rounded-lg font-futura-400 text-mundo-black focus:outline-none focus:ring-2 focus:ring-mundo-black/40";
const labelClass = "block font-futura-500 font-medium text-mundo-black mb-2";

export function GiftQuoteForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle"
  );
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!privacyAccepted) return;
    setStatus("sending");
    const form = e.currentTarget;
    const formData = new FormData(form);
    try {
      const res = await fetch("/api/regali-aziendali", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          company: formData.get("company"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          customerType: formData.get("customerType"),
          packages: formData.getAll("packages"),
          quantity: formData.get("quantity"),
          deliveryDate: formData.get("deliveryDate"),
          message: formData.get("message"),
          website: formData.get("website"),
        }),
      });
      if (!res.ok) throw new Error("Errore invio");
      setStatus("done");
      form.reset();
      setPrivacyAccepted(false);
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="gift-name" className={labelClass}>
            Nome e cognome *
          </label>
          <input
            id="gift-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="gift-company" className={labelClass}>
            Azienda o negozio
          </label>
          <input
            id="gift-company"
            name="company"
            type="text"
            autoComplete="organization"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="gift-email" className={labelClass}>
            Email *
          </label>
          <input
            id="gift-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="gift-phone" className={labelClass}>
            Telefono
          </label>
          <input
            id="gift-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="gift-customer" className={labelClass}>
          Chi sei
        </label>
        <select
          id="gift-customer"
          name="customerType"
          defaultValue=""
          className={inputClass}
        >
          <option value="" disabled>
            Seleziona
          </option>
          {GIFT_CUSTOMER_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <fieldset>
        <legend className={labelClass}>Confezioni di interesse</legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {GIFT_PACKAGE_OPTIONS.map((option) => (
            <label
              key={option.id}
              className="flex items-start gap-3 rounded-lg border border-mundo-black/15 bg-mundo-white px-4 py-3 cursor-pointer has-[:checked]:border-mundo-black"
            >
              <input
                type="checkbox"
                name="packages"
                value={option.id}
                className="mt-1 w-4 h-4 shrink-0 accent-black"
              />
              <span className="font-futura-400 text-mundo-black text-[16px] leading-snug">
                {option.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="gift-quantity" className={labelClass}>
            Quantità indicativa
          </label>
          <select
            id="gift-quantity"
            name="quantity"
            defaultValue=""
            className={inputClass}
          >
            <option value="" disabled>
              Seleziona
            </option>
            {GIFT_QUANTITY_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="gift-date" className={labelClass}>
            Consegna entro il
          </label>
          <input
            id="gift-date"
            name="deliveryDate"
            type="date"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="gift-message" className={labelClass}>
          Raccontaci la tua idea
        </label>
        <textarea
          id="gift-message"
          name="message"
          rows={5}
          placeholder="Occasione, budget per confezione, biglietto personalizzato, consegna a più indirizzi…"
          className={`${inputClass} resize-y min-h-[120px]`}
        />
      </div>

      {/* Honeypot anti-spam, invisibile alle persone */}
      <div className="hidden" aria-hidden>
        <label htmlFor="gift-website">Sito web</label>
        <input
          id="gift-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="flex items-start gap-3">
        <input
          id="gift-privacy"
          name="privacy"
          type="checkbox"
          required
          checked={privacyAccepted}
          onChange={(e) => setPrivacyAccepted(e.target.checked)}
          className="mt-1 w-4 h-4 shrink-0 accent-black"
        />
        <label
          htmlFor="gift-privacy"
          className="font-futura-400 text-sm text-mundo-black/80"
        >
          Acconsento al trattamento dei dati personali nel rispetto di quanto
          stabilito dalla{" "}
          <a
            href="https://www.iubenda.com/privacy-policy/58280897"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Privacy Policy
          </a>
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "sending" || !privacyAccepted}
        className="group flex h-14 w-full items-center justify-center rounded border border-mundo-black/80 bg-transparent px-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-mundo-black/40 focus-visible:ring-offset-2 disabled:opacity-70"
      >
        {status === "sending" ? (
          <span className="font-futura-400 text-mundo-black/80">
            Invio in corso...
          </span>
        ) : status === "done" ? (
          <span className="font-futura-500 text-mundo-black">
            Richiesta inviata, ti rispondiamo a breve
          </span>
        ) : status === "error" ? (
          <span className="font-futura-400 text-red-600">
            Si è verificato un errore. Riprova o scrivi a info@mundogin.com
          </span>
        ) : (
          <span className="flex flex-row items-center justify-center gap-4 transition-all duration-300 group-hover:gap-8">
            <span className="transition-all duration-500 ease-in group-hover:rotate-[700deg]">
              <img
                src="/images/aereo%20invia.png"
                alt=""
                width={100}
                height={100}
                className="h-8 w-8 object-contain"
                loading="lazy"
              />
            </span>
            <span className="font-futura-500 text-base text-mundo-black sm:text-lg">
              Richiedi il preventivo
            </span>
          </span>
        )}
      </button>
      <p role="status" className="sr-only">
        {status === "done"
          ? "Richiesta inviata"
          : status === "error"
            ? "Errore invio"
            : ""}
      </p>
    </form>
  );
}
