
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, CheckList } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Free Live Chat for Websites | 2-Month Free Trial",
  description:
    "Try free website live chat for 2 months with BSC. Get human live chat, 30 automatic AI responses per month on AI-enabled plans, lead capture and AI appointment booking.",
  alternates: {
    canonical:
      "https://www.bsctelemarketing.com/live-chat/free-live-chat",
  },
};

const features = [
  {
    title: "Free Website Chat Widget",
    description:
      "Add a live chat widget to your website during your free trial so visitors can ask questions and connect with your business.",
  },
  {
    title: "Human Live Chat",
    description:
      "Allow your team to answer website visitors directly from a computer or mobile device on eligible plans.",
  },
  {
    title: "24/7 AI Assistance",
    description:
      "Provide automatic answers using your approved business information, even outside business hours, within your monthly AI allowance.",
  },
  {
    title: "AI Appointment Booking",
    description:
      "Let website visitors book available appointments through AI chat when appointment booking is enabled.",
  },
  {
    title: "Lead Capture",
    description:
      "Collect customer contact information and service inquiries so your business can follow up with potential customers.",
  },
  {
    title: "Multilingual Live Chat",
    description:
      "Assist website visitors in multiple languages and make your business more accessible to international customers.",
  },
  {
    title: "Website Visitor Analytics",
    description:
      "Monitor website visitors and customer engagement through your BSC Client Portal.",
  },
  {
    title: "Customer Satisfaction",
    description:
      "Collect customer feedback through satisfaction surveys and identify opportunities to improve your customer service.",
  },
];

const faqs = [
  {
    question: "Is BSC Live Chat free?",
    answer:
      "BSC offers eligible businesses a 2-month free trial with no monthly subscription fee during the trial. It is not a permanently free plan. Any applicable usage-based charges and plan conditions are confirmed before activation.",
  },
  {
    question: "What is included in the free live chat trial?",
    answer:
      "The trial includes 30 automatic AI responses per month on AI-enabled plans, one agent seat and unlimited human live chats on eligible plans. Additional features depend on your selected service plan.",
  },
  {
    question: "Can I use live chat on my phone?",
    answer:
      "Yes. On eligible plans, your team can answer website visitors using a computer or mobile device.",
  },
  {
    question: "Can the AI chatbot book appointments?",
    answer:
      "Yes. When appointment booking is enabled, the AI assistant can help visitors select available appointment times based on your configured business hours.",
  },
  {
    question: "What happens when I reach my monthly AI limit?",
    answer:
      "Automatic AI responses stop when the monthly trial allowance is reached until it resets. Human live chat remains available on eligible plans.",
  },
  {
    question: "Do I need a credit card to apply?",
    answer:
      "No credit card is required to submit your free trial application. Your trial conditions are confirmed before activation.",
  },
  {
    question: "What happens after the two-month free trial?",
    answer:
      "You can evaluate your experience and decide whether to continue with a paid BSC Live Chat plan.",
  },
  {
    question: "Which businesses can use BSC Live Chat?",
    answer:
      "BSC Live Chat is designed for small businesses, online stores, dental clinics, HVAC companies, plumbers, cleaning companies, travel agencies, real estate agencies and other service businesses.",
  },
];

export default function FreeLiveChat() {
  return (
    <main>
      <PageHero
        eyebrow="2 Months Free — Real Time to See Real Results"
        title="Free Live Chat for Your Website — Human + AI"
        text="Looking for free live chat software for your business? Try BSC Live Chat for two months and discover how human conversations, automatic AI assistance and appointment booking can help you capture more opportunities."
      />

      <section className="section">
        <div className="container">
          <div className="control-panel">
            <span className="eyebrow">
              Two-Month Free Trial
            </span>
            <h2>Start with $0 Monthly Subscription Fees</h2>
            <p>
              Two months gives your business time to experience
              live chat, understand customer engagement and
              evaluate the service before choosing a paid
              subscription.
            </p>

            <CheckList
              items={[
                "2 months without monthly subscription fees",
                "30 automatic AI responses per month on AI-enabled plans",
                "Unlimited human live chats on eligible plans",
                "One agent seat",
                "Website live chat widget",
                "No credit card required to apply",
              ]}
            />

            <p className="muted">
              Trial activation is subject to approval.
              Applicable usage-based charges and plan
              conditions are confirmed before activation.
            </p>

            <div className="button-row">
              <Link className="button" href="/free-trial">
                Start Your 2-Month Free Trial
              </Link>
              <Link className="text-link" href="/pricing">
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">
              Free Website Live Chat Trial
            </span>
            <h2>More Than a Basic Website Chat Widget</h2>
            <p>
              Combine personalized human customer service
              with AI-powered assistance to help your
              business respond faster and capture inquiries.
            </p>
          </div>

          <div className="content-grid">
            {features.map((feature) => (
              <article
                className="info-card"
                key={feature.title}
              >
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">
              Turn Visitors Into Opportunities
            </span>
            <h2>Why Add Live Chat to Your Website?</h2>
            <p>
              Visitors may leave your website when they
              cannot find answers to their questions.
              Live chat gives them another way to contact
              your business without waiting for an email
              or phone response.
            </p>
            <p>
              BSC combines human live chat with automatic
              AI assistance to help businesses engage
              visitors while they are actively browsing.
            </p>
            <Link
              className="text-link"
              href="/live-chat/human-ai"
            >
              Explore Human + AI Live Chat
            </Link>
          </div>

          <div className="control-panel">
            <h3>Make More of Your Website Traffic</h3>
            <CheckList
              items={[
                "Answer customer questions in real time",
                "Capture inquiries outside business hours",
                "Help visitors schedule appointments",
                "Support customers in multiple languages",
                "Get more value from your website traffic",
              ]}
            />
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">
              Live Chat for Small Businesses
            </span>
            <h2>Find the Right Solution for Your Industry</h2>
          </div>

          <div className="content-grid">
            {[
              ["Dental Clinics", "dental-clinics"],
              ["HVAC Companies", "hvac"],
              ["Plumbing Companies", "plumbers"],
              ["Online Stores", "ecommerce"],
              ["Cleaning Companies", "cleaning"],
              ["Real Estate Agencies", "real-estate"],
              ["Travel Agencies", "travel-agencies"],
              ["Law Firms", "law-firms"],
            ].map(([name, slug]) => (
              <article className="info-card" key={slug}>
                <h3>{name}</h3>
                <Link
                  className="text-link"
                  href={`/live-chat/${slug}`}
                >
                  Explore Live Chat for {name}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <h2>How to Start Your Free Live Chat Trial</h2>
          </div>

          <div className="steps">
            <article>
              <span>01</span>
              <h3>Request Your Free Trial</h3>
              <p>
                Complete the application form and tell us
                about your business.
              </p>
            </article>

            <article>
              <span>02</span>
              <h3>Set Up Your Website Chat</h3>
              <p>
                Confirm your trial conditions, install
                your chat widget and configure your
                business information.
              </p>
            </article>

            <article>
              <span>03</span>
              <h3>Experience the Benefits</h3>
              <p>
                Use BSC Live Chat for two months and
                evaluate the service for your business.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading">
            <h2>Free Live Chat Frequently Asked Questions</h2>
          </div>

          <div className="content-grid">
            {faqs.map((faq) => (
              <article
                className="info-card"
                key={faq.question}
              >
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container cta-inner">
          <div>
            <h2>2 Months Free — Real Time to See Real Results</h2>
            <p>
              Discover what human live chat, AI assistance
              and automated appointment booking can do
              for your business.
            </p>
          </div>
          <Link
            className="button button-light"
            href="/free-trial"
          >
            Start Your Free Trial
          </Link>
        </div>
      </section>
    </main>
  );
}

