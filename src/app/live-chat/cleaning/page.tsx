import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, CheckList } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Live Chat & AI Appointment Booking for Cleaning Companies",
  description:
    "Capture cleaning leads, answer customer questions and schedule cleaning appointments with BSC Human + AI Live Chat. Start your 2-month free trial.",
  alternates: {
    canonical: "https://www.bsctelemarketing.com/live-chat/cleaning",
  },
  openGraph: {
    title: "Human + AI Live Chat for Cleaning Companies",
    description:
      "Capture cleaning service inquiries, quotation requests and appointments with human live chat and automatic AI responses.",
    url: "https://www.bsctelemarketing.com/live-chat/cleaning",
    type: "website",
    siteName: "BSC Live Chat",
  },
  twitter: {
    card: "summary_large_image",
    title: "Human + AI Live Chat for Cleaning Companies",
    description:
      "Capture cleaning leads and schedule appointments directly from your cleaning business website.",
  },
};

export default function CleaningLiveChatPage() {
  return (
    <main>
      <PageHero
        eyebrow="Live Chat for Cleaning Companies"
        title="Human + AI Live Chat and Appointment Booking for Cleaning Companies"
        text="Capture cleaning service inquiries, connect customers with your team and schedule cleaning appointments directly from your website."
      />

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Cleaning business lead generation</span>
            <h2>Turn website visitors into cleaning service opportunities.</h2>

            <p>
              Customers searching for cleaning services often
              compare multiple companies before requesting
              a quotation or scheduling an appointment.
            </p>

            <p>
              BSC Live Chat combines real-time human
              conversations with automatic AI responses
              to help cleaning businesses capture inquiries
              while their teams are busy serving customers.
            </p>

            <CheckList items={[
              "Capture residential and commercial cleaning leads",
              "Collect customer contact information",
              "Identify cleaning service requirements",
              "Capture one-time and recurring cleaning inquiries",
              "Help customers request cleaning estimates",
              "Schedule cleaning appointments and consultations",
              "Allow employees to answer human live chats",
              "Capture inquiries outside business hours"
            ]}/>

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
            <h3>Example cleaning service conversation</h3>

            <p>
              <strong>Customer:</strong> I need a deep cleaning
              for my three-bedroom house. Do you have any
              appointments available next week?
            </p>

            <p>
              <strong>AI Assistant:</strong> I can help you
              request a cleaning appointment. Could you
              provide your location and preferred date?
            </p>

            <p>
              BSC helps collect service requirements
              and connect prospective customers with
              your cleaning team.
            </p>

            <p>
              When appointment booking is enabled,
              customers can request available appointment
              times based on your configured schedule.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Cleaning industry solutions</span>
            <h2>Live chat for different types of cleaning businesses.</h2>

            <p>
              Configure your website chat experience around
              your cleaning services, service areas and
              approved business information.
            </p>
          </div>

          <div className="content-grid">
            <article className="info-card">
              <h3>Residential cleaning</h3>
              <p>
                Capture homeowner inquiries about regular
                housekeeping, apartment cleaning and
                one-time cleaning services.
              </p>
            </article>

            <article className="info-card">
              <h3>Commercial cleaning</h3>
              <p>
                Collect inquiries from businesses,
                property managers and commercial
                facility operators.
              </p>
            </article>

            <article className="info-card">
              <h3>Office cleaning</h3>
              <p>
                Capture requests for office cleaning,
                janitorial services and recurring
                commercial cleaning arrangements.
              </p>
            </article>

            <article className="info-card">
              <h3>Deep cleaning services</h3>
              <p>
                Help customers inquire about intensive
                cleaning services and request
                personalized quotations.
              </p>
            </article>

            <article className="info-card">
              <h3>Airbnb and vacation rental cleaning</h3>
              <p>
                Capture cleaning inquiries from
                short-term rental hosts and
                vacation property managers.
              </p>
            </article>

            <article className="info-card">
              <h3>Move-in and move-out cleaning</h3>
              <p>
                Help tenants, landlords and homeowners
                request cleaning services before
                or after moving.
              </p>
            </article>

            <article className="info-card">
              <h3>Carpet and upholstery cleaning</h3>
              <p>
                Collect customer inquiries about
                carpet, furniture and upholstery
                cleaning services.
              </p>
            </article>

            <article className="info-card">
              <h3>Post-construction cleaning</h3>
              <p>
                Capture cleaning requests from builders,
                contractors and property owners
                following construction or renovation.
              </p>
            </article>

            <article className="info-card">
              <h3>Window cleaning</h3>
              <p>
                Help residential and commercial
                customers request window cleaning
                estimates and appointments.
              </p>
            </article>

            <article className="info-card">
              <h3>Pressure washing services</h3>
              <p>
                Capture inquiries about exterior
                cleaning, driveway cleaning and
                pressure washing services.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">AI Appointment Booking</span>
            <h2>Let customers request cleaning appointments online.</h2>

            <p>
              Give prospective customers a convenient
              way to request available appointments
              directly from your website without
              waiting for a telephone callback.
            </p>

            <CheckList items={[
              "AI books appointments during website conversations",
              "Customers schedule through a self-service booking form",
              "Human agents assist with appointment booking",
              "Configure business hours and appointment duration",
              "Choose automatic confirmation or manual approval",
              "Check availability against existing BSC appointments",
              "Manage appointments through the Client Portal"
            ]}/>

            <Link className="text-link" href="/live-chat/human-ai">
              Explore Human + AI Live Chat and Appointment Booking
            </Link>
          </div>

          <div className="control-panel">
            <h3>Types of cleaning appointments</h3>

            <CheckList items={[
              "Residential cleaning appointments",
              "Commercial cleaning consultations",
              "Deep cleaning appointments",
              "Property cleaning assessments",
              "Move-in and move-out cleaning",
              "Carpet cleaning appointments",
              "Cleaning quotation consultations"
            ]}/>

            <p>
              Your cleaning team should coordinate
              property access, staffing requirements
              and the final duration of each service.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container split">
          <div>
            <span className="eyebrow">Human + AI Live Chat</span>
            <h2>Capture customer inquiries while your cleaning team is working.</h2>

            <p>
              Cleaning professionals often spend their
              working day at customer properties and
              may not always be available to answer
              incoming calls or website inquiries.
            </p>

            <p>
              BSC allows your employees to answer
              live chats when available while automatic
              AI responses help address general
              customer questions.
            </p>

            <CheckList items={[
              "Real-time human live chat",
              "Automatic AI responses",
              "AI reply suggestions for human agents",
              "Approved cleaning business knowledge base",
              "After-hours lead capture",
              "Multilingual customer conversations",
              "Customizable website chat widget"
            ]}/>
          </div>

          <div className="control-panel">
            <h3>Capture useful cleaning lead information</h3>

            <CheckList items={[
              "Customer name",
              "Preferred contact information",
              "Property location",
              "Residential or commercial property",
              "Approximate property size",
              "Requested cleaning service",
              "One-time or recurring cleaning requirements",
              "Preferred appointment date"
            ]}/>

            <p>
              Your cleaning team can review incoming
              inquiries and follow up with customers
              about their service requirements.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Recurring cleaning opportunities</span>
            <h2>Capture inquiries from customers who need regular cleaning.</h2>

            <p>
              Many residential and commercial customers
              require weekly, biweekly or monthly
              cleaning services.
            </p>

            <p>
              BSC helps collect customer preferences
              so your team can discuss suitable
              recurring cleaning arrangements.
            </p>

            <CheckList items={[
              "Weekly residential cleaning inquiries",
              "Biweekly housekeeping inquiries",
              "Monthly cleaning requests",
              "Recurring office cleaning inquiries",
              "Commercial cleaning contract requests",
              "Vacation rental turnover cleaning inquiries"
            ]}/>

            <p>
              Recurring service arrangements should
              be finalized by your cleaning team.
            </p>
          </div>

          <div className="control-panel">
            <h3>Capture cleaning quotation requests</h3>

            <p>
              AI can collect general information about
              the property, requested services and
              customer preferences.
            </p>

            <p>
              BSC can communicate approved pricing
              information from your business knowledge base.
            </p>

            <p>
              Final cleaning quotations should be
              confirmed by your team based on property
              size, condition, service requirements
              and staffing availability.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container split">
          <div>
            <span className="eyebrow">Website visitor analytics</span>
            <h2>Get more value from your cleaning business marketing.</h2>

            <p>
              Whether prospective customers arrive
              through Google Ads, Facebook Ads,
              local SEO or social media, BSC gives
              website visitors another way to
              contact your cleaning business.
            </p>

            <CheckList items={[
              "Monthly website visitor tracking",
              "Live chat conversation monitoring",
              "Captured cleaning leads",
              "Agent performance reporting",
              "Customer conversation history",
              "Post-chat customer satisfaction surveys"
            ]}/>

            <p>
              Available reporting features depend
              on your selected plan.
            </p>
          </div>

          <div className="control-panel">
            <h3>BSC Live Chat analytics dashboard</h3>

            <img
              src="/images/bsc-client-analytics.png"
              alt="BSC Live Chat website visitor tracking and cleaning business customer engagement analytics"
              style={{width:"100%",height:"auto",borderRadius:"12px"}}
            />

            <p>
              Monitor website activity and customer
              communication through your business dashboard.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">2 Months Free - Real Time to See Real Results</span>
            <h2>Try BSC Live Chat for your cleaning company.</h2>

            <p>
              Eligible cleaning companies can apply
              for two months of free live chat
              without committing to a paid
              monthly subscription.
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
              "Website live chat widget",
              "No fixed contract",
              "No automatic conversion to a paid plan",
              "Subject to BSC Admin approval"
            ]}/>

            <p>
              When your monthly AI allowance is used,
              automatic AI responses stop until the
              allowance resets. Human live chats remain unlimited on eligible plans.
            </p>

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
              <h3>Can cleaning company employees answer live chats?</h3>
              <p>
                Yes. Authorized employees can answer
                website conversations through their
                BSC accounts on supported plans.
              </p>
            </article>

            <article className="info-card">
              <h3>Can AI answer cleaning service questions automatically?</h3>
              <p>
                Yes. AI can answer general questions
                using approved cleaning business
                information, subject to your plan limits.
              </p>
            </article>

            <article className="info-card">
              <h3>Can customers book cleaning appointments online?</h3>
              <p>
                Yes. When appointment booking is enabled,
                customers can request available appointment
                times based on your configured schedule.
              </p>
            </article>

            <article className="info-card">
              <h3>Can BSC capture recurring cleaning inquiries?</h3>
              <p>
                Yes. BSC can collect customer preferences
                for weekly, biweekly or monthly cleaning
                services for your team to review.
              </p>
            </article>

            <article className="info-card">
              <h3>Can BSC provide cleaning quotations?</h3>
              <p>
                BSC can collect quotation requests and
                communicate approved pricing information.
                Final quotations should be confirmed
                by your cleaning team.
              </p>
            </article>

            <article className="info-card">
              <h3>Can BSC support commercial cleaning companies?</h3>
              <p>
                Yes. BSC can help residential and
                commercial cleaning businesses capture
                inquiries and schedule consultations.
              </p>
            </article>

            <article className="info-card">
              <h3>Can BSC capture cleaning leads after hours?</h3>
              <p>
                Yes. Automatic AI responses can assist
                with general inquiries and collect
                contact information when your team
                is unavailable.
              </p>
            </article>

            <article className="info-card">
              <h3>Can I use BSC without appointment booking?</h3>
              <p>
                Yes. Appointment booking is optional.
                Cleaning businesses can use human
                live chat and automatic AI responses
                without enabling appointment booking.
              </p>
            </article>

            <article className="info-card">
              <h3>Is there a free live chat plan for cleaning companies?</h3>
              <p>
                Yes. Eligible cleaning businesses can
                apply for two months of free live chat,
                subject to BSC approval and plan conditions.
              </p>
            </article>

            <article className="info-card">
              <h3>What happens after the 2-month free trial?</h3>
              <p>
                Your company can decide whether to
                continue with an available paid plan.
                There is no automatic conversion
                to a paid subscription.
              </p>
            </article>
          </div>

          <div className="button-row" style={{marginTop:"32px"}}>
            <Link className="button" href="/free-trial">
              Apply for Free Live Chat
            </Link>

            <Link className="text-link" href="/live-chat/roofing">
              Explore Live Chat for Roofing Companies
            </Link>

            <Link className="text-link" href="/live-chat/plumbers">
              Explore Live Chat for Plumbing Companies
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













