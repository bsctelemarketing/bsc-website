import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, CheckList } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Human + AI Live Chat & Appointment Booking",
  description:
    "Combine human live chat, automatic AI responses, lead capture and AI appointment booking with BSC Live Chat. Start your 2-month free trial.",
  alternates: {
    canonical: "https://www.bsctelemarketing.com/live-chat/human-ai",
  },
};

const features = [
  {
    title: "Human Live Chat",
    description:
      "Your staff can answer website visitors from a computer or mobile device, providing personalized customer support.",
  },
  {
    title: "Automatic AI Responses",
    description:
      "Answer customer questions using your approved business information, even when your team is unavailable.",
  },
  {
    title: "AI Appointment Booking",
    description:
      "Let visitors book available appointment times through AI chat when appointment booking is enabled.",
  },
  {
    title: "Lead Capture",
    description:
      "Collect customer contact details and inquiries so your team can follow up with potential customers.",
  },
  {
    title: "Multilingual Customer Support",
    description:
      "Communicate with website visitors in multiple languages and help your business reach more customers.",
  },
  {
    title: "Website Visitor Analytics",
    description:
      "Monitor monthly website visitors, customer conversations and engagement through your client dashboard.",
  },
];

export default function HumanAiLiveChat() {
  return (
    <main>
      <PageHero
        eyebrow="AI & Human Live Chat for Small Businesses"
        title="Human + AI Live Chat and Appointment Booking for Small Businesses"
        text="Answer customer questions, capture inquiries, and book appointments through your website. BSC combines live chat for your team with automatic AI responses, helping you assist visitors even when your staff is unavailable."
      />

      <section className="section">
        <div className="container">
          <div className="button-row">
            <Link className="button" href="/free-trial">
              Start Your 2-Month Free Trial
            </Link>
            <Link className="text-link" href="/pricing">
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Human + AI Live Chat</span>
            <h2>Everything your business needs for better website conversations.</h2>
            <p>
              Help customers get answers, connect with your team,
              and request appointments directly from your website.
            </p>
          </div>

          <div className="content-grid">
            {features.map((feature) => (
              <article className="info-card" key={feature.title}>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">AI Appointment Booking</span>
            <h2>Turn customer conversations into booked appointments.</h2>
            <p>
              Help customers schedule appointments without waiting
              for someone to answer the phone.
            </p>
          </div>

          <CheckList items={[
            "AI conversational appointment booking",
            "Available dates and time slots",
            "Configurable business hours",
            "Automatic confirmation or manual approval",
            "Appointment management through your Client Portal",
          ]}/>

          <div className="button-row">
            <Link className="text-link" href="/services">
              Explore All BSC Services
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Built for Small Businesses</span>
            <h2>Live chat that works for your industry.</h2>
            <p>
              Ideal for HVAC companies, plumbers, dental clinics,
              law firms, auto repair shops, cleaning companies,
              travel agencies, real estate agencies and other
              service-based businesses.
            </p>
          </div>

          <Link className="text-link" href="/industries">
            Explore Industries
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="control-panel">
            <span className="eyebrow">Special Promotional Offer</span>
            <h2>Get 2 Months of Free Live Chat</h2>
            <p>
              Apply for free access to BSC Live Chat and discover
              how Human + AI customer conversations can help
              your business.
            </p>

            <CheckList items={[
              "$0 monthly subscription fee for 2 months",
              "30 automatic AI responses per month on AI-enabled plans",
              "Unlimited human live chats on eligible plans",
              "One agent seat",
              "No credit card required",
              "Subject to BSC Admin approval",
              "No automatic conversion to a paid subscription",
            ]}/>

            <p>
              After two months, choose whether to continue
              with a paid plan or discontinue the service
              without obligation.
            </p>

            <div className="button-row">
              <Link className="button" href="/free-trial">
                Start Your 2-Month Free Trial
              </Link>
              <Link className="text-link" href="/live-chat/free-live-chat">Explore Free Live Chat</Link><Link className="text-link" href="/contact">
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading">
            <h2>Try BSC Live Chat on this website.</h2>
            <p>
              Open the live chat widget to ask questions about
              our services, pricing and appointment booking.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}















