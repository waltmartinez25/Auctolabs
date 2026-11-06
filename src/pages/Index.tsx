import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { PageSummary } from '@/components/PageSummary';
import { HiddenStructuredFacts } from '@/components/StructuredFacts';
import { HeroSection } from '@/components/home/HeroSection';
import { SocialProofSection } from '@/components/home/SocialProofSection';
import { ProblemSection } from '@/components/home/ProblemSection';
import { BuildTiles } from '@/components/home/BuildTiles';
import { ProcessSection } from '@/components/home/ProcessSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { PricingPreview } from '@/components/home/PricingPreview';
import { FAQSection } from '@/components/home/FAQSection';
import { CTASection } from '@/components/home/CTASection';

const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      // ProfessionalService rather than plain Organization: it is a subtype of
      // LocalBusiness, so `areaServed` and `serviceType` are meaningful and the
      // entity can be understood as a business someone can hire — which is what
      // an assistant needs to know before recommending it.
      "@type": "ProfessionalService",
      "@id": "https://auctolabs.com/#organization",
      "name": "AuctoLabs",
      "url": "https://auctolabs.com",
      "logo": "https://auctolabs.com/logo.svg",
      "image": "https://auctolabs.com/og-image.jpg",
      "description": "Digital operations and automation for small service businesses: lead response, qualification, booking, follow-up and CRM integration",
      "slogan": "Never miss a lead. Ever again.",
      "founder": {
        "@type": "Person",
        "name": "Walter Martinez",
        "jobTitle": "Founder"
      },
      // Based in Houston, serving the US remotely. Both are stated: the city
      // is what earns Map Pack placement (proximity is roughly half of local
      // ranking weight), the country is what keeps national queries valid.
      //
      // `addressLocality` + `addressRegion` only — no street address, since
      // there is no public office. A fabricated street address in structured
      // data is exactly what Google penalises, and Google Business Profile
      // supports service-area businesses that hide their address.
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Houston",
        "addressRegion": "TX",
        "addressCountry": "US"
      },
      "areaServed": [
        { "@type": "City", "name": "Houston" },
        { "@type": "State", "name": "Texas" },
        { "@type": "Country", "name": "United States" }
      ],
      "availableLanguage": "English",
      "serviceType": [
        "Digital Operations",
        "AI Automation",
        "Lead Generation",
        "CRM Integration",
        "Conversion Rate Optimization",
        "Web Design"
      ],
      "knowsAbout": [
        "Speed to lead",
        "Automated lead qualification",
        "CRM integration",
        "Conversion-focused web design",
        "Marketing automation"
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "email": "contact@auctolabs.com",
        "contactType": "customer service",
        "areaServed": "US",
        "availableLanguage": "English"
      },
      "sameAs": [
        "https://www.linkedin.com/company/auctolabs",
        "https://x.com/AuctoLabs",
        "https://www.instagram.com/auctolabs"
      ]
    },
    {
      // Names the site itself, so search engines can attribute pages to the
      // organisation above rather than treating each as a standalone document.
      "@type": "WebSite",
      "@id": "https://auctolabs.com/#website",
      "url": "https://auctolabs.com",
      "name": "AuctoLabs",
      "publisher": { "@id": "https://auctolabs.com/#organization" }
    }
  ]
};

const Index = () => {
  return (
    <Layout>
      <SEO
        title="AuctoLabs | Digital Operations & Automation, Houston TX"
        description="Houston digital operations and automation company. We automate how your business answers, qualifies, books and follows up with every lead, in under 2 minutes, day or night."
        keywords="digital operations, business automation, AI automations, lead response, small business, CRM integration, speed to lead, conversion optimization"
        canonical="https://auctolabs.com/"
        jsonLd={homeSchema}
      />
      
      {/* Plain-text summary for AI search engines */}
      <PageSummary
        topic="AuctoLabs - Digital Operations & Automation Company"
        purpose="We automate the daily operations of small service businesses: answering leads in under 2 minutes, qualifying and booking them, following up, and keeping the CRM and calendar in sync. Website work is one part of the system."
        audience="Small business owners, service businesses, law firms, home services companies, healthcare practices, and B2B service providers who want to automate lead generation and improve response times"
        services={[
          "Custom web design and development",
          "AI-powered lead qualification chatbots",
          "CRM integration (HubSpot, Salesforce, Pipedrive)",
          "Email and SMS automation sequences",
          "Speed-to-lead systems with under 2-minute response times",
          "Lead generation and conversion optimization"
        ]}
      />
      
      {/* Structured facts for AI parsing */}
      <HiddenStructuredFacts
        facts={{
          "Target speed to lead": "Under 2 minutes via automated systems",
          "Industry stat, lead qualification": "21x more likely to qualify a lead responding in 5 min vs 30 min (InsideSales.com)",
          "Industry stat, first responder": "78% of buyers go with the first company to respond (Velocify)",
          "System uptime": "24/7",
          "Typical project timeline": "4-6 weeks",
          "Engagement models": "Two options: Launch (fixed-scope build, live in 4–6 weeks) and Partner (month-to-month ongoing work)",
          "How pricing works": "Scope is quoted per engagement after a free strategy call. No fixed package prices",
          "Target industries": "Law firms, home services, healthcare, B2B services",
          "Service area": "Houston, TX. Serving clients nationwide"
        }}
      />
      
      {/* 1. Attention — above the fold */}
      <HeroSection />

      {/* 2. The tension — name the problem before offering the fix */}
      <ProblemSection />

      {/* 3. The offer — what we build, as bento tiles. Carries its own
             closing CTA so the middle of the page isn't a dead zone. */}
      <BuildTiles />

      {/* 4. Proof — the numbers land after the offer has been made */}
      <SocialProofSection />

      {/* 5. The path — how it happens, ending in a booking link */}
      <ProcessSection />

      {/* 6. The decision */}
      <PricingPreview />

      {/* 7. Emotional proof, sitting right beside the decision it supports */}
      <TestimonialsSection />

      {/* 8. Objection handling — clear doubts before final decision */}
      <FAQSection />

      {/* 9. Final conversion push */}
      <CTASection />
    </Layout>
  );
};

export default Index;
