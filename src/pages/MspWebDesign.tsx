import { useState } from 'react';
import { ArrowRight, Calendar3, CheckCircle, CheckLg, ArrowClockwise, ShieldCheck, Headset, LightningCharge } from 'react-bootstrap-icons';
import { z } from 'zod';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { CALENDLY_URL, CRM_ASSESS_BASE } from '@/lib/constants';
import { analytics } from '@/lib/analytics';
import { submitInquiry } from '@/lib/inquiry';
import { useToast } from '@/hooks/use-toast';

const mspAuditSchema = z.object({
  first_name: z.string().min(1, 'First name is required').max(100),
  last_name: z.string().min(1, 'Last name is required').max(100),
  email: z.string().email('Please enter a valid work email'),
  website: z.string().min(4, 'Website URL is required').max(500),
  company: z.string().max(200).optional(),
  message: z.string().max(3000).optional(),
});

const workflowSteps = [
  {
    icon: ShieldCheck,
    title: '1. Existing clients go straight to support',
    detail: 'Ticket portals, phone support, and remote-help links stay clearly separated so current clients never clog your sales pipeline.',
  },
  {
    icon: LightningCharge,
    title: '2. New managed IT inquiries get answered in <2 min',
    detail: 'Prospects asking about managed or co-managed IT receive an immediate, tailored acknowledgment and a direct booking link—even after hours.',
  },
  {
    icon: Headset,
    title: '3. Owned handoff + escalation if unassigned',
    detail: 'The inquiry is logged to your CRM/PSA, routed to the right sales owner in Slack or Teams, and escalated automatically if nobody claims it.',
  },
];

const MspWebDesign = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const fd = new FormData(e.currentTarget);
    const raw = {
      first_name: String(fd.get('first_name') || '').trim(),
      last_name: String(fd.get('last_name') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      website: String(fd.get('website') || '').trim(),
      company: String(fd.get('company') || '').trim() || undefined,
      message: String(fd.get('message') || '').trim() || undefined,
    };

    const parsed = mspAuditSchema.safeParse(raw);
    if (!parsed.success) {
      setIsLoading(false);
      toast({
        title: 'Please check your details',
        description: parsed.error.errors[0].message,
        variant: 'destructive',
      });
      return;
    }

    const ok = await submitInquiry({
      source: 'msp-audit',
      first_name: parsed.data.first_name,
      last_name: parsed.data.last_name,
      email: parsed.data.email,
      company: parsed.data.company,
      website: parsed.data.website,
      message: parsed.data.message || `MSP Website & Follow-Up Audit requested for ${parsed.data.website}`,
    });

    setIsLoading(false);
    if (!ok) {
      toast({
        title: 'Something went wrong',
        description: 'Please try again or email contact@auctolabs.com.',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitted(true);
    toast({
      title: 'Audit request received!',
      description: 'Your recorded MSP website & follow-up audit will arrive within 2 business days.',
    });
  };

  return (
    <Layout>
      <SEO
        title="MSP Website Design & Sales Follow-Up | AuctoLabs"
        description="Websites and lead-routing systems built for Managed Service Providers. Separate support from new business, respond in under 2 minutes, and book more managed IT calls."
        canonical="/msp-web-design"
      />

      {/* Hero */}
      <section className="section-padding pt-32 pb-16">
        <div className="container-custom">
          <AnimatedSection>
            <div className="max-w-3xl mx-auto text-center">
              <span className="text-primary font-semibold mb-4 block text-sm uppercase tracking-widest">
                For Managed Service Providers
              </span>
              <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 leading-tight">
                Turn more MSP website inquiries into <em>sales conversations.</em>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                We build websites that explain your managed IT services, send existing clients to support, and route new prospects to someone who owns the follow-up.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button asChild variant="hero" size="lg">
                  <a
                    href={`${CRM_ASSESS_BASE}/assess/msp?utm_source=website&utm_medium=cta&utm_campaign=msp-web-design`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Start Free MSP Lead Flow Assessment
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a
                    href={CALENDLY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => analytics.calendlyOpen('msp_hero')}
                  >
                    <Calendar3 className="mr-2 w-4 h-4" />
                    Book MSP Review Call
                  </a>
                </Button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Sales vs Support Workflow */}
      <section className="section-padding bg-secondary/30 py-16">
        <div className="container-custom">
          <AnimatedSection>
            <div className="max-w-2xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
                Stop mixing support tickets with new MRR deals
              </h2>
              <p className="text-muted-foreground">
                Here is what happens when a prospect asks about managed or co-managed IT on a system built by AuctoLabs.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {workflowSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <AnimatedSection key={step.title} delay={i * 80}>
                  <div className="soft-card p-7 h-full">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="text-lg font-serif font-bold mb-3">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.detail}</p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Two Ways to Engage */}
      <section className="section-padding py-16">
        <div className="container-custom">
          <AnimatedSection>
            <div className="max-w-2xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
                Two ways to fix your MSP pipeline
              </h2>
              <p className="text-muted-foreground">
                Whether your site just needs better routing or a ground-up rebuild, we scope around what you actually need.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <AnimatedSection>
              <div className="soft-card p-8 h-full flex flex-col">
                <span className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Fast Wedge · 7 Days</span>
                <h3 className="text-2xl font-serif font-bold mb-3">Intake &amp; Follow-Up Fix</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Keep your existing website and fix what happens after someone clicks &ldquo;Contact&rdquo; or &ldquo;Talk to Sales.&rdquo;
                </p>
                <ul className="space-y-3 text-sm mb-6 flex-1">
                  <li className="flex items-start gap-2.5"><CheckLg className="w-4 h-4 text-primary shrink-0 mt-0.5" />Separate Sales vs. Support inquiry paths</li>
                  <li className="flex items-start gap-2.5"><CheckLg className="w-4 h-4 text-primary shrink-0 mt-0.5" />Under-2-minute automated acknowledgment + booking</li>
                  <li className="flex items-start gap-2.5"><CheckLg className="w-4 h-4 text-primary shrink-0 mt-0.5" />CRM/PSA routing, Slack/Teams alerts, and escalation</li>
                </ul>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={100}>
              <div className="soft-card p-8 h-full flex flex-col border-2 border-primary/40">
                <span className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Full Build · 4–6 Weeks</span>
                <h3 className="text-2xl font-serif font-bold mb-3">MSP Website + Sales System</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  A complete conversion-focused MSP website plus the automated follow-up and booking engine wired underneath.
                </p>
                <ul className="space-y-3 text-sm mb-6 flex-1">
                  <li className="flex items-start gap-2.5"><CheckLg className="w-4 h-4 text-primary shrink-0 mt-0.5" />Clear Managed &amp; Co-Managed IT service pages</li>
                  <li className="flex items-start gap-2.5"><CheckLg className="w-4 h-4 text-primary shrink-0 mt-0.5" />Mobile-first inquiry path + full intake automation</li>
                  <li className="flex items-start gap-2.5"><CheckLg className="w-4 h-4 text-primary shrink-0 mt-0.5" />60-day qualified-lead invoice guarantee on Launch builds</li>
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Audit Form */}
      <section id="msp-audit-form" className="section-padding bg-secondary/30 py-16">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto soft-card p-8 md:p-10">
            <h2 className="text-2xl md:text-3xl font-serif font-bold mb-2">
              Get a Free 3–5 Minute MSP Website Audit
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              Send your URL. We&apos;ll record a short walkthrough covering how clearly your managed IT offer reads, how a mobile buyer reaches sales, and how we&apos;d separate sales from support—delivered within 2 business days.
            </p>

            {isSubmitted ? (
              <div className="text-center py-8">
                <CheckCircle className="w-14 h-14 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-serif font-bold mb-2">Audit Request Received!</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Check your inbox for confirmation. Want to walk through your current setup live instead?
                </p>
                <Button asChild variant="hero">
                  <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                    <Calendar3 className="mr-2 w-4 h-4" />
                    Book MSP Review Call
                  </a>
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="msp_first" className="block text-sm font-medium mb-1.5">First Name *</label>
                    <Input id="msp_first" name="first_name" required placeholder="Alex" className="bg-secondary/50" />
                  </div>
                  <div>
                    <label htmlFor="msp_last" className="block text-sm font-medium mb-1.5">Last Name *</label>
                    <Input id="msp_last" name="last_name" required placeholder="Morgan" className="bg-secondary/50" />
                  </div>
                </div>
                <div>
                  <label htmlFor="msp_email" className="block text-sm font-medium mb-1.5">Work Email *</label>
                  <Input id="msp_email" name="email" type="email" required placeholder="alex@yourmsp.com" className="bg-secondary/50" />
                </div>
                <div>
                  <label htmlFor="msp_website" className="block text-sm font-medium mb-1.5">MSP Website URL *</label>
                  <Input id="msp_website" name="website" type="url" required placeholder="https://yourmsp.com" className="bg-secondary/50" />
                </div>
                <div>
                  <label htmlFor="msp_company" className="block text-sm font-medium mb-1.5">Company Name</label>
                  <Input id="msp_company" name="company" placeholder="Your MSP" className="bg-secondary/50" />
                </div>
                <div>
                  <label htmlFor="msp_msg" className="block text-sm font-medium mb-1.5">Anything specific to check? (optional)</label>
                  <Textarea id="msp_msg" name="message" rows={3} placeholder="e.g. ConnectWise/Autotask routing, co-managed IT page, mobile contact form..." className="bg-secondary/50" />
                </div>
                <Button type="submit" variant="hero" className="w-full" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <ArrowClockwise className="mr-2 h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Send My Free MSP Audit
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default MspWebDesign;
