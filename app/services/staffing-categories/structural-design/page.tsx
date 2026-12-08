import type { Metadata } from "next"
import { CheckCircle2, Info } from "lucide-react"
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

const tools = [
  "AutoCAD & Civil 3D",
  "Revit (BIM Structural)",
  "SAP2000 & ETABS",
  "STAAD.Pro",
  "Tekla Structures (Steel & Concrete)",
  "Load Calculations & Structural Detailing",
]

const faqs: FaqItem[] = [
  {
    question: "How does local design certification work with offshore Structural Engineers?",
    answer:
      "Our Structural Engineers are licensed in the Philippines and produce full analysis, calculations, and 3D/BIM models that your locally registered engineer reviews and certifies—delivering dramatic cost and time savings even with local sign-off.",
  },
  {
    question: "Which structural analysis and detailing platforms do they use?",
    answer:
      "Most candidates are proficient in AutoCAD, Revit, SAP2000, ETABS, STAAD.Pro, Tekla Structures, and Civil 3D across steel, concrete, and timber structures.",
  },
]

export async function generateMetadata(): Promise<Metadata> {
  const seo = await resolveSeo("/services/staffing-categories/structural-design", {
    context: { role: "Structural Design Engineers" },
    fallback: {
      title: "Offshore Structural Design Engineers Philippines | Signature Outsourcing",
      description:
        "Build your structural engineering capacity with dedicated Filipino Structural Design specialists for load calculations, modeling, and compliant designs.",
    },
  })
  return toNextMetadata(seo)
}

export default async function StructuralDesignPage() {
  const seo = await resolveSeo("/services/staffing-categories/structural-design", {
    context: { role: "Structural Design Engineers" },
  })
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Positions" },
    { label: "Structural Design" },
  ]
  const jsonLd = [
    ...getStructuredDataBlocks(seo),
    buildBreadcrumbJsonLd(breadcrumbs),
    buildServiceJsonLd({
      name: "Offshore Structural Design Engineers",
      description:
        "Dedicated Filipino Structural Engineers supporting steel, concrete, and timber design, ETABS/SAP2000/STAAD.Pro analysis, and Tekla/Revit modeling.",
      path: "/services/staffing-categories/structural-design",
      serviceType: "Structural Engineering Outsourcing",
    }),
    buildFaqJsonLd(faqs),
  ]

  return (
    <main className="overflow-hidden bg-white">
      <SeoJsonLd data={jsonLd} />

      <InnerPageHero
        eyebrowIndex="05"
        eyebrowLabel="Structural Engineering Specialists"
        title="OFFSHORE STRUCTURAL"
        titleAccent="DESIGN ENGINEERS."
        subtitle="Scale your structural analysis, modeling, and detailing capacity with degree-qualified Filipino engineers—at up to 75% lower cost."
        breadcrumbs={breadcrumbs}
        image="/photos/structural-design.jpg"
        imageAlt="Structural Design Engineer examining 3D steel and concrete structural frame model"
        badgeText="Steel, Concrete & Timber Design"
        highlights={["ETABS & SAP2000", "STAAD.Pro", "Tekla Structures", "Revit & AutoCAD"]}
        ctaLabel="Hire Structural Engineers"
        ctaHref="#contact-form"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <div className="space-y-5 text-slate-600 text-base leading-relaxed mb-10">
                <p>
                  Whether you need structural design or detailed finite-element analysis, building offshore capacity in
                  the Philippines delivers substantial cost and turnaround advantages. Our structural engineers support
                  design development, material selection, simulations, and close collaboration with your architects and
                  contractors.
                </p>
                <p>
                  Most engineers are proficient in essential platforms including AutoCAD for drafting, Revit for BIM,
                  SAP2000 and ETABS for structural analysis, STAAD.Pro for design, Tekla Structures for steel and
                  concrete detailing, and Civil 3D for civil infrastructure projects.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
                {tools.map((tool) => (
                  <div
                    key={tool}
                    className="flex items-center gap-3 p-4 rounded-md bg-[#f4f8fb] border border-slate-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#00c2ff] shrink-0" />
                    <span className="text-sm font-semibold text-[#0a2642]">{tool}</span>
                  </div>
                ))}
              </div>

              {/* Transparent Certification Note */}
              <div className="p-6 rounded-md bg-[#061526] text-white border-l-4 border-l-[#00c2ff] mb-8">
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-[#00c2ff] shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-200 leading-relaxed">
                    <strong className="text-white">Local Certification Note:</strong> Because our engineers are licensed
                    in the Philippines, final designs are reviewed and certified by your locally licensed engineer. Even
                    with that review step, clients consistently realize substantial time and cost savings.
                  </p>
                </div>
              </div>

              <FaqAccordion title="Structural Design Outsourcing FAQs" items={faqs} />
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
