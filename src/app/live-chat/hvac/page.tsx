import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, CheckList } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Live Chat & AI Appointment Booking for HVAC Companies",
  description:
    "Help your HVAC business capture service inquiries, answer customer questions and book appointments with BSC Human + AI Live Chat. Start your 2-month free trial.",
  alternates: {
    canonical: "https://www.bsctelemarketing.com/live-chat/hvac",
  },
  openGraph: {
    title: "Live Chat & AI Appointment Booking for HVAC Companies",
    description:
      "Capture HVAC service inquiries, support customers and schedule appointments with human live chat and AI.",
    url: "https://www.bsctelemarketing.com/live-chat/hvac",
    type: "website",
    siteName: "BSC Live Chat",
  },
  twitter: {
    card: "summary_large_image",
    title: "Live Chat & AI Appointment Booking for HVAC Companies",
    description:
      "Help your HVAC business capture leads and schedule service appointments with human and AI live chat.",
  },
};

export default function HVACLiveChatPage() {
  return (
    <main>
      <PageHero
        eyebrow="Live Chat for HVAC Companies"
        title="Human + AI Live Chat and Appointment Booking for HVAC Businesses"
        text="Help customers request heating, ventilation and air conditioning services directly from your website, even when your team is busy or unavailable."
      />

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Capture more HVAC inquiries</span>
            <h2>Keep your website working while your technicians are busy.</h2>
            <p>
              Customers searching for heating repairs, air conditioning
              installation or preventive maintenance often have questions
              before contacting an HVAC company.
            </p>
            <p>
              BSC Live Chat combines real-time human conversations with
              automatic AI responses to help your business engage visitors
              and collect service requests.
            </p>

            <CheckList items={[
              "Capture heating and cooling service inquiries",
              "Collect customer contact and service location details",
              "Answer common questions about HVAC services",
              "Capture inquiries outside normal business hours",
              "Let your own employees answer live chats",
              "Support multilingual customer conversations"
            ]}/>
          </div>

          <div className="control-panel">
            <h3>Example HVAC conversation</h3>
            <p><strong>Customer:</strong> My air conditioner is not cooling. Can I schedule a service appointment?</p>
            <p><strong>AI Assistant:</strong> I can help you check available appointment times. May I have your service location?</p>
            <p>
              BSC can collect the information your team needs and
              help customers request an available appointment.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">AI Appointment Booking</span>
            <h2>Make HVAC service scheduling easier.</h2>
            <p>
              With appointment booking enabled, customers can request
              available service appointments directly through your website.
            </p>
          </div>

          <div className="cards four">
            <article className="service-card">
              <h3>Heating repairs</h3>
              <p>Collect furnace and heating system service requests.</p>
            </article>

            <article className="service-card">
              <h3>Air conditioning</h3>
              <p>Help customers request cooling system inspections and repairs.</p>
            </article>

            <article className="service-card">
              <h3>HVAC installation</h3>
              <p>Capture installation inquiries and consultation requests.</p>
            </article>

            <article className="service-card">
              <h3>Preventive maintenance</h3>
              <p>Help customers schedule routine HVAC maintenance visits.</p>
            </article>
          </div>

          <div className="control-panel" style={{marginTop:"32px"}}>
            <h3>Three convenient booking options</h3>
            <CheckList items={[
              "AI books appointments during website conversations",
              "Customers select available times through a booking form",
              "Human chat agents assist customers with appointment booking",
              "Configure business hours and appointment duration",
              "Choose automatic confirmation or manual approval"
            ]}/>
            <Link className="text-link" href="/live-chat/human-ai">
              Explore Human + AI Live Chat and Appointment Booking
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Website Visitor Tracking</span>
            <h2>Get more value from your HVAC marketing.</h2>
            <p>
              If your business invests in Google Ads, Facebook Ads or SEO,
              BSC Live Chat helps you engage visitors who may otherwise
              leave without contacting your company.
            </p>

            <CheckList items={[
              "Track monthly website visitor activity",
              "Monitor conversations and captured leads",
              "Review customer satisfaction feedback",
              "Understand customer service performance"
            ]}/>
          </div>

          <div className="control-panel">
            <h3>Start with 2 months of free live chat</h3>
            <CheckList items={[
              "30 automatic AI responses per month on AI-enabled plans",
              "Unlimited human live chats on eligible plans",
              "1 agent seat",
              "No fixed contract",
              "No automatic conversion to a paid plan",
              "Subject to BSC Admin approval"
            ]}/>

            <p>
              Appointment booking availability and pricing depend on
              your selected plan.
            </p>

            <div className="button-row">
              <Link className="button" href="/free-trial">
                Start Your 2-Month Free Trial
              </Link>
              <Link className="text-link" href="/pricing">
                Explore Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading">
            <h2>Frequently asked questions</h2>
          </div>

          <div className="content-grid">
            <article className="info-card">
              <h3>Can my HVAC employees answer live chats?</h3>
              <p>Yes. Your authorized staff can answer website conversations using their BSC accounts.</p>
            </article>

            <article className="info-card">
              <h3>Can AI respond after business hours?</h3>
              <p>Yes. Automatic AI responses can help answer approved business questions when your staff are unavailable, subject to your plan limits.</p>
            </article>

            <article className="info-card">
              <h3>Can customers book HVAC appointments online?</h3>
              <p>Yes. When appointment booking is enabled, customers can select available times based on your configured schedule.</p>
            </article>

            <article className="info-card">
              <h3>Does BSC offer a free live chat plan?</h3>
              <p>Yes. Eligible businesses can apply for two months of free live chat, subject to BSC approval and plan conditions.</p>
            </article>
          </div>

          <div className="button-row" style={{marginTop:"32px"}}>
            <Link className="button" href="/free-trial">
              Apply for Free Live Chat
            </Link>
            <Link className="text-link" href="/industries">
              Explore Other Industries
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}













