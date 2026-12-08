import type { Metadata } from "next"
import { CheckCircle2 } from "lucide-react"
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

const accountingTasks = [
  "Project-level job costing & WIP reporting",
  "Accounts Payable (AP) & subcontractor invoice matching",
  "Accounts Receivable (AR) & progress claim billing",
  "Payroll processing, timesheets & bank reconciliations",
  "Xero, QuickBooks & MYOB administration",
  "Rapid onboarding to Foundation, Spectrum & Cheops ERPs",
]

const faqs: FaqItem[] = [
  {
    question: "Can Filipino bookkeepers adapt to our construction ERP?",
    answer:
      "Yes. Most of our bookkeepers are already proficient in Xero, QuickBooks, and MYOB, and adapt rapidly to construction-specific ERPs such as Foundation, Spectrum, Cheops, and Procore financial modules.",
  },
  {
    question: "How is our financial data protected?",
    answer:
      "Your bookkeeper operates under strict ISO-grade security protocols, controlled workstation permissions, and confidentiality agreements managed from our Cebu I.T. Park operations.",
  },
]

export async function generateMetadata(): Promise<Metadata> {
  const seo = await resolveSeo("/services/staffing-categories/construction-bookkeepers", {
    context: { role: "Construction Bookkeepers" },
    fallback: {
      title: "Offshore Construction Bookkeepers — Financial Management Philippines | Signature Outsourcing",
      description:
        "Hire dedicated Construction Bookkeepers in the Philippines experienced in job costing, AP/AR, invoicing, payroll, Xero, and MYOB.",
    },
  })
  return toNextMetadata(seo)
}

export default async function ConstructionBookkeepersPage() {
  const seo = await resolveSeo("/services/staffing-categories/construction-bookkeepers", {
    context: { role: "Construction Bookkeepers" },
  })
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Positions" },
    { label: "Construction Bookkeepers" },
  ]
  const jsonLd = [
    ...getStructuredDataBlocks(seo),
    buildBreadcrumbJsonLd(breadcrumbs),
    buildServiceJsonLd({
      name: "Offshore Construction Bookkeepers",
      description:
        "Dedicated Filipino Construction Bookkeepers experienced in job costing, AP/AR, payroll, Xero, QuickBooks, MYOB, and construction ERPs.",
      path: "/services/staffing-categories/construction-bookkeepers",
      serviceType: "Construction Bookkeeping Outsourcing",
    }),
    buildFaqJsonLd(faqs),
  ]

  return (
    <main className="overflow-hidden bg-white">
      <SeoJsonLd data={jsonLd} />

      <InnerPageHero
        eyebrowIndex="06"
        eyebrowLabel="Construction Financial Management"
        title="OFFSHORE CONSTRUCTION"
        titleAccent="BOOKKEEPERS."
        subtitle="Keep job costing, subcontractor payables, progress billing, and reconciliations accurate every week—while saving up to 75% compared to local accounting overhead."
        breadcrumbs={breadcrumbs}
        image="/Construction Bookkeepers.jpg"
        imageAlt="Dedicated Filipino Construction Bookkeeper managing job costing and accounts"
        badgeText="Xero, QuickBooks, MYOB & Construction ERPs"
        highlights={["Job Costing & WIP", "AP / AR & Invoicing", "Payroll & Reconciliations", "ISO-Grade Security"]}
        ctaLabel="Hire Construction Bookkeepers"
        ctaHref="#contact-form"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <div className="space-y-5 text-slate-600 text-base leading-relaxed mb-10">
                <p>
                  When building your offshore team in the Philippines, construction bookkeeping is one of the fastest
                  wins for back-office efficiency. International accounting principles are consistent worldwide, and the
                  Philippines offers an exceptional pool of detail-oriented finance and bookkeeping professionals.
                </p>
                <p>
                  Most bookkeepers we recruit are already experienced in{" "}
                  <strong className="text-[#0a2642]">Xero, QuickBooks, and MYOB</strong>. And whether your firm runs
                  Foundation, Spectrum, Cheops, or a customized construction ERP, our dedicated bookkeepers learn your
                  workflows quickly and keep your job ledgers spotless.
                </p>
              </div>

              <div className="p-7 rounded-md bg-[#061526] text-white border-t-4 border-t-[#00c2ff] mb-8">
                <h2 className="font-display text-3xl uppercase font-semibold text-white mb-5">
                  Financial Tasks We Support
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {accountingTasks.map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-[#00c2ff] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <FaqAccordion title="Construction Bookkeeping FAQs" items={faqs} />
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
