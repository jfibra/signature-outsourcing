import type { Metadata } from "next"
import { CheckCircle2, Layers, Compass, FileCode2, Building2 } from "lucide-react"
import ContactForm from "@/components/contact-form"
import InnerPageHero from "@/components/inner-page-hero"
import SavingsCalculator from "@/components/savings-calculator"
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

const cadCapabilities = [
  {
    icon: Compass,
    title: "AutoCAD 2D & Civil 3D",
    desc: "As-built drawings, cut-and-fill updates, site grading, roadworks, subdivisions, and redline markups.",
  },
  {
    icon: Layers,
    title: "Revit & BIM Modeling",
    desc: "3D architectural, structural, and MEP BIM coordination models built to your exact LOD standards.",
  },
  {
    icon: Building2,
    title: "Shop & Fabrication Drawings",
    desc: "Steel detailing, concrete reinforcement drawings, joinery, and permit-ready construction sets.",
  },
  {
    icon: FileCode2,
    title: "Revisions & Compliance",
    desc: "Fast turnaround on design revisions, drawing register management, and local council/code compliance.",
  },
]

const cadDeliverables = [
  "AutoCAD 2D & 3D Technical Drafting",
  "Civil 3D Grading, Surfaces & Cut/Fill Plans",
  "Revit Architectural & Structural BIM Models",
  "As-Built Drawings & Redline Revisions",
  "Steel, Concrete & Architectural Shop Drawings",
  "MEP Coordination & Permit Documentation",
]

const cadFaqs: FaqItem[] = [
  {
    question: "What CAD software are your Filipino drafters proficient in?",
    answer:
      "Our vetted CAD designers and drafters have hands-on experience in AutoCAD 2D/3D, Autodesk Civil 3D, Revit (BIM), Tekla Structures, SketchUp, Bluebeam Revu, and ArchiCAD—and adapt rapidly to your internal CAD layer standards and title blocks.",
  },
  {
    question: "How quickly can we onboard a dedicated offshore CAD Designer?",
    answer:
      "Once you share your drafting requirements and sample drawings, we shortlist portfolio-vetted candidates within 1–2 weeks so you can interview, test, and onboard your dedicated full-time drafter quickly.",
  },
  {
    question: "Will our CAD Designer work in our timezone and attend daily standups?",
    answer:
      "Yes. Your CAD Designer works full-time during your exact local business hours (Australia, US, UK, NZ, or Asia-Pacific) and collaborates directly via Teams, Slack, Zoom, BIM 360, or Autodesk Construction Cloud.",
  },
]

export async function generateMetadata(): Promise<Metadata> {
  const seo = await resolveSeo("/services/staffing-categories/cad-drafting", {
    context: { role: "CAD Drafters & Designers" },
    fallback: {
      title: "Offshore CAD Design & AutoCAD Drafters Philippines | Signature Outsourcing",
      description:
        "Hire dedicated full-time CAD Designers, AutoCAD 2D/3D Drafters, Civil 3D, and Revit/BIM Specialists in the Philippines. Save up to 75% with Signature Outsourcing.",
    },
  })
  return toNextMetadata(seo)
}

export default async function CADDraftersPage() {
  const seo = await resolveSeo("/services/staffing-categories/cad-drafting", {
    context: { role: "CAD Drafters & Designers" },
  })
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Positions" },
    { label: "CAD Design & Drafters" },
  ]
  const jsonLd = [
    ...getStructuredDataBlocks(seo),
    buildBreadcrumbJsonLd(breadcrumbs),
    buildServiceJsonLd({
      name: "Offshore CAD Design & Drafting Services",
      description:
        "Dedicated full-time AutoCAD 2D/3D drafters, Civil 3D designers, Revit & BIM modelers, and shop drawing specialists in the Philippines.",
      path: "/services/staffing-categories/cad-drafting",
      serviceType: "CAD Design & Drafting Outsourcing",
    }),
    buildFaqJsonLd(cadFaqs),
  ]

  return (
    <main className="overflow-hidden bg-white">
      <SeoJsonLd data={jsonLd} />

      <InnerPageHero
        eyebrowIndex="01"
        eyebrowLabel="Primary Service • CAD Design & Drafting"
        title="OFFSHORE CAD DESIGN"
        titleAccent="& AUTOCAD DRAFTERS."
        subtitle="Our #1 most requested service. Hire dedicated full-time AutoCAD 2D/3D, Civil 3D, and Revit/BIM specialists in the Philippines—and save up to 75% on drafting costs."
        breadcrumbs={breadcrumbs}
        image="/CAD Drafters & Designers.jpg"
        imageAlt="Dedicated Filipino CAD designer working on AutoCAD and Revit drawings"
        badgeText="#1 Most Requested Service • AutoCAD & BIM"
        highlights={["AutoCAD 2D / 3D", "Civil 3D", "Revit & BIM", "As-Built & Shop Drawings"]}
        ctaLabel="Hire CAD Designers Now"
        ctaHref="#contact-form"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4 mb-3">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff0099]">Flagship Specialty</span>
                <span className="h-[1px] w-10 bg-slate-300" />
              </div>
              <h2 className="font-display text-4xl sm:text-5xl uppercase font-semibold text-[#0a2642] leading-[0.9] mb-5">
                PRECISION DRAFTING CAPACITY WITHOUT LOCAL OVERHEAD.
              </h2>

              <div className="space-y-5 text-slate-600 text-base leading-relaxed mb-10">
                <p>
                  Looking for dedicated specialists who know their way around{" "}
                  <strong className="text-[#0a2642]">AutoCAD 2D, Civil 3D, and Revit</strong>? We provide vetted
                  full-time CAD Designers and Drafters covering Design &amp; Drafting, Interdisciplinary Collaboration,
                  Revisions &amp; Redline Corrections, Code Compliance, and Construction Documentation.
                </p>
                <p>
                  AutoCAD is the worldwide standard, and the Philippines has one of the deepest pools of skilled
                  Autodesk and BIM professionals globally. Whether you need ongoing permit sets, shop drawings, or
                  &ldquo;as-built&rdquo; and &ldquo;cut and fill&rdquo; updates, your dedicated offshore CAD team
                  delivers faster turnaround at up to 75% lower cost.
                </p>
              </div>

              {/* 4 Capability Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-12">
                {cadCapabilities.map((cap) => {
                  const Icon = cap.icon
                  return (
                    <div
                      key={cap.title}
                      className="p-6 rounded-md bg-[#f4f8fb] border border-slate-200 hover:border-[#00c2ff] transition-colors"
                    >
                      <div className="w-10 h-10 rounded-sm bg-[#061526] text-[#00c2ff] flex items-center justify-center mb-4">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-2xl uppercase font-semibold text-[#0a2642] leading-none mb-2">
                        {cap.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{cap.desc}</p>
                    </div>
                  )
                })}
              </div>

              {/* Deliverables Checklist */}
              <div className="p-7 rounded-md bg-[#061526] text-white border-t-4 border-t-[#00c2ff] mb-8">
                <h3 className="font-display text-3xl uppercase font-semibold text-white mb-5">
                  What Your Dedicated CAD Team Can Handle
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {cadDeliverables.map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-[#00c2ff] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <FaqAccordion title="CAD Design Outsourcing FAQs" items={cadFaqs} />
            </div>

            <div id="contact-form" className="lg:col-span-5 lg:sticky lg:top-28" tabIndex={-1}>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive ROI Calculator anchored right on the flagship CAD page */}
      <SavingsCalculator />
    </main>
  )
}
