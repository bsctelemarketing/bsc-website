import Link from "next/link";
import {Cta,PageHero} from "@/components/page-shell";
import type {Metadata} from "next";

export const metadata:Metadata={title:"Industries"};

const industries=[
  ["Dental & healthcare services","Help prospective patients ask general service questions and request appointments."],
  ["HVAC & home services","Capture service needs, location, urgency and contact information."],
  ["Real estate","Respond to property questions and connect interested buyers, renters and sellers."],
  ["E-commerce","Support product questions and help customers before and after purchase."],
  ["Mortgage & financial services","Collect inquiry details while keeping approved workflows clear and consistent."],
  ["Travel & tourism","Answer common questions about destinations, accommodations and services while capturing booking inquiries."],
  ["Hotels & hospitality","Assist guests with availability questions, amenities, policies and reservation inquiries."],
  ["Automotive services","Collect vehicle and service details for repair, maintenance and dealership inquiries."],
  ["Legal services","Help potential clients submit consultation requests and basic contact information."],
  ["Education & training","Answer program questions and capture inquiries from prospective students."],
  ["Moving & storage","Collect move dates, locations, service needs and quote requests."],
  ["Cleaning & pest control","Capture property details, service requirements and preferred appointment times."],
  ["Technology & IT services","Qualify support, consultation and managed-service inquiries from website visitors."],
  ["Professional services","Turn website visits into organized consultation and service inquiries."],
];

export default function Industries(){return <main><PageHero eyebrow="Industries" title="Built for businesses where every inquiry matters." text="BSC Live Chat adapts to your services, customer questions and preferred qualification process."/><section className="section">
<div className="container" style={{marginBottom:"32px"}}>
  <p>
    Explore how our{" "}
    <Link className="text-link" href="/live-chat/human-ai">
      Human + AI Live Chat and Appointment Booking
    </Link>{" "}
    solution helps businesses across different industries answer customer questions, capture leads and schedule appointments.
  </p>
</div>
<div className="container" style={{marginBottom:"48px"}}>
  <div className="section-heading">
    <span className="eyebrow">Industry-specific solutions</span>
    <h2>Human + AI Live Chat for Your Industry</h2>
    <p>
      Discover how BSC Live Chat helps businesses capture leads,
      answer customer questions and schedule appointments
      directly from their websites.
    </p>
  </div>

  <div className="content-grid">

    <article className="info-card">
      <h3>HVAC Companies</h3>
      <p>
        Capture heating and cooling service inquiries,
        installation requests and maintenance appointments.
      </p>
      <Link className="text-link" href="/live-chat/hvac">
        Explore Live Chat for HVAC Companies
      </Link>
    </article>

    <article className="info-card">
      <h3>Plumbing Companies</h3>
      <p>
        Capture plumbing service requests, customer
        inquiries and appointment bookings.
      </p>
      <Link className="text-link" href="/live-chat/plumbers">
        Explore Live Chat for Plumbing Companies
      </Link>
    </article>

    <article className="info-card">
      <h3>Law Firms</h3>
      <p>
        Capture prospective client inquiries and
        schedule legal consultations.
      </p>
      <Link className="text-link" href="/live-chat/law-firms">
        Explore Live Chat for Law Firms
      </Link>
    </article>

    <article className="info-card">
      <h3>Payment Processing Companies</h3>
      <p>
        Capture merchant inquiries, payment solution
        leads and sales consultation requests.
      </p>
      <Link className="text-link" href="/live-chat/payment-gateways">
        Explore Live Chat for Payment Processing Companies
      </Link>
    </article>

    <article className="info-card">
      <h3>E-commerce Stores</h3>
      <p>
        Answer product questions, support online
        shoppers and capture customer inquiries.
      </p>
      <Link className="text-link" href="/live-chat/ecommerce">
        Explore Live Chat for E-commerce Stores
      </Link>
    </article>

    <article className="info-card">
      <h3>Online Businesses</h3>
      <p>
        Engage website visitors, capture business
        opportunities and support customers online.
      </p>
      <Link className="text-link" href="/live-chat/online-businesses">
        Explore Live Chat for Online Businesses
      </Link>
    </article>

    <article className="info-card">
      <h3>Dental Clinics</h3>
      <p>
        Capture general patient inquiries and
        help prospective patients schedule appointments.
      </p>
      <Link className="text-link" href="/live-chat/dental-clinics">
        Explore Live Chat for Dental Clinics
      </Link>
    </article>

    <article className="info-card">
      <h3>Real Estate Businesses</h3>
      <p>
        Capture buyer, seller and renter inquiries
        and schedule property viewing appointments.
      </p>
      <Link className="text-link" href="/live-chat/real-estate">
        Explore Live Chat for Real Estate
      </Link>
    </article>

    <article className="info-card">
      <h3>Roofing Companies</h3>
      <p>
        Capture roofing leads, estimate requests
        and roof inspection appointments.
      </p>
      <Link className="text-link" href="/live-chat/roofing">
        Explore Live Chat for Roofing Companies
      </Link>
    </article>

    <article className="info-card">
      <h3>Cleaning Companies</h3>
      <p>
        Capture residential and commercial cleaning
        inquiries, quotation requests and appointments.
      </p>
      <Link className="text-link" href="/live-chat/cleaning">
        Explore Live Chat for Cleaning Companies
      </Link>
    </article>

    <article className="info-card">
      <h3>Travel Agencies</h3>
      <p>
        Capture international travel inquiries,
        vacation quotation requests and consultations.
      </p>
      <Link className="text-link" href="/live-chat/travel-agencies">
        Explore Live Chat for Travel Agencies
      </Link>
    </article>

  </div>

  <div className="button-row" style={{marginTop:"32px"}}>
    <Link className="button" href="/free-trial?plan=free">
      Apply for 6 Months Free
    </Link>

    <Link className="text-link" href="/pricing">
      Explore Pricing
    </Link>
  </div>
</div>
<div className="container content-grid">{industries.map(([title,description],index)=><article className="info-card industry" key={title}><span>{String(index+1).padStart(2,"0")}</span><h3>{title}</h3><p>{description}</p></article>)}</div><div className="container industries-note"><h2>Don’t see your industry?</h2><p>BSC Live Chat can be configured for many other service-based businesses. Contact Business Solution Center to discuss your website, customers and lead requirements.</p></div></section><Cta title="Let’s build the right chat experience for your industry." text="Start your 15-day free trial and tell us what your business needs."/></main>}
