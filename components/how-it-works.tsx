"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useInView } from "framer-motion"
import { RulerDivider, SectionEyebrow, SplitActionButton, AnimatedCounter } from "./architectural-ui"

const steps = [
  {
    number: "01",
    icon: "/You provide us with a job description.png",
    title: "You provide us with a job description",
    subtitle: "Just tell us what you need",
    details:
      "Share your technical requirements, software stack (AutoCAD, Revit, CostX, Xero), experience level, and preferred working hours.",
  },
  {
    number: "02",
    icon: "/We recruit talented professionals.png",
    title: "We recruit talented professionals",
    subtitle: "Only the best. Quality assured",
    details:
      "Our AI-enhanced recruitment team sources, screens, and technically vets the top 1% of Filipino candidates—you interview and select your hire.",
  },
  {
    number: "03",
    icon: "/Your dedicated staff report to you daily.png",
    title: "Your dedicated staff report to you daily",
    subtitle: "Full-time remote or office-based",
    details:
      "Your team integrates directly into your workflows, tools, and daily standups during your exact local business hours.",
  },
  {
    number: "04",
    icon: "/We manage the operations.png",
    title: "We manage the operations",
    subtitle: "And ensure quality standards",
    details:
      "We handle Philippine payroll, HR compliance, enterprise IT security, workstation setup, and ongoing staff retention support.",
  },
]

const achievements = [
  {
    label: "Cost Efficiency",
    value: 75,
    suffix: "%",
    prefix: "",
    description:
      "Save up to 75% on total staffing costs compared to hiring locally in Australia, the US, or the UK—with zero compromise on engineering quality.",
    indentClass: "lg:ml-0",
  },
  {
    label: "Elite Selection",
    value: 1,
    suffix: "%",
    prefix: "TOP ",
    description:
      "Every candidate undergoes multi-stage technical, English communication, and portfolio screening to ensure you work with the top 1% of talent.",
    indentClass: "lg:ml-24",
  },
  {
    label: "Dedicated Focus",
    value: 100,
    suffix: "%",
    prefix: "",
    description:
      "Your offshore engineers and specialists work exclusively full-time for your business—aligned to your timezone and reporting directly to you.",
    indentClass: "lg:ml-48",
  },
]

export default function HowItWorksSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.12 })

  return (
    <div ref={ref}>
      {/* Section 03: 4 Simple Steps (Light Architectural Blueprint Canvas) */}
      <section className="py-20 lg:py-28 bg-[#f4f8fb] bg-blueprint-light relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <SectionEyebrow index="03" label="How It Works" />
              <h2 className="font-display font-semibold uppercase tracking-[-0.01em] text-[2.85rem] sm:text-[3.8rem] lg:text-[4.6rem] leading-[0.88] text-[#0a2642]">
                4 SIMPLE STEPS TO YOUR{" "}
                <span className="text-[#00c2ff]">DEDICATED OFFSHORE STAFF.</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <SplitActionButton href="/how-it-works/" label="Learn More About Our Process" variant="navy" />
            </motion.div>
          </div>

          {/* 4-Column Interactive Hover-Reveal Process Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 28 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative bg-white hover:bg-[#061526] border border-slate-200 hover:border-[#00c2ff] rounded-md p-7 transition-all duration-500 ease-arch shadow-sm hover:shadow-2xl flex flex-col justify-between overflow-hidden"
              >
                {/* Top Hover Accent Strip */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-[#00c2ff] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />

                <div>
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-16 h-16 rounded-md bg-[#e6f9ff] group-hover:bg-[#0a2642] border border-[#00c2ff]/20 flex items-center justify-center p-2.5 transition-colors duration-300">
                      <Image
                        src={step.icon}
                        alt={step.title}
                        width={52}
                        height={52}
                        className="object-contain transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <span className="font-display text-6xl font-semibold leading-none text-slate-200 group-hover:text-[#00c2ff] transition-colors duration-300">
                      {step.number}
                    </span>
                  </div>

                  <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#00a8e6] group-hover:text-[#00c2ff] mb-2 transition-colors">
                    {step.subtitle}
                  </div>

                  <h3 className="font-display text-3xl font-semibold uppercase leading-[0.98] text-[#0a2642] group-hover:text-white transition-colors duration-300 mb-3">
                    {step.title}
                  </h3>

                  {/* Smooth Hover-Reveal Operational Details */}
                  <div className="hover-reveal-grid">
                    <div className="hover-reveal-inner">
                      <p className="text-sm text-slate-300 leading-relaxed pt-3 border-t border-white/15">
                        {step.details}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 group-hover:border-white/10 flex items-center justify-between text-xs uppercase tracking-widest text-slate-400 group-hover:text-[#00c2ff] transition-colors">
                  <span>Step {step.number}</span>
                  <span className="font-semibold">Hover for details</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <RulerDivider />

      {/* Section 04: Diagonally Stepped Achievements (Metobuild Achievements Motif) */}
      <section className="bg-[#061526] text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-blueprint-dark opacity-70 pointer-events-none" />
        <div className="absolute -right-24 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#00c2ff]/10 blur-[130px] pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-4 md:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Heading + Diagonally Stepped Stat Rows */}
            <div className="lg:col-span-8">
              <SectionEyebrow index="04" label="Proven Results" dark />
              <h2 className="font-display font-semibold uppercase tracking-[-0.01em] text-[2.85rem] sm:text-[3.8rem] lg:text-[4.6rem] leading-[0.88] text-white mb-12 max-w-3xl">
                BUILDING STRONGER TEAMS THROUGH{" "}
                <span className="text-[#00c2ff]">PROVEN OFFSHORE RESULTS.</span>
              </h2>

              <div className="space-y-8">
                {achievements.map((stat, idx) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, x: -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.55, delay: idx * 0.12 }}
                    className={`group max-w-2xl ${stat.indentClass}`}
                  >
                    <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 mb-2">
                      <span className="group-hover:text-[#00c2ff] transition-colors">{stat.label}</span>
                      <span className="font-display text-lg text-[#00c2ff]">0{idx + 1}</span>
                    </div>
                    <div className="border-t border-dashed border-white/25 group-hover:border-[#00c2ff]/70 pt-5 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 transition-colors duration-300">
                      <div className="font-display text-6xl sm:text-7xl font-semibold leading-none text-white shrink-0 min-w-[170px]">
                        <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                      </div>
                      <p className="text-sm md:text-base text-slate-300 leading-relaxed">{stat.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right Framed Editorial Visual */}
            <div className="lg:col-span-4 hidden lg:block">
              <div className="relative rounded-md overflow-hidden border border-white/15 bg-[#0a2642] p-6 shadow-2xl">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00c2ff] to-[#ff0099]" />
                <Image
                  src="/civil-engineer-workspace.png"
                  alt="Offshore civil engineering team"
                  width={480}
                  height={560}
                  className="rounded-sm object-cover w-full h-[440px]"
                />
                <div className="mt-5 flex items-center justify-between">
                  <div>
                    <div className="font-display text-2xl uppercase text-white leading-none">
                      ISO-Grade Operations
                    </div>
                    <div className="text-xs text-slate-400 mt-1">Cebu I.T. Park, Philippines</div>
                  </div>
                  <span className="px-3 py-1 rounded-sm bg-[#00c2ff]/15 border border-[#00c2ff]/40 text-[#00c2ff] text-xs font-bold uppercase tracking-wider">
                    Verified
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
