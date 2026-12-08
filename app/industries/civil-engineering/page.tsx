import type { Metadata } from "next"
import Link from "next/link"
import { CheckCircle2, ArrowUpRight } from "lucide-react"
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

const civilTasks = [
  "Converting mechanical and architectural drawings to AutoCAD & Revit",
  "Creating construction blueprints, Civil 3D, and shop drafted drawings",
  "HVAC & MEP drafting and technical coordination",
  "Solving complex technical and detailing problems",
  "Project research, tender documentation, and development",
  "Geospatial, grading, and cut-and-fill modeling solutions",
  "Full remote engineering and project office support",
]

const civilRoles = [
  { title: "CAD Drafters & Designers", href: "/services/staffing-categories/cad-drafting/" },
  { title: "Structural Design Engineer", href: "/services/staffing-categories/structural-design/" },
  { title: "Project Engineer / Coordinator", href: "/services/staffing-categories/project-coordinator/" },
  { title: "Quantity Surveyor / Estimator", href: "/services/staffing-categories/qs-estimator/" },
  { title: "Contract Administrator", href: "/services/staffing-categories/contract-administrator/" },
  { title: "Construction Bookkeeper", href: "/services/staffing-categories/construction-bookkeepers/" },
]

const civilFaqs: FaqItem[] = [
  {
    question: "Why outsource civil engineering and CAD design to the Philippines?",
    answer:
      "The Philippines produces thousands of licensed, English-fluent civil engineers and AutoCAD/Revit specialists annually with strong familiarity with Australian, US, and international engineering standards—delivering up to 75% cost savings.",
  },
  {
    question: "Can we hire both a CAD Designer and a Project Engineer together?",
    answer:
      "Yes. Many of our construction and engineering clients build pods combining a CAD Designer, Quantity Surveyor, and Project Engineer who collaborate daily with their local senior managers.",
  },
]

export async function generateMetadata(): Promise<Metadata> {
  const seo = await resolveSeo("/industries/civil-engineering", {
    fallback: {
      title: "Offshore Civil Engineers — Civil Engineering Outsourcing Philippines | Signature Outsourcing",
      description:
        "Hire dedicated remote or office-based civil engineers, CAD designers, structural engineers, and estimators in the Philippines with Signature Outsourcing.",
    },
  })
  return toNextMetadata(seo)
}

export default async function CivilEngineeringPage() {
  const seo = await resolveSeo("/industries/civil-engineering")
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Industries" },
    { label: "Civil Engineering" },
  ]
  const jsonLd = [
    ...getStructuredDataBlocks(seo),
    buildBreadcrumbJsonLd(breadcrumbs),
    buildServiceJsonLd({
      name: "Offshore Civil Engineering & CAD Outsourcing",
      description:
        "Dedicated remote and Cebu office-based civil engineers, CAD drafters, structural designers, and quantity surveyors.",
      path: "/industries/civil-engineering",
      serviceType: "Civil Engineering Outsourcing",
    }),
    buildFaqJsonLd(civilFaqs),
  ]

  return (
    <main className="overflow-hidden bg-white">
      <SeoJsonLd data={jsonLd} />

      <InnerPageHero
        eyebrowIndex="03"
        eyebrowLabel="Industry Specialty"
        title="OFFSHORE CIVIL"
        titleAccent="ENGINEERS & CAD TEAMS."
        subtitle="Scalable, cost-effective civil engineering outsourcing in the Philippines—whether you need a single dedicated CAD designer or a full offshore engineering department."
        breadcrumbs={breadcrumbs}
        image="/civil-engineer-workspace.png"
        imageAlt="Offshore civil engineer working on architectural and civil blueprints"
        badgeText="Civil Engineering & Construction"
        highlights={["AutoCAD & Civil 3D", "Structural & Estimating", "International Standards", "Save Up To 75%"]}
        ctaLabel="Build Your Engineering Team"
        ctaHref="#contact-form"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <div className="space-y-5 text-slate-600 text-base leading-relaxed mb-10">
                <p>
                  Whether you have just started planning, need detailed CAD designs for an active project, or are ready
                  to scale delivery across multiple sites, every phase of construction benefits from dedicated civil
                  engineering support. Local hiring, however, often carries steep overhead and long lead times.
                </p>
                <p>
                  <strong className="text-[#0a2642]">Civil engineering outsourcing</strong> with Signature Outsourcing
                  gives you a scalable, cost-effective solution—whether you need a remote civil engineer or an
                  office-based engineering pod in Cebu I.T. Park.
                </p>
              </div>

              {/* Tasks Grid */}
              <h2 className="font-display text-4xl uppercase font-semibold text-[#0a2642] leading-none mb-5">
                Core Capabilities Your Offshore Team Delivers
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-12">
                {civilTasks.map((task) => (
                  <div
                    key={task}
                    className="flex items-start gap-3 p-4 rounded-md bg-[#f4f8fb] border border-slate-200"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#00c2ff] shrink-0 mt-0.5" />
                    <span className="text-sm text-[#0a2642] font-medium">{task}</span>
                  </div>
                ))}
              </div>

              {/* Linked Roles Grid */}
              <h2 className="font-display text-4xl uppercase font-semibold text-[#0a2642] leading-none mb-5">
                Specialized Roles We Recruit
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-12">
                {civilRoles.map((role) => (
                  <Link
                    key={role.href}
                    href={role.href}
                    className="group flex items-center justify-between p-4 rounded-md bg-[#061526] hover:bg-[#0a2642] text-white border border-white/10 hover:border-[#00c2ff] transition-all"
                  >
                    <span className="font-display text-2xl uppercase tracking-wide group-hover:text-[#00c2ff] transition-colors">
                      {role.title}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#00c2ff] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                ))}
              </div>

              {/* Benefits */}
              <h2 className="font-display text-4xl uppercase font-semibold text-[#0a2642] leading-none mb-4">
                Benefits of Hiring Civil Engineers in the Philippines
              </h2>
              <div className="space-y-4 text-slate-600 text-base leading-relaxed mb-8">
                <p>
                  Hiring offshore civil engineers in the Philippines offers major advantages in cost control and
                  delivery speed. Filipino engineers are widely recognized for resource optimization and maintaining
                  high drafting and engineering accuracy under tight construction schedules.
                </p>
                <p>
                  Their strong familiarity with international engineering codes and software suites ensures smooth
                  coordination with your local project managers, architects, and site teams—without the overhead of
                  traditional local hiring.
                </p>
              </div>

              <FaqAccordion items={civilFaqs} />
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
