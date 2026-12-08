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

const responsibilities = [
  "Monitoring commercial compliance across subcontractor contracts",
  "Managing progress claims, variations & payment certifications",
  "Preparing subcontractor letting packages & scope comparisons",
  "Handling dispute documentation & contract correspondence",
  "Coordinating seamlessly between Project Managers, legal & accounting",
  "Maintaining audit-ready contract registers & documentation",
]

const faqs: FaqItem[] = [
  {
    question: "Do your Filipino Contract Administrators have international project experience?",
    answer:
      "Yes. Many of our Contract Administrators have worked on major international construction projects in Singapore, Malaysia, the Middle East, Australia, New Zealand, and the United States.",
  },
  {
    question: "How do they bridge our Project Managers and accounting team?",
    answer:
      "They manage subcontract packages, progress claims, variations, and compliance documentation daily—ensuring clean handoffs between site teams, legal reviewers, and accounts payable.",
  },
]

export async function generateMetadata(): Promise<Metadata> {
  const seo = await resolveSeo("/services/staffing-categories/contract-administrator", {
    context: { role: "Contract Administrators" },
    fallback: {
      title: "Offshore Contract Administrators — Construction Contract Management | Signature Outsourcing",
      description:
        "Hire experienced construction Contract Administrators in the Philippines to handle subcontractor packages, progress claims, and variations.",
    },
  })
  return toNextMetadata(seo)
}

export default async function ContractAdministratorPage() {
  const seo = await resolveSeo("/services/staffing-categories/contract-administrator", {
    context: { role: "Contract Administrators" },
  })
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Positions" },
    { label: "Contract Administration" },
  ]
  const jsonLd = [
    ...getStructuredDataBlocks(seo),
    buildBreadcrumbJsonLd(breadcrumbs),
    buildServiceJsonLd({
      name: "Offshore Construction Contract Administrators",
      description:
        "Dedicated Filipino Contract Administrators managing subcontractor packages, progress claims, variations, and commercial compliance.",
      path: "/services/staffing-categories/contract-administrator",
      serviceType: "Contract Administration Outsourcing",
    }),
    buildFaqJsonLd(faqs),
  ]

  return (
    <main className="overflow-hidden bg-white">
      <SeoJsonLd data={jsonLd} />

      <InnerPageHero
        eyebrowIndex="04"
        eyebrowLabel="Commercial & Claims Management"
        title="OFFSHORE CONTRACT"
        titleAccent="ADMINISTRATORS."
        subtitle="Bridge your contractors, clients, legal teams, and accounting with experienced Filipino Contract Administrators—saving up to 75% on staffing costs."
        breadcrumbs={breadcrumbs}
        image="/photos/contract-administrator.jpg"
        imageAlt="Construction Contract Administrators reviewing tender contracts and schedules"
        badgeText="Subcontracts, Claims & Variations"
        highlights={["Progress Claims", "Subcontract Letting", "Variations", "Commercial Compliance"]}
        ctaLabel="Hire Contract Administrators"
        ctaHref="#contact-form"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <div className="space-y-5 text-slate-600 text-base leading-relaxed mb-10">
                <p>
                  Need someone reliable to manage the commercial details between contractors, clients, legal teams, and
                  accounting? Hire a dedicated Contract Administrator from the Philippines and let us build that bridge.
                  While experienced Contract Administrators are harder to source, our specialized recruitment network
                  identifies and vets proven professionals who hit the ground running.
                </p>
                <p>
                  Contract Administrators based in the Philippines frequently bring experience across global projects in
                  Australia, New Zealand, the USA, Singapore, Malaysia, and the Middle East—combining strong commercial
                  acumen with meticulous documentation.
                </p>
              </div>

              <div className="p-7 rounded-md bg-[#061526] text-white border-t-4 border-t-[#00c2ff] mb-8">
                <h2 className="font-display text-3xl uppercase font-semibold text-white mb-5">
                  Key Commercial Responsibilities
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {responsibilities.map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-[#00c2ff] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <FaqAccordion title="Contract Administration FAQs" items={faqs} />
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
