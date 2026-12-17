
import Link from "next/link";
import { CheckList, PageHero } from "@/components/page-shell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Priser",
};

const plans = [
  {
    name: "Selvbetjening med livechat",
    price: "US $15",
    unit: "pr. chataktiveret bruger / måned",
    text: "Til virksomheder, der ønsker, at deres egne medarbejdere besvarer chats uden AI.",
    items: [
      "Kundeadministrator- eller agentkonto",
      "Ubegrænset livechat med medarbejdere",
      "Adgang fra mobil og computer",
      "Sporing af besøgende på hjemmesiden",
      "Kundetilfredshedsundersøgelser",
      "Manuel tidsbestilling",
      "Adgang til samtaler og leads",
      "2 måneders gratis prøveperiode",
      "Livechat-widget med jeres virksomhedsnavn",
      "Ingen bindingsperiode",
      "AI-funktioner er ikke inkluderet",
    ],
  },
  {
    name: "Selvbetjening med mennesker + AI",
    price: "US $20",
    unit: "pr. chataktiveret bruger / måned",
    text: "Til virksomheder, der ønsker, at deres egne medarbejdere besvarer chats med hjælp fra AI.",
    items: [
      "Kundeadministrator- eller agentkonto",
      "AI-assisterede chatfunktioner", "400 automatiske AI-svar pr. måned ved betalt abonnement", "30 automatiske AI-svar pr. måned i prøveperioden",
      "AI-drevet tidsbestilling døgnet rundt",
      "Tidsbestilling via virksomhedens egne chatmedarbejdere",
      "Administration af aftaler og tidsbestilling",
      "Adgang til samtaler og leads",
      "2 måneders gratis prøveperiode",
      "Livechat-widget med jeres virksomhedsnavn",
      "Ingen bindingsperiode",
    ],
  },
  {
    name: "Betaling pr. kvalificeret lead",
    price: "Kontakt os",
    unit: "fleksibel pris pr. lead",
    text: "Til virksomheder, der ønsker, at BSC-agenter omdanner samtaler til kvalificerede forretningsmuligheder.",
    items: [
      "Betal kun for kvalificerede leads",
      "Intet månedligt abonnement",
      "Aftalte kvalifikationskriterier",
      "Menneskelig chatdækning",
      "Mulighed for 2 måneders prøveperiode",
      "Livechat-widget med jeres virksomhedsnavn",
      "Ingen bindingsperiode",
    ],
  },
  {
    name: "Betaling pr. bekræftet aftale",
    price: "Kontakt os",
    unit: "intet månedligt abonnement",
    text: "Gør besøgende på hjemmesiden til bookede aftaler med AI og BSC's chatmedarbejdere. Betal kun for kvalificerede, godkendte aftaler uden et månedligt abonnement.",
    items: [
      "AI-drevet tidsbestilling døgnet rundt",
      "BSC's chatmedarbejdere booker aftaler for besøgende",
      "Indsamling af kundeoplysninger og leads",
      "Overblik over aftaler og gennemsigtig fakturering",
      "Intet månedligt abonnement",
      "Mulighed for 2 måneders prøveperiode",
      "Livechat-widget med jeres virksomhedsnavn",
      "Ingen bindingsperiode",
    ],
  },
  {
    name: "Betaling pr. chat",
    price: "Kontakt os",
    unit: "brugsbaseret pris",
    text: "Til virksomheder, der foretrækker en enkel pris baseret på håndterede livechat-samtaler.",
    items: [
      "Samtaler håndteret af mennesker",
      "Intet månedligt abonnement",
      "AI-drevet tidsbestilling",
      "Tidsbestilling via BSCs chatmedarbejdere",
      "Fleksibel dækning",
      "Tydelig aktivitetsoversigt",
      "Mulighed for 2 måneders prøveperiode",
      "Livechat-widget med jeres virksomhedsnavn",
      "Ingen bindingsperiode",
    ],
  },
];

export default function Pricing() {
  return (
    <main>
      <PageHero
        eyebrow="Enkle priser"
        title="Start med den model, der passer til jeres virksomhed."
        text="Udforsk vores fleksible betalingsmodeller, og oplev, hvordan BSC Live Chat kan hjælpe jeres virksomhed."
      />

      <section className="section">
        <div className="container" style={{ marginBottom: "32px" }}>
          <h2>2 måneder gratis – tid til at opleve reelle resultater.</h2>

          <p>
            Vi mener, at virksomheder har brug for tid til at
            opleve fordelene ved livechat med medarbejdere og AI.
            Vores prøveperiode på 2 måneder giver jer mulighed
            for at engagere besøgende på hjemmesiden, skabe
            flere kundehenvendelser, automatisere tidsbestilling
            og vurdere resultaterne, før I beslutter jer for at
            fortsætte. Prøveperioden inkluderer én agentplads og ubegrænset livechat med medarbejdere på relevante planer. Prøveperioder med AI inkluderer 30 automatiske AI-svar pr. måned.
          </p>
        </div>

        <div className="container price-grid">
          {plans.map((p, i) => (
            <article
              className={i === 1 ? "price-card featured" : "price-card"}
              key={p.name}
            >
              <h3>{p.name}</h3>
              <div className="price">{p.price}</div>
              <small>{p.unit}</small>
              <p>{p.text}</p>

              <CheckList items={p.items} />

              <Link className="button" href="/da/free-trial">
                {i < 2
                  ? "Start 2 måneders gratis prøveperiode"
                  : "Anmod om 2 måneders prøveperiode"}
              </Link>
            </article>
          ))}
        </div>

        <p className="pricing-note">
          Alle priser er angivet i USD, medmindre andet er aftalt.
          Vilkår for prøveperioden, grænser for AI-brug,
          brugsbaserede omkostninger og servicedækning
          bekræftes under kontoopsætningen.
        </p>
      </section>
    </main>
  );
}




