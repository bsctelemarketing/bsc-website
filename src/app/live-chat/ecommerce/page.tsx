import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, CheckList } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Live Chat & AI Chatbot for E-commerce Stores",
  description:
    "Help online shoppers, capture sales inquiries and provide multilingual customer support with BSC Human + AI Live Chat for e-commerce. Start your 2-month free trial.",
  alternates: {
    canonical: "https://www.bsctelemarketing.com/live-chat/ecommerce",
  },
  openGraph: {
    title: "Human + AI Live Chat for E-commerce Stores",
    description:
      "Engage online shoppers, answer product questions and support customers with human live chat and automatic AI responses.",
    url: "https://www.bsctelemarketing.com/live-chat/ecommerce",
    type: "website",
    siteName: "BSC Live Chat",
  },
  twitter: {
    card: "summary_large_image",
    title: "Human + AI Live Chat for E-commerce Stores",
    description:
      "Help online shoppers make purchasing decisions with human live chat and automatic AI customer support.",
  },
};

export default function EcommerceLiveChatPage() {
  return (
    <main>
      <PageHero
        eyebrow="Live Chat for E-commerce Stores"
        title="Human + AI Live Chat for E-commerce Stores"
        text="Help online shoppers find answers, make purchasing decisions and connect with your customer support team directly from your online store."
      />

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">E-commerce customer support</span>
            <h2>Turn more online shoppers into customers.</h2>

            <p>
              Online shoppers often have questions about products,
              prices, delivery times and return policies before
              completing a purchase.
            </p>

            <p>
              When customers cannot find answers quickly,
              they may leave your website and purchase
              from another online store.
            </p>

            <p>
              BSC Live Chat combines real-time human conversations
              with automatic AI responses to help your online
              store engage visitors throughout their shopping journey.
            </p>

            <CheckList items={[
              "Answer general product questions",
              "Help shoppers before and after purchases",
              "Provide approved shipping and delivery information",
              "Explain return and refund policies",
              "Capture potential customer inquiries",
              "Allow store employees to answer live chats",
              "Support customers in multiple languages",
              "Provide automatic AI responses after business hours"
            ]}/>
          </div>

          <div className="control-panel">
            <h3>Example online shopping conversation</h3>

            <p>
              <strong>Customer:</strong> Do you ship internationally?
              I am interested in ordering one of your products.
            </p>

            <p>
              <strong>AI Assistant:</strong> I can help you with
              shipping information. Which country would you
              like your order delivered to?
            </p>

            <p>
              The AI assistant uses approved information
              from your business knowledge base to help
              customers find relevant answers.
            </p>

            <p>
              Your human support team can assist with
              questions requiring additional attention.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Built for online retailers</span>
            <h2>Live chat for different types of e-commerce stores.</h2>

            <p>
              Configure your customer communication experience
              around your products, policies and customer needs.
            </p>
          </div>

          <div className="content-grid">
            <article className="info-card">
              <h3>Fashion and clothing stores</h3>
              <p>
                Help customers ask about clothing sizes,
                product materials, delivery and return policies.
              </p>
            </article>

            <article className="info-card">
              <h3>Electronics and technology stores</h3>
              <p>
                Answer general questions about product
                specifications, compatibility and warranties
                using approved product information.
              </p>
            </article>

            <article className="info-card">
              <h3>Beauty and cosmetics stores</h3>
              <p>
                Help shoppers discover products and find
                approved information about ingredients,
                usage instructions and delivery.
              </p>
            </article>

            <article className="info-card">
              <h3>Furniture and home goods stores</h3>
              <p>
                Assist customers with questions about
                dimensions, materials, shipping and
                product availability.
              </p>
            </article>

            <article className="info-card">
              <h3>Automotive parts stores</h3>
              <p>
                Capture product compatibility inquiries
                and connect shoppers with knowledgeable
                customer support representatives.
              </p>
            </article>

            <article className="info-card">
              <h3>Food and specialty product stores</h3>
              <p>
                Answer general product, ingredient,
                shipping and ordering questions using
                approved business information.
              </p>
            </article>

            <article className="info-card">
              <h3>Jewelry and accessories stores</h3>
              <p>
                Help customers inquire about product
                details, customization and delivery options.
              </p>
            </article>

            <article className="info-card">
              <h3>Wholesale and B2B online stores</h3>
              <p>
                Capture bulk order inquiries, business
                contact information and requests for
                customized quotations.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Human + AI Live Chat</span>
            <h2>Combine automated assistance with real human support.</h2>

            <p>
              Your customers should not have to rely
              exclusively on automated responses.
            </p>

            <p>
              BSC allows your employees to communicate
              directly with website visitors while AI
              helps answer general questions using
              approved business information.
            </p>

            <CheckList items={[
              "Real-time human live chat",
              "Automatic AI customer responses",
              "AI reply suggestions for human agents",
              "After-hours customer inquiry capture",
              "Customizable website chat widget",
              "Business knowledge base",
              "Multilingual customer conversations"
            ]}/>

            <Link className="text-link" href="/live-chat/human-ai">
              Explore Human + AI Live Chat
            </Link>
          </div>

          <div className="control-panel">
            <h3>Support customers throughout their shopping journey</h3>

            <CheckList items={[
              "Before purchase: product and delivery questions",
              "During purchase: general shopping assistance",
              "After purchase: return and support inquiries",
              "After hours: automatic AI assistance",
              "Complex inquiries: human customer support"
            ]}/>

            <p>
              BSC does not process payments or directly
              modify customer orders. Store-specific
              integrations may be required for access
              to real-time inventory or order information.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container split">
          <div>
            <span className="eyebrow">International e-commerce</span>
            <h2>Support customers across different countries and languages.</h2>

            <p>
              Online stores selling internationally may receive
              customer inquiries from different countries,
              languages and time zones.
            </p>

            <p>
              BSC Live Chat supports multilingual conversations
              and automatic AI responses to help businesses
              remain accessible beyond their normal operating hours.
            </p>

            <CheckList items={[
              "Support multilingual customer inquiries",
              "Answer approved international shipping questions",
              "Capture inquiries from different time zones",
              "Connect international shoppers with your team",
              "Provide after-hours AI assistance"
            ]}/>
          </div>

          <div className="control-panel">
            <h3>Compatible website platforms</h3>

            <p>
              BSC Live Chat uses a website widget that
              can be installed on compatible websites
              supporting custom JavaScript.
            </p>

            <CheckList items={[
              "Shopify stores",
              "WooCommerce websites",
              "Wix online stores",
              "BigCommerce websites",
              "Custom-built e-commerce websites",
              "Other compatible website platforms"
            ]}/>

            <p>
              Installation methods and compatibility
              depend on your website platform,
              subscription and configuration.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Website visitor analytics</span>
            <h2>Understand how customers engage with your online store.</h2>

            <p>
              Monitor website visitor activity and customer
              conversations to better understand how
              shoppers interact with your business.
            </p>

            <CheckList items={[
              "Monthly website visitor tracking",
              "Live chat conversation monitoring",
              "Captured customer inquiries",
              "Agent performance reporting",
              "Post-chat customer satisfaction surveys",
              "Customer conversation history"
            ]}/>

            <p>
              Available reporting features depend
              on your selected BSC plan.
            </p>
          </div>

          <div className="control-panel">
            <h3>BSC Live Chat analytics dashboard</h3>

            <img
              src="/images/bsc-client-analytics.png"
              alt="BSC Live Chat monthly website visitor tracking and customer engagement analytics"
              style={{width:"100%",height:"auto",borderRadius:"12px"}}
            />

            <p>
              Get a clearer view of website activity
              and customer communication.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container split">
          <div>
            <span className="eyebrow">Optional AI Appointment Booking</span>
            <h2>Schedule product demonstrations and sales consultations.</h2>

            <p>
              Some online stores sell customized products,
              high-value items or wholesale services that
              require a conversation before purchase.
            </p>

            <p>
              When appointment booking is enabled,
              BSC can help customers schedule meetings
              directly from your website.
            </p>

            <CheckList items={[
              "AI-assisted appointment booking",
              "Customer self-service appointment booking",
              "Human-assisted appointment booking",
              "Product demonstrations",
              "Wholesale sales consultations",
              "Customized product consultations"
            ]}/>

            <Link className="text-link" href="/live-chat/human-ai">
              Explore AI Appointment Booking
            </Link>
          </div>

          <div className="control-panel">
            <h3>Live chat without appointment booking</h3>

            <p>
              Appointment booking is optional.
              Online stores that only need customer
              communication can use BSC for human
              live chat and automatic AI responses.
            </p>

            <p>
              Appointment booking availability and pricing
              depend on your selected plan.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">2 Months Free - Real Time to See Real Results</span>
            <h2>Try Human + AI Live Chat for your online store.</h2>

            <p>
              Start supporting online shoppers without
              committing to a monthly subscription.
            </p>

            <p>
              Eligible e-commerce businesses can apply
              for two months of free live chat.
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
              <h3>Can I install BSC Live Chat on my online store?</h3>
              <p>
                BSC can be installed on compatible websites
                that support custom JavaScript.
                Installation requirements depend on
                your e-commerce platform.
              </p>
            </article>

            <article className="info-card">
              <h3>Can my employees answer customer live chats?</h3>
              <p>
                Yes. Authorized employees can answer
                customer conversations through their
                BSC accounts on supported plans.
              </p>
            </article>

            <article className="info-card">
              <h3>Can AI answer product questions automatically?</h3>
              <p>
                Yes. AI can answer general product
                questions using approved information
                from your business knowledge base.
              </p>
            </article>

            <article className="info-card">
              <h3>Can BSC help reduce shopping cart abandonment?</h3>
              <p>
                Providing timely answers may help
                shoppers resolve concerns before
                completing purchases. Results depend
                on your store and customer experience.
              </p>
            </article>

            <article className="info-card">
              <h3>Can BSC support international customers?</h3>
              <p>
                Yes. BSC supports multilingual conversations
                to help online stores communicate with
                customers in different markets.
              </p>
            </article>

            <article className="info-card">
              <h3>Do I need appointment booking to use BSC?</h3>
              <p>
                No. Your online store can use human
                live chat and automatic AI responses
                without enabling appointment booking.
              </p>
            </article>

            <article className="info-card">
              <h3>Does BSC process customer payments?</h3>
              <p>
                No. BSC is a customer communication
                platform. Customers should not share
                payment card details or passwords
                through general website chat.
              </p>
            </article>

            <article className="info-card">
              <h3>Is there a free live chat plan for online stores?</h3>
              <p>
                Yes. Eligible online stores can apply
                for two months of free live chat,
                subject to BSC approval and plan conditions.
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













