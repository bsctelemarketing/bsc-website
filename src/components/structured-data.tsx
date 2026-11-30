export function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.bsctelemarketing.com/#organization",
        name: "Business Solution Center",
        alternateName: "BSC Live Chat",
        url: "https://www.bsctelemarketing.com"
      },
      {
        "@type": "WebSite",
        "@id": "https://www.bsctelemarketing.com/#website",
        url: "https://www.bsctelemarketing.com",
        name: "BSC Live Chat",
        publisher: {
          "@id": "https://www.bsctelemarketing.com/#organization"
        },
        inLanguage: ["en", "da"]
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://www.bsctelemarketing.com/#software",
        name: "BSC Live Chat",
        url: "https://www.bsctelemarketing.com/live-chat/human-ai",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: "Human and AI live chat software that helps businesses answer customer questions, capture leads and book appointments directly through their websites.",
        featureList: [
          "Real-time human live chat",
          "Automatic AI responses",
          "AI appointment booking",
          "Human-assisted appointment booking",
          "Customer self-service appointment booking",
          "Lead capture",
          "Multilingual customer support",
          "Website visitor tracking",
          "Customer satisfaction surveys",
          "AI reply suggestions"
        ],
        provider: {
          "@id": "https://www.bsctelemarketing.com/#organization"
        }
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c")
      }}
    />
  );
}