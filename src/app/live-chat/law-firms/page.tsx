import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, CheckList } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Live Chat & AI Appointment Booking for Law Firms",
  description:
    "Help your law firm capture prospective client inquiries and schedule consultations with BSC Human + AI Live Chat. Start your 2-month free trial.",
  alternates: {
    canonical: "https://www.bsctelemarketing.com/live-chat/law-firms",
  },
  openGraph: {
    title: "Live Chat & AI Appointment Booking for Law Firms",
    description:
      "Capture legal inquiries, support prospective clients and schedule consultations with human live chat and AI.",
    url: "https://www.bsctelemarketing.com/live-chat/law-firms",
    type: "website",
    siteName: "BSC Live Chat",
  },
  twitter: {
    card: "summary_large_image",
    title: "Live Chat & AI Appointment Booking for Law Firms",
    description:
      "Help prospective clients contact your law firm and schedule consultations directly from your website.",
  },
};

export default function LawFirmsLiveChatPage() {
  return (
    <main>
      <PageHero
        eyebrow="Live Chat for Law Firms"
        title="Human + AI Live Chat and Appointment Booking for Law Firms"
        text="Help prospective clients connect with your law firm, ask general questions and schedule consultations directly from your website."
      />

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Legal client intake</span>
            <h2>Make it easier for prospective clients to contact your firm.</h2>

            <p>
              People searching for legal services often have questions
              about practice areas, consultation availability and how
              to contact an attorney.
            </p>

            <p>
              BSC Live Chat combines real-time human conversations
              with automatic AI responses to help law firms engage
              website visitors and organize initial client inquiries.
            </p>

            <CheckList items={[
              "Capture prospective client inquiries",
              "Collect basic contact information",
              "Answer general questions about your practice areas",
              "Capture inquiries outside normal office hours",
              "Allow authorized law firm staff to answer live chats",
              "Support multilingual customer conversations",
              "Help prospective clients request consultations"
            ]}/>
          </div>

          <div className="control-panel">
            <h3>Example law firm conversation</h3>

            <p>
              <strong>Prospective client:</strong> Does your firm
              handle immigration matters? I would like to schedule
              a consultation.
            </p>

            <p>
              <strong>AI Assistant:</strong> I can help you check
              consultation availability. May I have your name
              and preferred contact information?
            </p>

            <p>
              BSC helps prospective clients take the next step
              without providing legal advice or assessing the
              merits of their cases.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Built for legal practices</span>
            <h2>Support inquiries across different practice areas.</h2>

            <p>
              Configure your live chat experience around your
              firm's services, approved information and
              consultation process.
            </p>
          </div>

          <div className="content-grid">
            <article className="info-card">
              <h3>Immigration law</h3>
              <p>
                Help prospective clients ask about available
                immigration services and request consultations.
              </p>
            </article>

            <article className="info-card">
              <h3>Family law</h3>
              <p>
                Provide a convenient way to contact your firm
                and request an initial appointment.
              </p>
            </article>

            <article className="info-card">
              <h3>Personal injury law</h3>
              <p>
                Capture basic contact information and requests
                to speak with your legal team.
              </p>
            </article>

            <article className="info-card">
              <h3>Business and corporate law</h3>
              <p>
                Help business owners inquire about legal
                services and schedule consultations.
              </p>
            </article>

            <article className="info-card">
              <h3>Real estate law</h3>
              <p>
                Collect inquiries about real estate legal
                services and appointment availability.
              </p>
            </article>

            <article className="info-card">
              <h3>Employment law</h3>
              <p>
                Help prospective clients contact your firm
                and request a meeting with your legal team.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">AI Appointment Booking</span>
            <h2>Make legal consultation scheduling easier.</h2>

            <p>
              When appointment booking is enabled, prospective
              clients can request available consultation times
              directly from your website.
            </p>

            <CheckList items={[
              "AI books consultations during website conversations",
              "Visitors select times through a self-service booking form",
              "Human chat agents assist with consultation booking",
              "Configure consultation duration and office hours",
              "Choose automatic confirmation or manual approval",
              "Check availability against existing appointments",
              "Manage appointments from your Client Portal"
            ]}/>

            <Link className="text-link" href="/live-chat/human-ai">
              Explore Human + AI Live Chat and Appointment Booking
            </Link>
          </div>

          <div className="control-panel">
            <h3>Manage your consultation schedule</h3>

            <img
              src="/images/appointments/Appointment3.png"
              alt="BSC appointment settings for law firm consultation scheduling"
              style={{width:"100%",height:"auto",borderRadius:"12px"}}
            />

            <p>
              Control when prospective clients can request
              consultations based on your configured availability.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container split">
          <div>
            <span className="eyebrow">Responsible legal client intake</span>
            <h2>Keep your legal team in control.</h2>

            <p>
              Your law firm can configure approved business
              information and general responses for the AI assistant.
              Legal questions requiring professional judgment
              should be directed to qualified legal professionals.
            </p>

            <CheckList items={[
              "Use approved firm information for general AI responses",
              "Direct legal advice requests to qualified professionals",
              "Limit initial intake to necessary contact information",
              "Avoid requesting confidential case details through general chat",
              "Allow your legal team to review incoming inquiries"
            ]}/>

            <p>
              BSC Live Chat is a communication and scheduling tool.
              It does not provide legal advice, perform conflict
              checks or establish an attorney-client relationship.
              Firms should assess applicable confidentiality,
              privacy and professional obligations before use.
            </p>
          </div>

          <div className="control-panel">
            <h3>Get more value from your law firm website</h3>

            <CheckList items={[
              "Engage visitors arriving from Google Ads and SEO",
              "Track monthly website visitor activity",
              "Monitor live chat conversations",
              "Review captured prospective client inquiries",
              "Collect post-chat customer satisfaction feedback"
            ]}/>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">2 Months Free - Real Time to See Real Results</span>
            <h2>Try BSC Live Chat for your law firm.</h2>

            <p>
              Start engaging prospective clients through your
              website without committing to a monthly subscription.
              Eligible law firms can apply for our two-month
              free live chat plan.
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

          <div className="control-panel">
            <h3>What is included in the 2-month free trial?</h3>

            <CheckList items={[
              "$0 monthly subscription fee for 2 months",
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
              <h3>Can my law firm staff answer live chats?</h3>
              <p>
                Yes. Authorized staff can answer website
                conversations through their BSC accounts
                on plans that support client-handled chats.
              </p>
            </article>

            <article className="info-card">
              <h3>Can AI answer inquiries after office hours?</h3>
              <p>
                Yes. AI can answer general questions using
                approved firm information, subject to
                your plan limits.
              </p>
            </article>

            <article className="info-card">
              <h3>Can prospective clients book consultations online?</h3>
              <p>
                Yes. When appointment booking is enabled,
                visitors can request available consultation
                times based on your configured schedule.
              </p>
            </article>

            <article className="info-card">
              <h3>Does BSC provide legal advice?</h3>
              <p>
                No. BSC is a customer communication and
                appointment scheduling platform, not a
                legal advisory service.
              </p>
            </article>

            <article className="info-card">
              <h3>Can BSC support multilingual inquiries?</h3>
              <p>
                BSC supports multilingual conversations,
                helping firms communicate with prospective
                clients who speak different languages.
              </p>
            </article>

            <article className="info-card">
              <h3>Is there a free live chat plan for law firms?</h3>
              <p>
                Yes. Eligible law firms can apply for six
                months of free live chat, subject to
                BSC approval and plan conditions.
              </p>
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













