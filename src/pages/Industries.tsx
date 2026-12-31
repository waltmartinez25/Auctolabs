import { Link } from 'react-router-dom';
import { ArrowRight, CheckLg, Calendar3 } from 'react-bootstrap-icons';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { pageBreadcrumb } from '@/lib/breadcrumbs';
import { Button } from '@/components/ui/button';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { CALENDLY_URL, CRM_ASSESS_BASE, CTA_BOOK } from '@/lib/constants';

const industries = [
  {
    id: 'law-firms',
    label: 'Law Firms',
    overline: 'Legal Services',
    tagline: 'Speed-to-lead wins cases.',
    pain: 'Every minute you wait to reach a potential client, your competitor is already on the phone. Most law firm inquiries come in after hours, and the first to respond gets the case.',
    stats: [
      { value: '24/7', label: 'after-hours inquiry capture & confirmation' },
      { value: '< 2 min', label: 'target initial acknowledgement speed' },
      { value: '100%', label: 'inquiries logged with clear owner assignment' },
    ],
    features: [
      'AI-powered case intake and qualification',
      'SMS/email response to new inquiries in under 2 minutes',
      'CRM integration (Clio, HubSpot, Salesforce)',
      'After-hours automated lead capture',
      'Appointment booking and calendar sync',
    ],
  },
  {
    id: 'real-estate',
    label: 'Real Estate',
    overline: 'Real Estate & Home Services',
    tagline: 'First to respond gets the listing.',
    pain: '80% of buyers and sellers go with the first agent who responds. Most inquiries come outside business hours, and without automation, you\'re handing leads to your competition.',
    stats: [
      { value: '24/7', label: 'after-hours inquiry capture & routing' },
      { value: '< 2 min', label: 'target first-response acknowledgement' },
      { value: 'Zero', label: 'manual copy-paste between web forms & CRM' },
    ],
    features: [
      'After-hours AI lead qualification',
      'MLS and CRM synchronization',
      'Automated showing scheduling',
      'Buyer and seller nurture sequences',
      'Lead scoring, routing, and follow-up',
    ],
  },
  {
    id: 'health-wellness',
    label: 'Health & Wellness',
    overline: 'Healthcare & Wellness Practices',
    tagline: 'Answer at 10pm without being awake.',
    pain: 'Patients research and book online, often at night or on weekends. If your intake process isn\'t automated, they\'ll book with a practice that is before you even see the request.',
    stats: [
      { value: '24/7', label: 'online booking & digital intake capture' },
      { value: 'Auto', label: 'appointment confirmations & reminders' },
      { value: '1-click', label: 'staff handoff for special requests' },
    ],
    features: [
      'Online booking integration',
      'New patient digital intake forms',
      'Automated appointment reminders',
      'Post-visit follow-up sequences',
      'Review and referral generation',
    ],
  },
  {
    id: 'b2b',
    label: 'B2B & IT Services',
    overline: 'B2B & Technology Services',
    tagline: 'Stop losing deals in the follow-up gaps.',
    pain: 'B2B sales cycles are long and complex. Without automation, leads go cold before your team can reach them, and manual tasks eat up the hours your team should spend closing deals.',
    stats: [
      { value: 'Separate', label: 'support portal vs. new sales inquiry routing' },
      { value: 'CRM Sync', label: 'shared handoff between sales & delivery' },
      { value: 'Stop-safe', label: 'follow-ups pause automatically on reply/booking' },
    ],
    features: [
      'Multi-touch outreach sequences',
      'CRM pipeline automation (Salesforce, HubSpot)',
      'Lead scoring, routing, and assignment',
      'Slack and Teams notifications',
      'Custom dashboards and reporting',
    ],
  },
];

// Google retired the FAQPage rich result in May 2026, so this no longer
// carries FAQ markup — the breadcrumb is the only structured data this page
// needs. The visible Q&A copy on the page is untouched and still readable
// by answer engines that don't depend on schema.org markup for it.
const industriesSchema = {
  "@context": "https://schema.org",
  "@graph": [pageBreadcrumb('Industries')]
};

const Industries = () => {
  return (
    <Layout>
      <SEO
        title="AI Automation for Law Firms & Home Services"
        description="Done-for-you lead response and web systems for law firms, real estate, health & wellness, and B2B services. Each with its own intake problem to solve."
        keywords="law firm automation, real estate lead generation, healthcare patient acquisition, B2B automation, industry-specific web design, AI automation agency"
        canonical="https://auctolabs.com/industries"
        jsonLd={industriesSchema}
      />

      {/* Hero */}
      <section className="section-padding pt-32">
        <div className="container-custom">
          <AnimatedSection>
            <div className="text-center max-w-4xl mx-auto">
              <span className="text-primary font-semibold text-sm uppercase tracking-widest mb-4 block">
                Who We Serve
              </span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-tight">
                Built for businesses that{' '}
                <em>can't afford to lose leads.</em>
              </h1>
              <p className="text-xl text-muted-foreground mb-3 max-w-2xl mx-auto">
                Every industry has a different growth bottleneck. We've built systems for four of the most lead-sensitive service businesses, and we know exactly what moves the needle in each.
              </p>
              <p className="text-base font-semibold text-foreground mb-10">
                Jump to your industry, or keep scrolling to see them all.
              </p>
              {/* Anchor chips */}
              <div className="flex flex-wrap gap-3 justify-center">
                {industries.map((ind) => (
                  <a
                    key={ind.id}
                    href={`#${ind.id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border bg-background hover:border-primary/40 hover:text-primary text-sm font-medium text-muted-foreground transition-colors"
                  >
                    {ind.label}
                    <ArrowRight className="w-3 h-3" />
                  </a>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Industry sections */}
      {industries.map((industry, i) => {
        const isEven = i % 2 === 0;
        return (
          <section
            key={industry.id}
            id={industry.id}
            className={`section-padding border-b border-border/40${i % 2 !== 0 ? ' bg-secondary/20' : ''}`}
          >
            <div className="container-custom">
              <div className={`grid lg:grid-cols-2 gap-16 lg:gap-24 items-start ${isEven ? '' : 'lg:[&>*:first-child]:order-last'}`}>

                {/* Left — copy */}
                <AnimatedSection variant={isEven ? 'fadeUp' : 'fadeUp'} delay={0}>
                  <span className="text-primary font-semibold text-sm uppercase tracking-widest mb-4 block">
                    {industry.overline}
                  </span>
                  <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 leading-tight">
                    {industry.label}
                  </h2>
                  <p className="text-xl font-semibold text-primary mb-6 italic">
                    {industry.tagline}
                  </p>
                  <p className="text-base text-muted-foreground leading-relaxed mb-8">
                    {industry.pain}
                  </p>

                  {/* Features */}
                  <ul className="space-y-3 mb-10">
                    {industry.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3">
                        <CheckLg className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span className="text-sm font-medium text-foreground">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-3">
                    <Button asChild variant="hero" size="lg">
                      <Link to="/contact">
                        Get a free strategy call
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Link>
                    </Button>
                    {(industry.id === 'law-firms' || industry.id === 'b2b') && (
                      <Button asChild variant="outline" size="lg">
                        <a
                          href={`${CRM_ASSESS_BASE}/assess/${industry.id === 'law-firms' ? 'law' : 'msp'}?utm_source=website&utm_medium=cta&utm_campaign=industries`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {industry.id === 'law-firms' ? 'Law Firm Intake Assessment' : 'MSP Lead Flow Assessment'}
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </a>
                      </Button>
                    )}
                    {industry.id === 'b2b' && (
                      <Button asChild variant="outline" size="lg">
                        <Link to="/msp-web-design">
                          For MSPs: Website &amp; Follow-Up
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                      </Button>
                    )}
                  </div>
                </AnimatedSection>

                {/* Right — stats */}
                <AnimatedSection variant="fadeUp" delay={150}>
                  <div className="soft-card rounded-3xl p-8 border border-border/40">
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-8">
                      Operational standards we design for
                    </p>
                    <div className="space-y-8">
                      {industry.stats.map((stat) => (
                        <div key={stat.label} className="flex items-baseline gap-4 pb-8 border-b border-border/30 last:border-0 last:pb-0">
                          <span className="text-5xl font-black text-primary leading-none shrink-0">
                            {stat.value}
                          </span>
                          <span className="text-sm font-semibold text-foreground leading-snug">
                            {stat.label}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 pt-6 border-t border-border/30">
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        Results are based on client systems deployed by AuctoLabs. Actual outcomes vary by business size, market, and starting point.
                      </p>
                    </div>
                  </div>
                </AnimatedSection>

              </div>
            </div>
          </section>
        );
      })}

      {/* Many More */}
      <section className="section-padding bg-secondary/20 border-b border-border/40">
        <div className="container-custom">
          <AnimatedSection variant="fadeUp">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <span className="text-primary font-semibold text-sm uppercase tracking-widest mb-4 block">
                Not Listed Here?
              </span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-5 leading-tight">
                We work with any service business{' '}
                <em>that depends on leads.</em>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                The systems we build (automated lead capture, qualification, follow-up, and CRM sync) work for any business that generates revenue through client relationships. If your business lives and dies by leads, we can build the infrastructure.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
              {[
                'Consulting',
                'Financial Services',
                'Home Services',
                'Insurance',
                'Coaching & Courses',
                'Cleaning Services',
                'Accounting & Tax',
                'Logistics & Freight',
                'Dental & Orthodontics',
                'Mortgage & Lending',
                'Staffing & Recruiting',
                'Event Planning',
              ].map((industry) => (
                <span
                  key={industry}
                  className="px-4 py-2 rounded-full border border-border bg-background text-sm font-medium text-muted-foreground"
                >
                  {industry}
                </span>
              ))}
              <span className="px-4 py-2 rounded-full border border-primary/40 bg-primary/5 text-sm font-semibold text-primary">
                + Your Industry
              </span>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section-padding">
        <div className="container-custom">
          <AnimatedSection variant="scaleUp">
            <div className="rounded-3xl bg-primary/5 border border-primary/20 p-10 md:p-16 text-center max-w-3xl mx-auto">
              <span className="text-primary font-semibold text-sm uppercase tracking-widest mb-4 block">
                Ready to Get Started
              </span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 leading-tight">
                Which industry are{' '}
                <em>you growing?</em>
              </h2>
              <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto leading-relaxed">
                Book a free 30-minute strategy call. We'll audit your current setup and show you exactly what a system built for your industry would look like.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button asChild variant="hero" size="lg">
                  <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                    <Calendar3 className="mr-2 w-4 h-4" />
                    {CTA_BOOK.primary}
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/pricing">
                    See Pricing
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default Industries;
