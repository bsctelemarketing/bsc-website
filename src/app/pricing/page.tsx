
import Link from "next/link";
import { CheckList, PageHero } from "@/components/page-shell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing",
};

const plans = [
  {
    name: "Self-Service Human Live Chat",
    price: "US $15",
    unit: "per chat-enabled user / month",
    text: "For businesses that want their own staff to communicate directly with website visitors without AI.",
    items: [
      "Client administrator or agent seat",
      "Unlimited human live chats",
      "Mobile and desktop access",
      "Website visitor tracking",
      "Customer satisfaction surveys",
      "Manual appointment booking",
      "Conversation and lead access",
      "2-month free trial",
      "Live chat widget branded with your company name",
      "No fixed contract",
      "AI features not included",
    ],
  },
  {
    name: "Self-Service Human + AI",
    price: "US $20",
    unit: "per chat-enabled user / month",
    text: "For businesses that want their own staff to answer chats with AI support.",
    items: [
      "Client administrator or agent seat",
      "AI-assisted chat features", "400 automatic AI responses per month on paid subscription", "30 automatic AI responses per month during free trial",
      "24/7 AI-powered appointment booking",
      "Human appointment booking by your own chat agents",
      "Appointment management and scheduling",
      "Conversation and lead access",
      "2-month free trial",
      "Live chat widget branded with your company name",
      "No fixed contract",
    ],
  },
  {
    name: "Pay Per Qualified Lead",
    price: "Contact us",
    unit: "flexible lead pricing",
    text: "For businesses that want BSC agents to turn conversations into qualified opportunities.",
    items: [
      "Pay only for qualified leads",
      "No monthly subscription required",
      "Agreed qualification criteria",
      "Human chat coverage",
      "2-month trial available",
      "Live chat widget branded with your company name",
      "No fixed contract",
    ],
  },
  {
    name: "Pay Per Confirmed Appointment",
    price: "Contact us",
    unit: "no monthly subscription",
    text: "Turn website visitors into scheduled appointments with AI and BSC human agents. Pay only for eligible approved appointments, with no monthly subscription.",
    items: [
      "24/7 AI-powered appointment booking",
      "BSC human agents book appointments for visitors",
      "Lead capture and customer information collection",
      "Appointment tracking and transparent billing",
      "No monthly subscription required",
      "2-month trial available",
      "Live chat widget branded with your company name",
      "No fixed contract",
    ],
  },
  {
    name: "Pay Per Chat",
    price: "Contact us",
    unit: "usage-based pricing",
    text: "For businesses that prefer a simple charge based on handled live-chat sessions.",
    items: [
      "Human-handled conversations",
      "No monthly subscription required",
      "AI-powered appointment booking",
      "Appointment booking by BSC human agents",
      "Flexible coverage",
      "Clear activity records",
      "2-month trial available",
      "Live chat widget branded with your company name",
      "No fixed contract",
    ],
  },
];

export default function Pricing() {
  return (
    <main>
      <PageHero
        eyebrow="Straightforward pricing"
        title="Start with the model that fits your business."
        text="Explore our flexible pricing plans and discover how BSC Live Chat can support your business."
      />

      <section className="section">
        <div className="container" style={{ marginBottom: "32px" }}>
          <h2>2 Months Free — Real Time to See Real Results.</h2>

          <p>
            We believe businesses need enough time to experience
            the real benefits of human and AI-powered live chat.
            Our 2-month trial gives you time to engage website
            visitors, capture opportunities, automate appointment
            booking and evaluate the results for your business
            before deciding to continue. The trial includes one agent seat and unlimited human live chats on eligible plans. AI-enabled trials include 30 automatic AI responses per month.
          </p>

          <p>
            Want to learn more before choosing a plan? Explore our{" "}
            <Link className="text-link" href="/live-chat/human-ai">
              Human + AI Live Chat and Appointment Booking
            </Link>{" "}
            features and discover how BSC can support your business.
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

              <Link className="button" href="/free-trial">
                {i < 2
                  ? "Start Your 2-Month Free Trial"
                  : "Request Your 2-Month Trial"}
              </Link>
            </article>
          ))}
        </div>

        <p className="pricing-note">
          All prices shown in USD unless otherwise agreed.
          Trial conditions, AI usage limits, usage-based charges
          and service coverage are confirmed during account setup.
        </p>
      </section>
    </main>
  );
}




