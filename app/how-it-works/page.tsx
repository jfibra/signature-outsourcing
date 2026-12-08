import type { Metadata } from "next"
import { CheckCircle2, ShieldCheck } from "lucide-react"
import ContactForm from "@/components/contact-form"
import HowItWorksSection from "@/components/how-it-works"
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

const managedOperations = [
  "Recruitment",
  "HR Management",
  "Payroll",
  "Benefits",
  "Compliance",
  "Retention",
  "Legal",
  "ISO Quality",
  "Facilities",
  "Workstations",
  "IT Support",
  "Fast Fiber Internet",
]

const clientProvides = [
  "Involvement in the interview process to select the exact candidate who fits your team",
  "Onboarding and training your new team member(s) on your workflows and drawing standards",
  "Welcoming them as an integrated part of your team so they feel valued long-term",
  "Providing any specialized software licenses (e.g. AutoCAD, Revit, CostX, Bluebeam) you require",
]

const processFaqs: FaqItem[] = [
  {
    question: "How long does it take to hire a dedicated CAD Designer or Engineer?",
    answer:
      "Most clients interview shortlisted candidates within 1–2 weeks of sharing a job description, with full onboarding completed within 2–4 weeks depending on role seniority.",
  },
  {
    question: "Can our offshore staff work from the Cebu office or remotely?",
    answer:
      "Yes. Your full-time team member can be based in our secure Cebu I.T. Park office, work remotely from home, or operate in a hybrid setup—whichever works best for your workflow.",
  },
  {
    question: "Who manages daily tasks versus HR and payroll?",
    answer:
      "Your offshore staff report directly to you every day during your local working hours, just like local employees. Signature Outsourcing handles 100% of Philippine recruitment, HR, payroll, government benefits, IT hardware, and retention.",
  },
]

export async function generateMetadata(): Promise<Metadata> {
  const seo = await resolveSeo("/how-it-works", {
    fallback: {
      title: "How It Works — 4 Simple Steps to Your Offshore Team | Signature Outsourcing",
      description:
        "Discover our 4-step process to hire dedicated full-time CAD designers, engineers, estimators, and construction support staff in the Philippines.",
    },
  })
  return toNextMetadata(seo)
}

export default async function HowItWorksPage() {
  const seo = await resolveSeo("/how-it-works")
  const breadcrumbs = [{ label: "Home", href: "/" }, { label: "How It Works" }]
  const jsonLd = [...getStructuredDataBlocks(seo), buildBreadcrumbJsonLd(breadcrumbs), buildFaqJsonLd(processFaqs)]

  return (
    <main className="overflow-hidden bg-white">
      <SeoJsonLd data={jsonLd} />

      <InnerPageHero
        eyebrowIndex="02"
        eyebrowLabel="Our Process"
        title="HOW IT WORKS —"
        titleAccent="4 SIMPLE STEPS."
        subtitle="Signature Outsourcing hires you a dedicated, full-time employee in the Philippines—office-based in Cebu I.T. Park, remote, or hybrid—while we handle 100% of local operations."
        breadcrumbs={breadcrumbs}
        image="/philippine-office-team.png"
        imageAlt="Signature Outsourcing Cebu office team collaborating"
        badgeText="2–4 Week Typical Onboarding"
        highlights={["Direct University Network", "You Hand-Pick Candidates", "100% Managed HR & IT", "Your Timezone"]}
        ctaLabel="Start Your Hiring Brief"
        ctaHref="#contact-form"
      />

      {/* Reusable 4-Step Process + Stepped Achievements */}
      <HowItWorksSection />

      {/* Operations Breakdown + Sticky Contact Form */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4 mb-3">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#00c2ff]">Full Operations</span>
                <span className="h-[1px] w-10 bg-slate-300" />
              </div>
              <h2 className="font-display text-4xl sm:text-5xl uppercase font-semibold text-[#0a2642] leading-[0.9] mb-4">
                WE MANAGE THE OPERATIONS SO YOU FOCUS ON DELIVERY.
              </h2>
              <p className="text-slate-600 text-base leading-relaxed mb-8">
                Because we specialize in CAD Design and Civil Engineering, we are deeply connected to the engineering
                community, personally know professors at top Philippine universities, and vet candidates thoroughly
                before you ever meet them.
              </p>

              {/* 12-Item Managed Operations Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 mb-12">
                {managedOperations.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 p-4 rounded-md bg-[#f4f8fb] border border-slate-200 hover:border-[#00c2ff] transition-colors"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#00c2ff] shrink-0" />
                    <span className="font-semibold text-sm text-[#0a2642]">{item}</span>
                  </div>
                ))}
              </div>

              {/* What You Provide */}
              <div className="p-7 rounded-md bg-[#061526] text-white mb-8 border-t-4 border-t-[#00c2ff]">
                <h3 className="font-display text-3xl uppercase font-semibold text-white mb-5">What You Provide</h3>
                <ul className="space-y-3.5">
                  {clientProvides.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-slate-200">
                      <CheckCircle2 className="w-5 h-5 text-[#00c2ff] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <FaqAccordion items={processFaqs} />
            </div>

            <div id="contact-form" className="lg:col-span-5 lg:sticky lg:top-28" tabIndex={-1}>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
