
import { CheckList, PageHero } from "@/components/page-shell";
import { InquiryForm } from "@/components/inquiry-form";
import { permanentRedirect } from "next/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "2-Month Free Live Chat Trial | Human + AI",
  description:
    "Try BSC Human + AI Live Chat for 2 months. Experience human live chat, automatic AI responses, lead capture and automated appointment booking.",
  alternates: {
    canonical: "https://www.bsctelemarketing.com/free-trial",
  },
};

export default async function Trial({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string }>;
}) {
  const params = await searchParams;

  if (params.plan === "free") {
    permanentRedirect("/free-trial");
  }

  return (
    <main>
      <PageHero
        eyebrow="2-Month Free Trial"
        title="2 Months Free — Real Time to See Real Results."
        text="Experience how human live chat, AI assistance and automated appointment booking can help your business capture more opportunities before deciding to continue with your chosen plan. The trial includes 30 automatic AI responses per month on AI-enabled plans, unlimited human live chats on eligible plans and one agent seat."
      />

      <section className="section">
        <div className="container form-wrap">
          <div>
            <span className="eyebrow">Why two months?</span>

            <h2>Enough time to experience the benefits.</h2>

            <p>
              We believe businesses need more than a few days
              to evaluate the benefits of live chat. Our
              2-month trial gives you time to engage website
              visitors, capture customer inquiries and see
              how BSC Live Chat fits into your daily operations.
            </p>

            <span className="eyebrow">What happens next</span>

            <h2>A simple, guided start.</h2>

            <CheckList
              items={[
                "Choose your preferred BSC Live Chat plan",
                "We review your business and confirm your trial conditions",
                "You receive the information needed to create your account",
                "We help prepare your chat setup and website widget",
                "Your 2-month trial begins when your service is activated",
                "Evaluate the results before deciding to continue",
              ]}
            />

            <p className="muted">
              No credit card is required to apply.
              Trial conditions, AI usage limits, usage-based
              charges and service coverage are confirmed
              during account setup.
            </p>
          </div>

          <InquiryForm kind="trial" />
        </div>
      </section>
    </main>
  );
}


