import type {Metadata} from "next";import Script from "next/script";import {Manrope,Plus_Jakarta_Sans} from "next/font/google";import {SiteHeader} from "@/components/site-header";import {SiteFooter} from "@/components/site-footer";import { StructuredData } from "@/components/structured-data";import "./globals.css";
const body=Manrope({variable:"--font-body",subsets:["latin"]});const display=Plus_Jakarta_Sans({variable:"--font-display",subsets:["latin"]});
export const metadata:Metadata={metadataBase:new URL("https://www.bsctelemarketing.com"),title:{default:"BSC Live Chat | Human + AI Customer Conversations",template:"%s | BSC Live Chat"},description:"Business Solution Center helps businesses support website visitors, capture qualified leads and stay available 24/7 with BSC Live Chat.",
openGraph: {
  type: "website",
  siteName: "BSC Live Chat",
  locale: "en_US",
  title: "Human + AI Live Chat & Appointment Booking",
  description: "Capture leads, answer customer questions and book appointments with BSC Human + AI Live Chat. Apply for our 6-month free plan."
},
twitter: {
  card: "summary_large_image",
  title: "Human + AI Live Chat & Appointment Booking",
  description: "Human live chat, automatic AI responses, lead capture and appointment booking for businesses."
}
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body className={`${body.variable} ${display.variable}`}><StructuredData/><SiteHeader/>{children}<SiteFooter/><Script src="https://live.bsctelemarketing.com/widget/widget.js?v=3" data-company-id="3edbecf4-57dc-4c10-878f-ab67f54121da" data-welcome="Hello! How can we help you today?" strategy="afterInteractive"/></body></html>}
