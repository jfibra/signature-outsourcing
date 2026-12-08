"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useInView } from "framer-motion"
import {
  ArrowUpRight,
  HardHat,
  Calculator,
  Compass,
  FileSpreadsheet,
  Building2,
  BookOpenCheck,
} from "lucide-react"
import { RulerDivider, SectionEyebrow, SplitActionButton } from "./architectural-ui"
import ScrollToTopLink from "./scroll-to-top-link"

const positions = [
  {
    number: "01",
    title: "CAD Design & Drafters",
    subtitle: "Primary Service • AutoCAD, Revit & BIM",
    image: "/CAD Drafters & Designers.jpg",
    icon: Compass,
    featured: true,
    description:
      "Our flagship service: precision architectural, civil, structural, and MEP drafting using AutoCAD, Civil 3D, and Revit aligned to your local drawing standards.",
    skills: ["AutoCAD 2D/3D", "Revit / BIM", "Civil 3D & Shop Drawings"],
    url: "/services/staffing-categories/cad-drafting/",
  },
  {
    number: "02",
    title: "Project Engineers",
    subtitle: "Civil Engineering Project Management",
    image: "/civil-engineer-workspace.png",
    icon: HardHat,
    featured: false,
    description:
      "Free up your local Site Engineers and Project Managers from daily office coordination, scheduling, RFIs, and progress tracking.",
    skills: ["Project Scheduling", "RFI & Submittals", "Site Coordination"],
    url: "/services/staffing-categories/project-coordinator/",
  },
  {
    number: "03",
    title: "Quantity Surveyors",
    subtitle: "QS Engineers & Estimators",
    image: "/photos/quantity-surveyor.jpg",
    icon: Calculator,
    featured: false,
    description:
      "Accurate take-offs, BOQs, cost planning, and tender estimating delivered by experienced Filipino Quantity Surveyors.",
    skills: ["CostX / Bluebeam", "BOQ & Take-offs", "Tender Estimating"],
    url: "/services/staffing-categories/qs-estimator/",
  },
  {
    number: "04",
    title: "Contract Administration",
    subtitle: "Commercial & Claims Specialists",
    image: "/photos/contract-administrator.jpg",
    icon: FileSpreadsheet,
    featured: false,
    description:
      "Manage subcontractor packages, variations, progress claims, and compliance documentation with zero bottlenecks.",
    skills: ["Progress Claims", "Subcontracts", "Variations & Procurement"],
    url: "/services/staffing-categories/contract-administrator/",
  },
  {
    number: "05",
    title: "Structural Design",
    subtitle: "Structural Engineering Specialists",
    image: "/photos/structural-design.jpg",
    icon: Building2,
    featured: false,
    description:
      "Qualified structural engineers supporting steel, concrete, and timber design calculations, modeling, and detailing.",
    skills: ["Structural Analysis", "Steel & Concrete", "Code Compliance"],
    url: "/services/staffing-categories/structural-design/",
  },
  {
    number: "06",
    title: "Construction Bookkeepers",
    subtitle: "Financial Management & Job Costing",
    image: "/Construction Bookkeepers.jpg",
    icon: BookOpenCheck,
    featured: false,
    description:
      "Dedicated construction accounting specialists skilled in job costing, AP/AR, payroll reconciliation, and WIP reporting.",
    skills: ["Xero / QuickBooks", "Job Costing", "AP / AR & Payroll"],
    url: "/services/staffing-categories/construction-bookkeepers/",
  },
]

const marqueeItems = [
  "CAD DESIGN & DRAFTING",
  "AUTOCAD 2D & 3D",
  "REVIT & BIM MODELING",
  "CIVIL 3D DRAFTING",
  "PROJECT ENGINEERS",
  "QUANTITY SURVEYORS",
  "CONTRACT ADMINISTRATION",
  "STRUCTURAL DESIGN",
  "CONSTRUCTION BOOKKEEPERS",
  "CIVIL ENGINEERING",
  "COST ESTIMATING",
  "TENDER PREPARATION",
]

export default function StaffingPositionsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section className="bg-[#061526] text-white relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-blueprint-dark pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-4 md:px-10 pt-20 lg:pt-28 pb-16 relative z-10">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto mb-16"
        >
          <SectionEyebrow index="02" label="Specialized Positions" dark centered />
          <h2 className="font-display font-semibold uppercase tracking-[-0.01em] text-[2.85rem] sm:text-[4rem] lg:text-[4.8rem] leading-[0.88] text-white mb-5">
            ALL-INCLUSIVE CONSTRUCTION &{" "}
            <span className="text-[#00c2ff]">ENGINEERING STAFFING.</span>
          </h2>
          <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto">
            Hover over any specialty card to reveal role capabilities, tools, and direct access to dedicated
            Philippine engineering talent.
          </p>
        </motion.div>

        {/* 6-Card Architectural Hover-Reveal Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {positions.map((pos, idx) => {
            const Icon = pos.icon
            return (
              <motion.div
                key={pos.url}
                initial={{ opacity: 0, y: 32 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className={`group relative h-[430px] rounded-md overflow-hidden border transition-all duration-500 bg-[#0a2642] shadow-2xl ${
                  pos.featured
                    ? "border-[#00c2ff] ring-1 ring-[#00c2ff]/40"
                    : "border-white/15 hover:border-[#00c2ff]"
                }`}
              >
                {/* Full-Bleed Card Image with Smooth Hover Zoom */}
                <Image
                  src={pos.image}
                  alt={pos.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-arch group-hover:scale-110"
                />

                {/* Gradient Scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#061526] via-[#061526]/65 to-[#061526]/20 group-hover:via-[#061526]/80 transition-all duration-500" />

                {/* Top Row: Number Badge + Icon Tile */}
                <div className="absolute top-5 left-5 right-5 flex items-center justify-between z-10">
                  <div className="flex items-center gap-2">
                    <span className="font-display text-3xl font-semibold text-white/80 bg-[#061526]/70 backdrop-blur-sm border border-white/15 px-3 py-0.5 rounded-sm leading-none">
                      {pos.number}
                    </span>
                    {pos.featured && (
                      <span className="px-2.5 py-1 rounded-sm bg-[#ff0099] text-white text-[10px] font-bold uppercase tracking-[0.18em] leading-none shadow-md">
                        Primary Service
                      </span>
                    )}
                  </div>
                  <div className="w-12 h-12 rounded-sm bg-[#00c2ff] text-[#061526] group-hover:bg-[#ff0099] group-hover:text-white flex items-center justify-center shadow-lg transition-all duration-300 group-hover:rotate-3">
                    <Icon className="w-6 h-6" />
                  </div>
                </div>

                {/* Bottom Angled Overlay Panel with Hover-Reveal Content */}
                <div className="absolute bottom-0 left-0 right-0 z-10 p-6 pt-10 bg-gradient-to-t from-[#061526] via-[#061526]/95 to-transparent">
                  <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00c2ff] mb-1">
                    {pos.subtitle}
                  </div>

                  <h3 className="font-display text-4xl font-semibold uppercase tracking-wide text-white leading-none mb-2 group-hover:text-[#00c2ff] transition-colors duration-300">
                    {pos.title}
                  </h3>

                  {/* Smooth Hover-Reveal Description, Skill Pills & CTA */}
                  <div className="hover-reveal-grid">
                    <div className="hover-reveal-inner">
                      <p className="text-sm text-slate-300 leading-relaxed pt-2 pb-4">
                        {pos.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {pos.skills.map((skill) => (
                          <span
                            key={skill}
                            className="text-[11px] font-medium px-2.5 py-1 rounded-sm bg-white/10 border border-[#00c2ff]/30 text-[#e6f9ff]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Always-visible Explore Row (Slides accent on hover) */}
                  <ScrollToTopLink
                    href={pos.url}
                    className="inline-flex items-center justify-between w-full pt-3 mt-2 border-t border-white/15 text-xs font-semibold uppercase tracking-[0.18em] text-white/90 group-hover:text-[#00c2ff] transition-colors"
                  >
                    <span>Explore Position Details</span>
                    <span className="w-8 h-8 rounded-sm bg-white/10 group-hover:bg-[#00c2ff] group-hover:text-[#061526] inline-flex items-center justify-center transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </ScrollToTopLink>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <SplitActionButton
            href="/industries/civil-engineering"
            label="Explore Civil Engineering"
            variant="outline"
          />
          <SplitActionButton
            href="/about-us"
            focusId="contact-form"
            label="Request Custom Role"
            variant="cyan"
          />
        </div>
      </div>

      {/* Infinite Horizontal Industry & Role Marquee (Metobuild Section 05 Motif) */}
      <div className="relative z-10 border-y border-white/15 bg-[#0a2642]/80 py-5 overflow-hidden marquee-group">
        <div className="flex w-max animate-marquee marquee-track gap-4">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <div
              key={`${item}-${index}`}
              className="flex items-center gap-4 px-6 py-2.5 rounded-sm bg-white/[0.04] border border-white/10 hover:border-[#00c2ff] hover:bg-[#00c2ff]/15 transition-colors duration-300 shrink-0"
            >
              <span className="w-2 h-2 rounded-full bg-[#00c2ff]" />
              <span className="font-display text-2xl uppercase tracking-wider text-white leading-none translate-y-[1px]">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>

      <RulerDivider dark />
    </section>
  )
}
