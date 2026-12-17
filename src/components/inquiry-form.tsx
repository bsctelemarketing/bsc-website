
"use client";

import { FormEvent, useState } from "react";

type InquiryFormProps = {
  kind?: "trial" | "contact" | "free";
  defaultPlan?: string;
  lang?: "en" | "da";
};

export function InquiryForm({
  kind = "trial",
  defaultPlan = "Self-Service Human + AI",
  lang = "en",
}: InquiryFormProps) {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const isDanish = lang === "da";
  const isTrial = kind === "trial" || kind === "free";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");

    const form = event.currentTarget;
    const data = new FormData(form);

    data.set(
      "request_type",
      isTrial ? "2-Month Free Trial" : "Contact Request"
    );

    data.set(
      "_subject",
      isTrial
        ? "New BSC Live Chat 2-Month Free Trial Request"
        : "New BSC Live Chat Contact Request"
    );

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) throw new Error();

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="form-success" role="status">
        <span>✓</span>
        <h2>
          {isDanish
            ? "Tak, fordi du kontaktede os."
            : "Thank you for contacting us."}
        </h2>
        <p>
          {isDanish
            ? isTrial
              ? "Dine oplysninger er blevet sendt til Business Solution Center. Vi kontakter dig om din gratis prøveperiode på 2 måneder med BSC Live Chat."
              : "Dine oplysninger er blevet sendt til Business Solution Center. Vi kontakter dig vedrørende din henvendelse."
            : isTrial
              ? "Your information has been sent to Business Solution Center. We will contact you about your 2-month BSC Live Chat free trial."
              : "Your information has been sent to Business Solution Center. We will contact you about your inquiry."}
        </p>
      </div>
    );
  }

  return (
    <form
      className="form-card control-panel"
      action="https://formspree.io/f/myeyjqyr"
      method="POST"
      onSubmit={submit}
    >
      <div className="field full">
        <strong>
          {isDanish
            ? "2 måneder gratis – tid til at opleve reelle resultater. Inkluderer 30 automatiske AI-svar pr. måned på planer med AI, ubegrænset livechat på relevante planer og én agentplads."
            : "2 Months Free — Real Time to See Real Results."}
        </strong>
        <p>
          {isDanish
            ? "Oplev fordelene ved BSC Live Chat, og vurder resultaterne for din virksomhed, før du vælger at fortsætte."
            : "Experience the benefits of BSC Live Chat and evaluate the results for your business before deciding to continue. The trial includes 30 automatic AI responses per month on AI-enabled plans, unlimited human live chats on eligible plans and one agent seat."}
        </p>
      </div>

      <div className="field">
        <label htmlFor={`${kind}-name`}>
          {isDanish ? "Fulde navn" : "Full name"}
        </label>
        <input id={`${kind}-name`} name="name" required maxLength={100} />
      </div>

      <div className="field">
        <label htmlFor={`${kind}-company`}>
          {isDanish ? "Virksomhedsnavn" : "Company name"}
        </label>
        <input id={`${kind}-company`} name="company" required maxLength={120} />
      </div>

      <div className="field">
        <label htmlFor={`${kind}-email`}>
          {isDanish ? "Virksomhedens e-mail" : "Business email"}
        </label>
        <input id={`${kind}-email`} name="email" type="email" required maxLength={160} />
      </div>

      <div className="field">
        <label htmlFor={`${kind}-phone`}>
          {isDanish ? "Telefonnummer" : "Phone number"}
        </label>
        <input id={`${kind}-phone`} name="phone" type="tel" maxLength={50} />
      </div>

      <div className="field full">
        <label htmlFor={`${kind}-website`}>
          {isDanish ? "Hjemmesideadresse" : "Website URL"}
        </label>
        <input
          id={`${kind}-website`}
          name="website"
          type="url"
          placeholder="https://"
          maxLength={300}
        />
      </div>

      <div className="field full">
        <label htmlFor={`${kind}-plan`}>
          {isDanish
            ? isTrial
              ? "Foretrukken løsning"
              : "Jeg er interesseret i"
            : isTrial
              ? "Preferred plan"
              : "I'm interested in"}
        </label>

        <select id={`${kind}-plan`} name="plan" defaultValue={defaultPlan}>
          <option value="Self-Service Human Live Chat">
            {isDanish ? "Selvbetjening med livechat (US $15)" : "Self-Service Human Live Chat (US $15)"}
          </option>
          <option value="Self-Service Human + AI">
            {isDanish ? "Selvbetjening med mennesker + AI (US $20)" : "Self-Service Human + AI (US $20)"}
          </option>

          <option value="BSC Human Chat Agents">
            {isDanish ? "BSC's menneskelige chatagenter" : "BSC Human Chat Agents"}
          </option>

          <option value="Pay Per Qualified Lead">
            {isDanish ? "Betaling pr. kvalificeret lead" : "Pay Per Qualified Lead"}
          </option>

          <option value="Pay Per Confirmed Appointment">
            {isDanish ? "Betaling pr. bekræftet aftale" : "Pay Per Confirmed Appointment"}
          </option>

          <option value="Pay Per Chat">
            {isDanish ? "Betaling pr. chat" : "Pay Per Chat"}
          </option>

          <option value="BSC Referral Partner Program">
            {isDanish ? "BSC-henvisningspartnerprogram" : "BSC Referral Partner Program"}
          </option>

          <option value="BSC Reseller / Service Partner Program">
            {isDanish ? "BSC-forhandler-/servicepartnerprogram" : "BSC Reseller / Service Partner Program"}
          </option>

          <option value="Help me choose">
            {isDanish ? "Hjælp mig med at vælge" : "Help me choose"}
          </option>
        </select>
      </div>

      <div className="field full">
        <label htmlFor={`${kind}-message`}>
          {isDanish
            ? isTrial
              ? "Hvad skal BSC Live Chat hjælpe med?"
              : "Hvordan kan vi hjælpe?"
            : isTrial
              ? "What would you like BSC Live Chat to handle?"
              : "How can we help?"}
        </label>

        <textarea
          id={`${kind}-message`}
          name="message"
          required={kind === "contact"}
          maxLength={3000}
        />
      </div>

      <input
        className="website-check"
        name="website_check"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <button
        className="button"
        type="submit"
        disabled={status === "sending"}
      >
        {status === "sending"
          ? isDanish
            ? "Sender…"
            : "Sending…"
          : isTrial
            ? isDanish
              ? "Anmod om 2 måneders gratis prøveperiode"
              : "Request My 2-Month Free Trial"
            : isDanish
              ? "Send besked"
              : "Send Message"}
      </button>

      {status === "error" && (
        <p className="form-error" role="alert">
          {isDanish
            ? "Vi kunne ikke sende dine oplysninger. Prøv igen, eller send en e-mail til info@bsctelemarketing.com."
            : "We couldn't send your information. Please try again or email info@bsctelemarketing.com."}
        </p>
      )}
    </form>
  );
}







