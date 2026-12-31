import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { pageBreadcrumb } from '@/lib/breadcrumbs';
import { AnimatedSection } from '@/components/ui/AnimatedSection';

const privacySchemaGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      name: 'Privacy Policy',
      url: 'https://auctolabs.com/privacy',
      description: 'How AuctoLabs collects, uses, and protects personal information.',
      publisher: { '@type': 'Organization', name: 'AuctoLabs', url: 'https://auctolabs.com' },
    },
    pageBreadcrumb('Privacy Policy'),
  ],
};

const Privacy = () => {
  return (
    <Layout>
      <SEO
        title="AuctoLabs Privacy Policy: How We Protect Your Data"
        description="AuctoLabs Privacy Policy. Learn how we collect, use, and protect your personal information when you use our web design and AI automation services worldwide."
        keywords="privacy policy, data protection, personal information, AuctoLabs privacy"
        canonical="https://auctolabs.com/privacy"
        jsonLd={privacySchemaGraph}
      />
      
      <section className="section-padding">
        <div className="container-custom">
          <AnimatedSection>
            <div className="max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-8 text-foreground">Privacy Policy</h1>
              
              <div className="prose prose-lg text-muted-foreground space-y-6">
                <p className="text-sm">Last updated: December 31, 2026</p>
                
                <h2 className="text-2xl font-serif font-bold text-foreground mt-8">1. Information We Collect</h2>
                <p>We collect information you provide directly to us—such as your name, company, website, email, phone number, and workflow answers—when you submit a contact form, request an assessment, book a call, or email us.</p>
                
                <h2 className="text-2xl font-serif font-bold text-foreground mt-8">2. How We Use Your Information</h2>
                <p>We use this information to prepare and deliver requested website or workflow assessments, respond to inquiries, schedule consultations, and improve our services. We do not send automated marketing SMS without explicit consent, and you may opt out of email or SMS follow-ups at any time.</p>
                
                <h2 className="text-2xl font-serif font-bold text-foreground mt-8">3. Analytics &amp; Service Providers</h2>
                <p>We use Google Analytics 4 (GA4) to understand aggregate site traffic, Calendly for optional appointment scheduling, and our internal CRM and workflow automation infrastructure to route and respond to your requests. We do not sell or rent your personal information.</p>
                
                <h2 className="text-2xl font-serif font-bold text-foreground mt-8">4. Data Security &amp; Your Rights</h2>
                <p>We use access controls, encrypted transport (HTTPS), and private storage for submitted records. You may request access to, correction of, or deletion of your personal information by emailing us.</p>

                <h2 className="text-2xl font-serif font-bold text-foreground mt-8">5. Accessibility</h2>
                <p>AuctoLabs is committed to keeping our website accessible (WCAG 2.1 AA). If you encounter any barrier while using our site or forms, please contact us so we can assist you promptly.</p>
                
                <h2 className="text-2xl font-serif font-bold text-foreground mt-8">6. Contact Us</h2>
                <p>Questions, opt-out requests, or data deletion requests can be sent to <a href="mailto:contact@auctolabs.com" className="text-primary hover:underline">contact@auctolabs.com</a>.</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default Privacy;
