import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, CheckList } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Live Chat & AI Appointment Booking for Plumbers",
  description:
    "Capture plumbing service requests, answer customer questions and schedule appointments with BSC Human + AI Live Chat. Start your 2-month free trial.",
  alternates: {
    canonical: "https://www.bsctelemarketing.com/live-chat/plumbers",
  },
  openGraph: {
    title: "Live Chat & AI Appointment Booking for Plumbers",
    description:
      "Help your plumbing business capture service inquiries and schedule appointments with human live chat and AI.",
    url: "https://www.bsctelemarketing.com/live-chat/plumbers",
    type: "website",
    siteName: "BSC Live Chat",
  },
  twitter: {
    card: "summary_large_image",
    title: "Live Chat & AI Appointment Booking for Plumbers",
    description:
      "Capture plumbing leads and service appointment requests directly from your website.",
  },
};

export default function PlumbersLiveChatPage() {
  return (
    <main>
      <PageHero
        eyebrow="Live Chat for Plumbing Companies"
        title="Human + AI Live Chat and Appointment Booking for Plumbers"
        text="Help customers contact your plumbing business, request repairs and schedule service appointments directly from your website."
      />

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Capture more plumbing leads</span>
            <h2>Stay connected while your plumbers are on the job.</h2>

            <p>
              When customers experience leaking pipes, blocked drains
              or water heater problems, they often contact several
              plumbing companies before choosing a service provider.
            </p>

            <p>
              BSC Live Chat combines human customer service with
              automatic AI responses to help your business engage
              website visitors and collect service inquiries.
            </p>

            <CheckList items={[
              "Capture plumbing service requests",
              "Collect customer contact information",
              "Identify service locations and plumbing needs",
              "Answer common questions about your services",
              "Capture after-hours inquiries",
              "Let your own staff answer live chats",
              "Support multilingual customer conversations"
            ]}/>
          </div>

          <div className="control-panel">
            <h3>Example plumbing conversation</h3>

            <p>
              <strong>Customer:</strong> My kitchen sink is leaking.
              Do you have any appointments available tomorrow?
            </p>

            <p>
              <strong>AI Assistant:</strong> I can help you check
              available appointment times. May I have your service
              location?
            </p>

            <p>
              BSC helps collect service details and guide customers
              toward an available appointment based on your
              configured booking schedule.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">AI Appointment Booking</span>
            <h2>Make plumbing service scheduling easier.</h2>

            <p>
              Give customers convenient ways to request plumbing
              appointments without waiting for your team to
              answer the phone.
            </p>
          </div>

          <div className="cards four">
            <article className="service-card">
              <h3>Leak repairs</h3>
              <p>
                Capture inquiries about leaking pipes, faucets
                and plumbing fixtures.
              </p>
            </article>

            <article className="service-card">
              <h3>Drain cleaning</h3>
              <p>
                Help customers request drain cleaning and
                blockage removal services.
              </p>
            </article>

            <article className="service-card">
              <h3>Water heaters</h3>
              <p>
                Collect water heater repair, replacement
                and installation inquiries.
              </p>
            </article>

            <article className="service-card">
              <h3>Plumbing inspections</h3>
              <p>
                Help customers schedule routine inspections
                and plumbing maintenance.
              </p>
            </article>
          </div>

          <div className="control-panel" style={{marginTop:"32px"}}>
            <h3>Three ways customers can book appointments</h3>

            <CheckList items={[
              "AI books appointments during website conversations",
              "Customers book through a self-service appointment form",
              "Human chat agents assist customers with booking",
              "Configure your business hours and appointment duration",
              "Choose automatic confirmation or manual approval",
              "Check availability against existing appointments"
            ]}/>

            <p>
              Urgent plumbing inquiries can be collected for your
              team to review. BSC does not replace emergency
              dispatch services.
            </p>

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
            <h2>Get more value from your plumbing marketing.</h2>

            <p>
              Whether you advertise through Google Ads, Facebook
              Ads or local SEO, BSC Live Chat helps your business
              engage potential customers while they are browsing
              your website.
            </p>

            <CheckList items={[
              "Track monthly website visitor activity",
              "Monitor live chat conversations",
              "Review captured customer inquiries",
              "Collect post-chat customer satisfaction feedback",
              "Understand customer engagement"
            ]}/>
          </div>

          <div className="control-panel">
            <h3>Try BSC Live Chat free for 2 months</h3>

            <CheckList items={[
              "30 automatic AI responses per month on AI-enabled plans",
              "Unlimited human live chats on eligible plans",
              "1 agent seat",
              "No fixed contract",
              "No automatic conversion to a paid plan",
              "Subject to BSC Admin approval"
            ]}/>

            <p>
              Appointment booking availability and pricing
              depend on your selected plan.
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
              <h3>Can my plumbing staff answer live chats?</h3>
              <p>
                Yes. Authorized employees can answer website
                conversations through their BSC accounts.
              </p>
            </article>

            <article className="info-card">
              <h3>Can AI answer plumbing inquiries after hours?</h3>
              <p>
                Yes. AI can respond using your approved business
                information, subject to your plan limits.
              </p>
            </article>

            <article className="info-card">
              <h3>Can customers schedule plumbing appointments online?</h3>
              <p>
                Yes. When appointment booking is enabled,
                customers can request available appointment times
                based on your configured business schedule.
              </p>
            </article>

            <article className="info-card">
              <h3>Can I use BSC on my existing plumbing website?</h3>
              <p>
                Yes. BSC provides a lightweight website widget
                that can be installed on compatible websites.
              </p>
            </article>

            <article className="info-card">
              <h3>Is there a free live chat plan for plumbers?</h3>
              <p>
                Yes. Eligible plumbing businesses can apply
                for two months of free live chat, subject to
                BSC approval and plan conditions.
              </p>
            </article>

            <article className="info-card">
              <h3>What happens after the monthly AI allowance is used?</h3>
              <p>
                Automatic AI responses stop until the allowance
                resets, but unlimited human live chats continue on eligible plans during the free trial.
              </p>
            </article>
          </div>

          <div className="button-row" style={{marginTop:"32px"}}>
            <Link className="button" href="/free-trial">
              Apply for Free Live Chat
            </Link>

            <Link className="text-link" href="/live-chat/hvac">
              Explore Live Chat for HVAC Companies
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













