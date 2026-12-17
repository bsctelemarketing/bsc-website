import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, CheckList } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Human + AI Live Chat Software for Online Businesses",
  description:
    "Engage website visitors, answer customer questions, capture leads and book appointments with BSC Human + AI Live Chat. Start your 2-month free trial.",
  alternates: {
    canonical: "https://www.bsctelemarketing.com/live-chat/online-businesses",
  },
  openGraph: {
    title: "Human + AI Live Chat for Online Businesses",
    description:
      "Connect with website visitors, provide customer support and capture new business opportunities with human live chat and AI.",
    url: "https://www.bsctelemarketing.com/live-chat/online-businesses",
    type: "website",
    siteName: "BSC Live Chat",
  },
  twitter: {
    card: "summary_large_image",
    title: "Human + AI Live Chat for Online Businesses",
    description:
      "Support website visitors and grow customer engagement with human live chat and automatic AI responses.",
  },
};

export default function OnlineBusinessesLiveChatPage() {
  return (
    <main>
      <PageHero
        eyebrow="Live Chat for Online Businesses"
        title="Turn Website Visitors into Customers with Human + AI Live Chat"
        text="Whether you sell products, provide services or operate a digital business, BSC helps you engage website visitors, answer questions and capture new business opportunities."
      />

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Customer engagement</span>
            <h2>Make your website more than an online brochure.</h2>

            <p>
              Every website visitor is a potential customer.
              However, visitors may leave when they cannot
              find the information they need or contact
              your business quickly.
            </p>

            <p>
              BSC Live Chat combines real-time human
              conversations with automatic AI responses
              to help businesses communicate with customers
              directly from their websites.
            </p>

            <CheckList items={[
              "Answer customer questions directly from your website",
              "Allow your employees to answer live chats",
              "Capture potential customer inquiries",
              "Provide automatic AI responses after hours",
              "Support international customers",
              "Collect business and contact information",
              "Help visitors take the next step"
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
            <h3>Example website conversation</h3>

            <p>
              <strong>Visitor:</strong> I am interested in your
              services. Can someone tell me more about your pricing?
            </p>

            <p>
              <strong>AI Assistant:</strong> I would be happy
              to help. Could you tell me which service
              you are interested in?
            </p>

            <p>
              Your AI assistant can provide approved
              business information while your human
              team handles questions requiring
              personalized assistance.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Flexible business solutions</span>
            <h2>Live chat for every type of online business.</h2>

            <p>
              Configure BSC Live Chat around your products,
              services, customer questions and business goals.
            </p>
          </div>

          <div className="content-grid">
            <article className="info-card">
              <h3>E-commerce and online stores</h3>
              <p>
                Answer product questions, explain delivery
                policies and help shoppers make purchasing
                decisions.
              </p>

              <Link className="text-link" href="/live-chat/ecommerce">
                Live Chat for E-commerce Stores
              </Link>
            </article>

            <article className="info-card">
              <h3>SaaS and software companies</h3>
              <p>
                Answer product questions, capture trial
                inquiries and help prospective customers
                schedule software demonstrations.
              </p>
            </article>

            <article className="info-card">
              <h3>Digital marketing agencies</h3>
              <p>
                Capture inquiries about advertising,
                SEO, website development and other
                digital marketing services.
              </p>
            </article>

            <article className="info-card">
              <h3>Online education and training</h3>
              <p>
                Answer questions about courses, enrollment,
                training programs and available learning options.
              </p>
            </article>

            <article className="info-card">
              <h3>Consultants and professional services</h3>
              <p>
                Capture consultation requests and help
                prospective clients connect with your team.
              </p>
            </article>

            <article className="info-card">
              <h3>Subscription and membership businesses</h3>
              <p>
                Answer general membership questions,
                explain approved subscription options
                and capture customer inquiries.
              </p>
            </article>

            <article className="info-card">
              <h3>Payment and fintech companies</h3>
              <p>
                Capture merchant inquiries and connect
                prospective customers with payment specialists.
              </p>

              <Link className="text-link" href="/live-chat/payment-gateways">
                Live Chat for Payment Processing Companies
              </Link>
            </article>

            <article className="info-card">
              <h3>Wholesale and B2B businesses</h3>
              <p>
                Capture quotation requests, partnership
                inquiries and prospective business customers.
              </p>
            </article>

            <article className="info-card">
              <h3>Travel and tourism businesses</h3>
              <p>
                Answer general questions about travel
                services, destinations and booking inquiries.
              </p>
            </article>

            <article className="info-card">
              <h3>Other online businesses</h3>
              <p>
                Any business with a compatible website
                can explore BSC Live Chat to improve
                customer communication and capture inquiries.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Human + AI customer support</span>
            <h2>Real human conversations supported by AI.</h2>

            <p>
              BSC is more than an automated chatbot.
              Your employees can communicate directly
              with website visitors while AI helps
              answer general questions.
            </p>

            <CheckList items={[
              "Real-time human live chat",
              "Automatic AI responses",
              "AI reply suggestions for human agents",
              "Business knowledge base",
              "Customizable website chat widget",
              "Multilingual customer conversations",
              "After-hours lead capture"
            ]}/>

            <Link className="text-link" href="/live-chat/human-ai">
              Discover Human + AI Live Chat
            </Link>
          </div>

          <div className="control-panel">
            <h3>Stay accessible beyond normal business hours</h3>

            <p>
              When your employees are unavailable,
              automatic AI responses can help answer
              common questions using approved
              business information.
            </p>

            <p>
              Visitors can also leave their contact
              information for your team to follow up.
            </p>

            <p>
              Automatic AI responses are subject
              to your selected plan and usage limits.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container split">
          <div>
            <span className="eyebrow">Lead generation</span>
            <h2>Get more value from your website traffic.</h2>

            <p>
              Businesses invest in Google Ads,
              social media advertising, SEO and
              other marketing activities to attract
              visitors to their websites.
            </p>

            <p>
              BSC provides another way for interested
              visitors to communicate with your business
              instead of relying exclusively on contact forms.
            </p>

            <CheckList items={[
              "Capture inquiries from advertising campaigns",
              "Engage visitors arriving from search engines",
              "Collect prospective customer contact information",
              "Identify customer product and service interests",
              "Support quotation and consultation requests",
              "Help your sales team follow up with leads"
            ]}/>
          </div>

          <div className="control-panel">
            <h3>From website visitor to business opportunity</h3>

            <CheckList items={[
              "A visitor arrives on your website",
              "The visitor starts a conversation",
              "Human or AI assistance provides information",
              "The visitor shares contact details when needed",
              "Your team reviews and follows up on the inquiry"
            ]}/>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Optional AI Appointment Booking</span>
            <h2>Let interested customers schedule meetings online.</h2>

            <p>
              Businesses offering consultations,
              demonstrations or appointment-based
              services can enable BSC appointment booking.
            </p>

            <CheckList items={[
              "AI books appointments during website conversations",
              "Visitors book through a self-service booking form",
              "Human agents assist with appointment booking",
              "Configure business hours and appointment duration",
              "Choose automatic confirmation or manual approval",
              "Check availability against existing appointments",
              "Manage appointments through the Client Portal"
            ]}/>

            <Link className="text-link" href="/live-chat/human-ai">
              Explore AI Appointment Booking
            </Link>
          </div>

          <div className="control-panel">
            <h3>Appointment booking is optional</h3>

            <p>
              Your business does not need to offer
              appointments to benefit from BSC Live Chat.
            </p>

            <p>
              You can use human live chat and automatic
              AI responses for general customer support,
              product questions and lead capture.
            </p>

            <p>
              Appointment booking availability and pricing
              depend on your selected plan.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container split">
          <div>
            <span className="eyebrow">International customer support</span>
            <h2>Communicate with customers across different markets.</h2>

            <p>
              Online businesses can attract customers
              from different countries, languages
              and time zones.
            </p>

            <p>
              BSC supports multilingual conversations
              to help your business communicate with
              a broader audience.
            </p>

            <CheckList items={[
              "Multilingual customer communication",
              "International sales inquiry capture",
              "After-hours AI assistance",
              "Human customer support",
              "Support for businesses selling internationally"
            ]}/>
          </div>

          <div className="control-panel">
            <h3>Install BSC on your business website</h3>

            <p>
              BSC uses a website chat widget that
              can be installed on compatible websites
              supporting custom JavaScript.
            </p>

            <CheckList items={[
              "WordPress websites",
              "Shopify stores",
              "Wix websites",
              "WooCommerce websites",
              "Custom-built business websites",
              "Other compatible website platforms"
            ]}/>

            <p>
              Installation requirements depend on
              your website platform and configuration.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Website visitor tracking</span>
            <h2>Understand your website activity and customer engagement.</h2>

            <p>
              Monitor visitor activity, customer conversations
              and captured inquiries through your BSC dashboard.
            </p>

            <CheckList items={[
              "Monthly website visitor tracking",
              "Live chat conversation monitoring",
              "Captured leads and customer inquiries",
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
              alt="BSC Live Chat monthly website visitor tracking and customer engagement dashboard for online businesses"
              style={{width:"100%",height:"auto",borderRadius:"12px"}}
            />

            <p>
              Review website activity and customer
              communication from your business dashboard.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container split">
          <div>
            <span className="eyebrow">2 Months Free - Real Time to See Real Results</span>
            <h2>Start using Human + AI Live Chat for your business.</h2>

            <p>
              Whether you operate a small online business,
              sell products internationally or provide
              professional services, you can apply
              for our two-month free live chat plan.
            </p>

            <p>
              Start engaging website visitors without
              committing to a paid monthly subscription.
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
              Once your monthly AI allowance is used,
              automatic AI responses stop until the
              allowance resets. Unlimited human live chats remain available on eligible plans.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <h2>Frequently asked questions</h2>
          </div>

          <div className="content-grid">
            <article className="info-card">
              <h3>Can any online business use BSC Live Chat?</h3>
              <p>
                BSC is designed for businesses across
                different industries with compatible
                websites, subject to applicable service
                terms and plan conditions.
              </p>
            </article>

            <article className="info-card">
              <h3>Can my employees answer live chats?</h3>
              <p>
                Yes. Authorized employees can answer
                customer conversations through their
                BSC accounts on supported plans.
              </p>
            </article>

            <article className="info-card">
              <h3>Can AI answer customer questions automatically?</h3>
              <p>
                Yes. AI can answer general questions
                using approved information from your
                business knowledge base, subject to
                your plan limits.
              </p>
            </article>

            <article className="info-card">
              <h3>Can I use BSC without appointment booking?</h3>
              <p>
                Yes. Appointment booking is optional.
                You can use BSC for human live chat,
                AI responses and customer inquiries.
              </p>
            </article>

            <article className="info-card">
              <h3>Can BSC help my business capture more leads?</h3>
              <p>
                BSC gives website visitors a convenient
                way to ask questions and share contact
                information. Lead generation results
                depend on your website traffic and
                customer experience.
              </p>
            </article>

            <article className="info-card">
              <h3>Can BSC support international customers?</h3>
              <p>
                Yes. BSC supports multilingual conversations
                to help businesses communicate with customers
                across different markets.
              </p>
            </article>

            <article className="info-card">
              <h3>What happens after the 2-month free trial?</h3>
              <p>
                You can decide whether to continue
                with an available paid plan.
                There is no automatic conversion
                to a paid subscription.
              </p>
            </article>

            <article className="info-card">
              <h3>How can I apply for free live chat?</h3>
              <p>
                Submit your business and website information
                through our free trial application form.
                Activation is subject to BSC approval.
              </p>
            </article>
          </div>

          <div className="button-row" style={{marginTop:"32px"}}>
            <Link className="button" href="/free-trial">
              Apply for Free Live Chat
            </Link>

            <Link className="text-link" href="/live-chat/ecommerce">
              Explore Live Chat for E-commerce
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













