import type { Metadata } from "next"
import { CheckCircle2, Building2, ShieldCheck, Globe2, Users } from "lucide-react"
import ContactForm from "@/components/contact-form"
import InnerPageHero from "@/components/inner-page-hero"
import FaqAccordion, { type FaqItem } from "@/components/faq-accordion"
import SeoJsonLd from "@/components/seo-json-ld"
import {
  resolveSeo,
  toNextMetadata,
  getStructuredDataBlocks,
  buildFaqJsonLd,
  buildBreadcrumbJsonLd,
} from "@/lib/mydailykit"

const aboutFaqs: FaqItem[] = [
  {
    question: "Where is Signature Outsourcing located?",
    answer:
      "Our head office is located at 9th Floor Park Centrale Tower, Jose Ma. Del Mar Street, B2 L3 Cebu I.T. Park, Cebu City, Philippines. We operate as an independent division of Evo Tech Software Solutions Inc., proudly serving international clients since 2015.",
  },
  {
    question: "What industries and roles does Signature Outsourcing specialize in?",
    answer:
      "Our #1 flagship specialty is offshore CAD Design & Drafting (AutoCAD 2D/3D, Revit, Civil 3D, BIM), alongside dedicated Civil Engineers, Project Engineers, Quantity Surveyors, Contract Administrators, Structural Design Engineers, and Construction Bookkeepers.",
  },
  {
    question: "How much can we save compared to hiring locally?",
    answer:
      "Clients across Australia, the United States, New Zealand, and the United Kingdom typically save up to 75% compared to local recruitment, salary, super/payroll taxes, and office overhead.",
  },
]

export async function generateMetadata(): Promise<Metadata> {
  const seo = await resolveSeo("/about-us", {
    fallback: {
      title: "About Us — Your Trusted Outsourcing Partner | Signature Outsourcing",
      description:
        "Signature Outsourcing, a division of Evo Tech Software Solutions Inc., has been providing tailored Philippine offshoring for construction and engineering firms since 2015.",
    },
  })
  return toNextMetadata(seo)
}

export default async function AboutUsPage() {
  const seo = await resolveSeo("/about-us")
  const breadcrumbs = [{ label: "Home", href: "/" }, { label: "About Us" }]
  const jsonLd = [...getStructuredDataBlocks(seo), buildBreadcrumbJsonLd(breadcrumbs), buildFaqJsonLd(aboutFaqs)]

  return (
    <main className="overflow-hidden bg-white">
      <SeoJsonLd data={jsonLd} />

      <InnerPageHero
        eyebrowIndex="01"
        eyebrowLabel="About Signature Outsourcing"
        title="YOUR TRUSTED"
        titleAccent="OFFSHORING PARTNER."
        subtitle="A division of Evo Tech Software Solutions Inc., proudly serving construction companies, civil engineers, and developers from Cebu I.T. Park since 2015."
        breadcrumbs={breadcrumbs}
        image="/photos/engineering-team.jpg"
        imageAlt="Signature Outsourcing engineering and CAD team in Cebu I.T. Park"
        badgeText="Serving Global Firms Since 2015"
        highlights={["Cebu I.T. Park HQ", "Up to 75% Cost Savings", "Top 1% Vetted Talent", "ISO-Grade Operations"]}
        ctaLabel="Talk To Our Team"
        ctaHref="#contact-form"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Editorial Content */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4 mb-3">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#00c2ff]">Who We Are</span>
                <span className="h-[1px] w-10 bg-slate-300" />
              </div>
              <h2 className="font-display text-4xl sm:text-5xl uppercase font-semibold text-[#0a2642] leading-[0.9] mb-6">
                PERSONALIZED SERVICE WITH CORPORATE-SCALE CAPABILITIES.
              </h2>

              <div className="space-y-5 text-slate-600 text-base leading-relaxed mb-10">
                <p>
                  Welcome to <strong className="text-[#0a2642]">Signature Outsourcing</strong>, a trusted division of
                  Evo Tech Software Solutions Inc., proudly serving businesses since 2015. With multiple offices across
                  the Philippines, we have direct access to top-tier CAD designers, civil engineers, and construction
                  specialists—ensuring our clients receive exceptional service and technical expertise.
                </p>
                <p>
                  As an independent division, we specialize in providing tailored outsourcing solutions for construction
                  companies, engineering consultancies, and developers, understanding their unique demands and industry
                  challenges. Yet, we operate with the resources and strength of a much larger organization, giving our
                  clients the perfect blend of personalized service and corporate-scale capabilities.
                </p>
                <p>
                  At Signature Outsourcing, we believe in efficiency, reliability, and innovation—helping businesses
                  build a stronger foundation for success. Let&apos;s construct something great together.
                </p>
              </div>

              {/* 4 Pillar Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
                {[
                  {
                    icon: Building2,
                    title: "Cebu I.T. Park Offices",
                    desc: "Modern enterprise workstations, redundant fiber internet, and secure office facilities.",
                  },
                  {
                    icon: Users,
                    title: "Top 1% Technical Talent",
                    desc: "Direct university & industry connections for CAD designers, engineers, and estimators.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "ISO-Grade Security",
                    desc: "Strict data protection, hardware security, and full Philippine HR & legal compliance.",
                  },
                  {
                    icon: Globe2,
                    title: "Global Timezone Sync",
                    desc: "Dedicated full-time teams aligned to Australia, US, UK, NZ, and Singapore business hours.",
                  },
                ].map((card) => {
                  const Icon = card.icon
                  return (
                    <div
                      key={card.title}
                      className="p-6 rounded-md bg-[#f4f8fb] border border-slate-200 hover:border-[#00c2ff] transition-colors"
                    >
                      <div className="w-10 h-10 rounded-sm bg-[#061526] text-[#00c2ff] flex items-center justify-center mb-4">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-2xl uppercase font-semibold text-[#0a2642] leading-none mb-2">
                        {card.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
                    </div>
                  )
                })}
              </div>

              {/* Callout Strip */}
              <div className="p-6 rounded-md bg-[#061526] text-white border-l-4 border-l-[#00c2ff] mb-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#00c2ff] shrink-0 mt-1" />
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                    <strong className="text-white">Ready to save up to 75% off your current staffing costs?</strong>{" "}
                    Fill out the consultation form and our recruitment specialists will prepare a tailored staffing
                    roadmap for your business.
                  </p>
                </div>
              </div>

              <FaqAccordion items={aboutFaqs} />
            </div>

            {/* Right Sticky Consultation Form */}
            <div id="contact-form" className="lg:col-span-5 lg:sticky lg:top-28" tabIndex={-1}>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
