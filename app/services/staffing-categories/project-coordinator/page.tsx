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

const tasks = [
  "Project planning, scheduling & milestone coordination",
  "Cost estimation support & RFQ comparisons",
  "Site diaries archiving & timely Notice of Delays (NODs)",
  "Material delivery coordination & supplier follow-ups",
  "RFI, submittal & QA/QC documentation management",
  "Forwarding site hours to payroll & progress reporting",
]

const faqs: FaqItem[] = [
  {
    question: "How does an offshore Project Engineer help retain our local Site Engineers?",
    answer:
      "By offloading time-consuming office administration—such as site diaries, RFQs, NODs, submittals, and payroll hour tracking—your local engineers stay focused on high-value site leadership without burning out.",
  },
  {
    question: "What software tools do your Project Engineers work with?",
    answer:
      "Our Project Engineers work fluently with Procore, MS Project, Primavera P6, Aconex, Bluebeam Revu, AutoCAD, and Excel-based project trackers.",
  },
]

export async function generateMetadata(): Promise<Metadata> {
  const seo = await resolveSeo("/services/staffing-categories/project-coordinator", {
    context: { role: "Project Engineers" },
    fallback: {
      title: "Offshore Project Engineers — Civil Engineering Project Management | Signature Outsourcing",
      description:
        "Hire dedicated Project Engineers and Project Coordinators in the Philippines to manage scheduling, RFIs, submittals, and project administration.",
    },
  })
  return toNextMetadata(seo)
}

export default async function ProjectEngineersPage() {
  const seo = await resolveSeo("/services/staffing-categories/project-coordinator", {
    context: { role: "Project Engineers" },
  })
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Positions" },
    { label: "Project Engineers" },
  ]
  const jsonLd = [
    ...getStructuredDataBlocks(seo),
    buildBreadcrumbJsonLd(breadcrumbs),
    buildServiceJsonLd({
      name: "Offshore Project Engineers & Coordinators",
      description:
        "Dedicated full-time Filipino Project Engineers handling scheduling, RFIs, submittals, material coordination, and project administration.",
      path: "/services/staffing-categories/project-coordinator",
      serviceType: "Project Engineering Outsourcing",
    }),
    buildFaqJsonLd(faqs),
  ]

  return (
    <main className="overflow-hidden bg-white">
      <SeoJsonLd data={jsonLd} />

      <InnerPageHero
        eyebrowIndex="02"
        eyebrowLabel="Civil Engineering Project Management"
        title="OFFSHORE PROJECT"
        titleAccent="ENGINEERS & COORDINATORS."
        subtitle="Free up your local Site Engineers and Project Managers from daily office administration while saving up to 75% with dedicated Filipino civil engineers."
        breadcrumbs={breadcrumbs}
        image="/civil-engineer-workspace.png"
        imageAlt="Dedicated offshore Project Engineer reviewing construction schedules"
        badgeText="Site & Office Coordination"
        highlights={["Project Scheduling", "RFIs & Submittals", "Site Diaries & NODs", "RFQ Coordination"]}
        ctaLabel="Hire Project Engineers"
        ctaHref="#contact-form"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <div className="space-y-5 text-slate-600 text-base leading-relaxed mb-10">
                <p>
                  Many tasks that Project Managers, Project Engineers, and Site Engineers perform in the office can be
                  seamlessly handled by dedicated professionals at Signature Outsourcing Solutions—including Project
                  Planning, Cost Estimation support, Scheduling &amp; Coordination, Resource Allocation, and
                  Documentation &amp; Reporting.
                </p>
                <p>
                  By freeing up your local Site Engineers and Project Managers from mundane office tasks, they gain more
                  capacity to manage multiple sites and maintain higher delivery standards. Critical admin like
                  archiving site diaries, timely NODs, forwarding site hours to payroll, coordinating material
                  deliveries, and sorting RFQs gets done on time—helping you boost efficiency and retain your local
                  engineers.
                </p>
              </div>

              <div className="p-7 rounded-md bg-[#061526] text-white border-t-4 border-t-[#00c2ff] mb-8">
                <h2 className="font-display text-3xl uppercase font-semibold text-white mb-5">
                  Office Tasks Your Offshore Project Engineer Handles
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {tasks.map((task) => (
                    <div key={task} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-[#00c2ff] shrink-0 mt-0.5" />
                      <span>{task}</span>
                    </div>
                  ))}
                </div>
              </div>

              <FaqAccordion title="Project Engineer Outsourcing FAQs" items={faqs} />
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
