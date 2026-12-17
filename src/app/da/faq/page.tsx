import Link from "next/link";

const faqs = [
  {
    question: "Hvad er BSC Live Chat?",
    answer: "BSC Live Chat er en chatløsning til hjemmesider, der kombinerer menneskelig kundeservice med AI-svar, leadgenerering og tidsbestilling."
  },
  {
    question: "Hvordan fungerer AI-chatten?",
    answer: "AI kan automatisk besvare almindelige kundespørgsmål ud fra virksomhedens oplysninger, når automatiske svar er aktiveret."
  },
  {
    question: "Kan kunder booke aftaler via livechat?",
    answer: "Ja. Virksomheder med aktiveret tidsbestilling kan lade kunder anmode om og booke ledige tider via chatten."
  },
  {
    question: "Tilbyder I en gratis prøveperiode?",
    answer: "Ja. BSC Live Chat tilbyder 2 måneders gratis prøveperiode, så I kan opleve fordelene ved menneskelig livechat, AI-assistance og automatisk tidsbestilling, før I beslutter jer for at fortsætte."
  },
  {
    question: "Hvad indeholder den gratis prøveperiode på 2 måneder?",
    answer: "Den gratis prøveperiode inkluderer 30 automatiske AI-svar pr. måned på planer med AI, ubegrænset livechat med medarbejdere på relevante planer, én agentplads og adgang til funktioner i den valgte plan. Vilkårene bekræftes før aktivering."
  },
  {
    question: "Hvad sker der, når de 30 gratis AI-svar er brugt?",
    answer: "Automatiske AI-svar stopper, indtil den månedlige kvote nulstilles. Menneskelig livechat kan fortsat bruges på planer, der inkluderer adgang til menneskelig chat."
  },
  {
    question: "Kan jeg købe ekstra AI-svarkreditter?",
    answer: "Ja. Kontakt BSC Live Chat for at anmode om ekstra AI-kreditter. Priser og tilgængelighed bekræftes inden køb."
  },
  {
    question: "Kan jeg tilpasse chat-widgetten?",
    answer: "Ja. Chat-widgetten kan vise virksomhedens navn, og understøttede indstillinger for udseende og velkomstbesked kan tilpasses."
  },
  {
    question: "Kan mine medarbejdere besvare kundechats?",
    answer: "Ja. Menneskelig chatadgang er tilgængelig på abonnementer, der omfatter chatrettigheder for agenter."
  },
  {
    question: "Understøtter BSC Live Chat flere sprog?",
    answer: "Ja. BSC Live Chat understøtter flersproget kundekommunikation."
  },
  {
    question: "Er der en bindingsperiode?",
    answer: "Nej. BSC Live Chat kræver ingen fast bindingsperiode."
  },
  {
    question: "Hvordan fungerer betaling pr. kvalificeret lead?",
    answer: "Med denne plan betaler din virksomhed for kvalificerede kundehenvendelser, der genereres via BSC Live Chat. Kriterier for kvalificering og priser aftales, før tjenesten starter."
  },
  {
    question: "Hvordan fungerer betaling pr. bekræftet aftale?",
    answer: "Med denne plan betaler din virksomhed for bekræftede aftaler, der bookes via BSC Live Chat. Gældende bookinggebyrer og priser aftales før aktivering."
  },
  {
    question: "Hvordan fungerer betaling pr. chat?",
    answer: "Med denne plan betaler din virksomhed for berettigede kundechats, der håndteres via BSC Live Chat. Kriterier og priser aftales før aktivering."
  },
  {
    question: "Hvordan får jeg priser på disse planer?",
    answer: "Kontakt BSC Live Chat for at få priser på betaling pr. kvalificeret lead, pr. bekræftet aftale eller pr. chat. Planerne har ingen fast bindingsperiode."
  },
  {
    question: "Hvordan kommer jeg i gang?",
    answer: "Besøg siden med gratis prøveperiode for at anmode om 2 måneders gratis prøveperiode."
  }
];

export default function DanishFAQPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="mb-4 text-4xl font-bold">Ofte stillede spørgsmål</h1>
      <p className="mb-10 text-lg">
        Find svar på almindelige spørgsmål om BSC Live Chat.
      </p>
      <div className="space-y-4">
        {faqs.map((faq) => (
          <details key={faq.question} className="rounded-xl border p-5">
            <summary className="cursor-pointer font-semibold">
              {faq.question}
            </summary>
            <p className="mt-3 leading-7">{faq.answer}</p>
          </details>
        ))}
      </div>
      <p className="mt-10">
        Har du flere spørgsmål? <Link href="/da/contact" className="underline">Kontakt os</Link>.
      </p>
    </main>
  );
}









