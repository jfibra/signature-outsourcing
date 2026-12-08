import type { Metadata } from "next"
import { CheckCircle2, Award } from "lucide-react"
import ContactForm from "@/components/contact-form"
import InnerPageHero from "@/components/inner-page-hero"
import FaqAccordion, { type FaqItem } from "@/components/faq-accordion"
import SeoJsonLd from "@/components/seo-json-ld"
import {
  resolveSeo,
  toNextMetadata,
  getStructuredDataBlocks,
  buildFaqJsonLd,
  buildServiceJsonLd,
  buildBreadcrumbJsonLd,
} from "@/lib/mydailykit"

const software = [
  "MS Excel (Advanced Estimating)",
  "AutoCAD 2D",
  "Bluebeam Revu",
  "CostX",
  "Expert Estimation (Pronamics)",
  "Cordell Estimator (CoreLogic)",
]

const faqs: FaqItem[] = [
  {
    question: "Which project phases can offshore Quantity Surveyors support?",
    answer:
      "Our Filipino Quantity Surveyors and Estimators support Feasibility, Design, Tender, Post-Tender, and active Construction phases—including BOQs, material take-offs, RFQs, and pricing databases.",
  },
  {
    question: "Do your QS Engineers have international estimating experience?",
    answer:
      "Yes. Many of our Quantity Surveyors have years of remote experience supporting contractors and developers across Australia, the United States, New Zealand, Singapore, and the Middle East.",
  },
]

export async function generateMetadata(): Promise<Metadata> {
  const seo = await resolveSeo("/services/staffing-categories/qs-estimator", {
    context: { role: "Quantity Surveyors & Estimators" },
    fallback: {
      title: "Offshore Quantity Surveyors & Estimators Philippines | Signature Outsourcing",
      description:
        "Scale your estimating capacity with dedicated QS Engineers and Quantity Surveyors in the Philippines for accurate BOQs, take-offs, and tenders.",
    },
  })
  return toNextMetadata(seo)
}

export default async function QuantitySurveyorsPage() {
  const seo = await resolveSeo("/services/staffing-categories/qs-estimator", {
    context: { role: "Quantity Surveyors & Estimators" },
  })
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Positions" },
    { label: "Quantity Surveyors" },
  ]
  const jsonLd = [
    ...getStructuredDataBlocks(seo),
    buildBreadcrumbJsonLd(breadcrumbs),
    buildServiceJsonLd({
      name: "Offshore Quantity Surveyors & Estimators",
      description:
        "Dedicated Filipino QS Engineers and Estimators delivering accurate BOQs, material take-offs, tender bids, and cost planning.",
      path: "/services/staffing-categories/qs-estimator",
      serviceType: "Quantity Surveying & Estimating Outsourcing",
    }),
    buildFaqJsonLd(faqs),
  ]

  return (
    <main className="overflow-hidden bg-white">
      <SeoJsonLd data={jsonLd} />

      <InnerPageHero
        eyebrowIndex="03"
        eyebrowLabel="QS Engineers & Estimators"
        title="OFFSHORE QUANTITY"
        titleAccent="SURVEYORS & ESTIMATORS."
        subtitle="Double your tender output and build a reliable estimating department in the Philippines—with up to 75% cost savings compared to hiring locally."
        breadcrumbs={breadcrumbs}
        image="/photos/quantity-surveyor.jpg"
        imageAlt="Filipino Quantity Surveyor reviewing architectural plans and cost spreadsheets"
        badgeText="Tender, BOQ & Take-Off Specialists"
        highlights={["CostX & Bluebeam Revu", "BOQ & Take-Offs", "Pronamics & Cordell", "Tender & Post-Tender"]}
        ctaLabel="Hire Quantity Surveyors"
        ctaHref="#contact-form"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <div className="space-y-5 text-slate-600 text-base leading-relaxed mb-10">
                <p>
                  Quantity Surveyors (QS Engineers) are among the most in-demand outsourced Civil Engineering
                  specialties from the Philippines. They operate seamlessly across Feasibility, Design, Tender,
                  Post-Tender, and active Construction phases.
                </p>
                <p>
                  Experienced Filipino Quantity Surveyors often bring years of remote experience supporting firms in
                  Australia, the United States, New Zealand, Singapore, and the Middle East—combining international
                  standards with practical hands-on estimating precision.
                </p>
              </div>

              {/* Software Proficiency Grid */}
              <h2 className="font-display text-4xl uppercase font-semibold text-[#0a2642] leading-none mb-5">
                Core Estimating Software Expertise
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-12">
                {software.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 p-4 rounded-md bg-[#f4f8fb] border border-slate-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#00c2ff] shrink-0" />
                    <span className="text-sm font-semibold text-[#0a2642]">{item}</span>
                  </div>
                ))}
              </div>

              {/* Real Client Case Study Card */}
              <div className="p-7 rounded-md bg-[#061526] text-white border-l-4 border-l-[#ff0099] mb-8">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#00c2ff] mb-3">
                  <Award className="w-4 h-4" />
                  <span>Client Success Story • Sydney, Australia</span>
                </div>
                <h3 className="font-display text-3xl uppercase font-semibold text-white mb-3">
                  Doubled Tender Submissions &amp; Won 12 Projects
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  After losing 3 of their 4 local QS Engineers in 2022, one of our Sydney clients transitioned their
                  estimating department to Cebu under their remaining senior QS supervisor. Starting with 4 Quantity
                  Surveyors handling RFQs, BOQs, Tenders, and a live material pricing database, the company expanded the
                  team, doubled their tender volume, and won 12 projects—outpacing their previous 5–8 project capacity.
                </p>
              </div>

              <FaqAccordion title="Quantity Surveyor Outsourcing FAQs" items={faqs} />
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
