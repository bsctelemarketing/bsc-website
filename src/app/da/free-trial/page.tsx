
import { CheckList, PageHero } from "@/components/page-shell";
import { InquiryForm } from "@/components/inquiry-form";
import { permanentRedirect } from "next/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "2 måneders gratis prøveperiode med livechat",
  description:
    "Prøv BSC Live Chat i 2 måneder. Oplev livechat med medarbejdere, automatiske AI-svar, leadgenerering og automatisk tidsbestilling.",
  alternates: {
    canonical: "https://www.bsctelemarketing.com/da/free-trial",
  },
};

export default async function Trial({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string }>;
}) {
  const params = await searchParams;

  if (params.plan === "free") {
    permanentRedirect("/da/free-trial");
  }

  return (
    <main>
      <PageHero
        eyebrow="2 måneders gratis prøveperiode"
        title="2 måneder gratis – tid til at opleve reelle resultater."
        text="Oplev, hvordan livechat med medarbejdere, AI-assistance og automatisk tidsbestilling kan hjælpe jeres virksomhed med at skabe flere kundehenvendelser, før I beslutter jer for at fortsætte med den valgte løsning. Prøveperioden inkluderer 30 automatiske AI-svar pr. måned på planer med AI, ubegrænset livechat med medarbejdere på relevante planer og én agentplads."
      />

      <section className="section">
        <div className="container form-wrap">
          <div>
            <span className="eyebrow">Hvorfor to måneder?</span>

            <h2>God tid til at opleve fordelene.</h2>

            <p>
              Vi mener, at virksomheder har brug for mere
              end et par dage til at vurdere fordelene ved
              livechat. Vores prøveperiode på 2 måneder
              giver jer tid til at engagere besøgende på
              hjemmesiden, modtage kundehenvendelser og
              opleve, hvordan BSC Live Chat passer ind i
              jeres daglige arbejde.
            </p>

            <span className="eyebrow">Hvad sker der bagefter?</span>

            <h2>En enkel og guidet start.</h2>

            <CheckList
              items={[
                "Vælg jeres foretrukne BSC Live Chat-løsning",
                "Vi gennemgår jeres virksomhed og bekræfter vilkårene for prøveperioden",
                "I modtager de nødvendige oplysninger til at oprette jeres konto",
                "Vi hjælper med chatopsætningen og widgetten til hjemmesiden",
                "Jeres prøveperiode på 2 måneder begynder, når tjenesten aktiveres",
                "Vurder resultaterne, før I beslutter jer for at fortsætte",
              ]}
            />

            <p className="muted">
              Der kræves ikke et kreditkort for at ansøge.
              Vilkår for prøveperioden, grænser for AI-brug,
              brugsbaserede omkostninger og servicedækning
              bekræftes under kontoopsætningen.
            </p>
          </div>

          <InquiryForm kind="trial" lang="da" />
        </div>
      </section>
    </main>
  );
}


