"use client"

import { useState, useRef } from "react"
import Image from "next/image"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { ArrowUpRight, Target, Eye, CheckCircle2 } from "lucide-react"
import {
  SectionEyebrow,
  RotatingBadge,
  AnimatedCounter,
  SplitActionButton,
} from "./architectural-ui"
import ScrollToTopLink from "./scroll-to-top-link"

const advantages = [
  {
    index: "01",
    image: "/civil-enginner-piggy-bank-featured-transparent.png",
    subHeading: "Reduce Costs",
    heading: "Save up to 75%",
    accentWord: "75%",
    description:
      "When you hire offshore staff in the Philippines with Signature Outsourcing Solutions, you can save up to 75% of the costs compared to hiring locally. Outsourcing to the Philippines is an extremely cost-efficient strategy to grow and expand your business.",
    highlights: ["No local recruitment fees", "All-inclusive HR & workspace", "Transparent monthly pricing"],
    link: "/how-it-works/",
  },
  {
    index: "02",
    image: "/engineer-basketball-transparent2.png",
    subHeading: "Scale Quickly",
    heading: "Access to Superior Talent",
    accentWord: "Talent",
    description:
      "With Signature Outsourcing Solutions, you can scale your organisation quickly, easily, and cost-effectively. Our AI-enhanced recruitment process and dedicated support team help you build a custom-fit offshore team, made up of the top 1% of talent in the Philippines.",
    highlights: ["AI-enhanced technical screening", "Licensed & degree-qualified engineers", "Fast 2–4 week onboarding"],
    link: "/how-it-works/",
  },
  {
    index: "03",
    image: "/engineer-island-transparent2.png",
    subHeading: "Increased Efficiency",
    heading: "Dedicated Offshore Staff",
    accentWord: "Staff",
    description:
      "Your offshore staff operate during the working hours you define and are effectively an extension of your local team, just located remotely. You select the candidates you want on your team and they report to you daily, just like hiring locally.",
    highlights: ["Aligned to your local timezone", "Direct daily communication", "Full-time remote or Cebu office"],
    link: "/how-it-works/",
  },
]

export default function RepeaterSection() {
  const [activeTab, setActiveTab] = useState<"mission" | "vision">("mission")
  const aboutRef = useRef(null)
  const aboutInView = useInView(aboutRef, { once: true, amount: 0.15 })

  return (
    <section className="bg-white py-20 lg:py-28 relative overflow-hidden" ref={aboutRef}>
      {/* Subtle architectural diagonal slash on right */}
      <div
        aria-hidden="true"
        className="hidden xl:block absolute top-0 right-0 w-[26%] h-[520px] bg-gradient-to-bl from-[#e6f9ff] via-[#e6f9ff]/40 to-transparent pointer-events-none"
        style={{ clipPath: "polygon(35% 0, 100% 0, 100% 100%, 0% 100%)" }}
      />

      <div className="max-w-[1440px] mx-auto px-4 md:px-10 relative z-10">
        {/* Section 01: Metobuild-Style Editorial Two-Tone Statement */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={aboutInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          transition={{ duration: 0.65, ease: [0.77, 0, 0.175, 1] }}
          className="max-w-5xl mb-14"
        >
          <SectionEyebrow index="01" label="About Signature Outsourcing" />
          <h2 className="font-display font-semibold uppercase tracking-[-0.01em] text-[2.75rem] sm:text-[3.75rem] lg:text-[4.6rem] leading-[0.88] text-[#0a2642]">
            WE BUILD MORE{" "}
            <span className="text-slate-400">
              THAN OFFSHORE TEAMS — WE SHAPE DEDICATED ENGINEERING EXCELLENCE, SCALABLE CAPACITY, AND
            </span>{" "}
            <span className="text-[#00c2ff]">LASTING PARTNERSHIPS FOR CONSTRUCTION LEADERS.</span>
          </h2>
        </motion.div>

        {/* 3-Column Architectural Bento Grid (Metobuild About Section) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-24">
          {/* Left Column: Tall Framed Office Image with Hover Zoom */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={aboutInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-4 group relative rounded-md overflow-hidden border border-slate-200 bg-[#0a2642] min-h-[360px] shadow-xl"
          >
            <Image
              src="/philippine-office-team.png"
              alt="Signature Outsourcing Cebu office team"
              fill
              className="object-cover transition-transform duration-700 ease-arch group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061526]/90 via-[#061526]/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#00c2ff] text-[#061526] text-xs font-bold uppercase tracking-widest mb-2">
                Cebu I.T. Park HQ
              </div>
              <p className="font-display text-2xl uppercase tracking-wide text-white leading-tight">
                A Trusted Division of Evotech, Inc. Since 2015
              </p>
            </div>
          </motion.div>

          {/* Center Column: Copy + Interactive Dark Navy Mission/Vision Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={aboutInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <p className="text-slate-600 text-base leading-relaxed">
                As a specialized division serving construction companies, civil engineers, and developers since 2015,
                Signature Outsourcing combines personalized boutique recruitment with the infrastructure and security
                of an established enterprise.
              </p>
              <div className="pt-1">
                <SplitActionButton href="/about-us" label="Know More About Us" variant="navy" />
              </div>
            </div>

            {/* Interactive Mission / Vision Card (Hover or Click to Switch) */}
            <div className="relative bg-[#061526] text-white rounded-md p-7 shadow-2xl border border-[#0d3d62] overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00c2ff] via-[#00a8e6] to-[#ff0099]" />

              <div className="flex items-center gap-3 mb-5">
                <button
                  type="button"
                  onMouseEnter={() => setActiveTab("mission")}
                  onClick={() => setActiveTab("mission")}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-sm font-display text-xl uppercase tracking-wider transition-all duration-300 ${
                    activeTab === "mission"
                      ? "bg-[#00c2ff] text-[#061526] font-semibold"
                      : "bg-white/5 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  <Target className="w-4 h-4" />
                  <span>Our Mission</span>
                </button>
                <button
                  type="button"
                  onMouseEnter={() => setActiveTab("vision")}
                  onClick={() => setActiveTab("vision")}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-sm font-display text-xl uppercase tracking-wider transition-all duration-300 ${
                    activeTab === "vision"
                      ? "bg-[#ff0099] text-white font-semibold"
                      : "bg-white/5 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  <Eye className="w-4 h-4" />
                  <span>Our Vision</span>
                </button>
              </div>

              <AnimatePresence mode="wait">
                {activeTab === "mission" ? (
                  <motion.div
                    key="mission"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="font-display text-2xl uppercase tracking-wide text-[#00c2ff] mb-2">
                      Empowering Global Construction Teams
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      To connect international engineering and construction firms with the top 1% of Philippine
                      professionals—delivering efficiency, reliability, and up to 75% cost savings while managing every
                      operational detail.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="vision"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="font-display text-2xl uppercase tracking-wide text-[#ff0099] mb-2">
                      Your Long-Term Offshore Foundation
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      To be the most trusted offshore staffing partner for civil engineering, estimating, CAD drafting,
                      and construction management teams across Australia, North America, the UK, and beyond.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Right Column: Rotating Circular Badge + Stacked Giant Counters */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={aboutInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3 flex flex-col justify-between bg-[#f4f8fb] border border-slate-200 rounded-md p-7"
          >
            <div className="flex justify-center lg:justify-end mb-6">
              <RotatingBadge href="/about-us" />
            </div>

            <div className="space-y-6 divide-y divide-slate-200">
              <div className="pt-2">
                <div className="font-display text-6xl lg:text-7xl font-semibold text-[#0a2642] leading-none">
                  <AnimatedCounter value={75} suffix="%" />
                </div>
                <div className="text-xs uppercase tracking-[0.18em] font-semibold text-slate-500 mt-1">
                  Up To Cost Savings
                </div>
              </div>

              <div className="pt-5">
                <div className="font-display text-6xl lg:text-7xl font-semibold text-[#0a2642] leading-none">
                  <AnimatedCounter value={1} prefix="TOP " suffix="%" />
                </div>
                <div className="text-xs uppercase tracking-[0.18em] font-semibold text-slate-500 mt-1">
                  Philippine Talent Screened
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Lower 3-Column Hover-Reveal Core Advantages (Using Our Signature Illustrations) */}
        <div className="border-t border-slate-200 pt-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00c2ff]">
                Why Partner With Us
              </span>
              <h3 className="font-display text-4xl md:text-5xl font-semibold uppercase text-[#0a2642] leading-none mt-1">
                Built For Speed, Quality & Cost Control
              </h3>
            </div>
            <p className="text-sm text-slate-500 max-w-md">
              Hover over any pillar below to explore how Signature Outsourcing transforms your offshore hiring.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {advantages.map((item) => (
              <div
                key={item.index}
                className="group relative rounded-md border border-slate-200 bg-white hover:bg-[#061526] hover:border-[#00c2ff]/50 transition-all duration-500 ease-arch shadow-sm hover:shadow-2xl overflow-hidden flex flex-col"
              >
                {/* Top Cyan/Magenta Progress Bar */}
                <div className="h-1 w-full bg-slate-100 group-hover:bg-gradient-to-r group-hover:from-[#00c2ff] group-hover:to-[#ff0099] transition-all duration-500" />

                {/* Illustration Stage */}
                <div className="relative h-64 bg-[#f4f8fb] group-hover:bg-[#0a2642] transition-colors duration-500 flex items-center justify-center p-6 overflow-hidden">
                  <span className="absolute top-4 left-5 font-display text-5xl font-semibold text-slate-200 group-hover:text-[#00c2ff]/25 transition-colors duration-500 leading-none select-none">
                    {item.index}
                  </span>
                  <span className="absolute top-5 right-5 text-[11px] font-bold uppercase tracking-[0.18em] px-3 py-1 rounded-sm bg-white/90 text-[#0a2642] group-hover:bg-[#00c2ff] group-hover:text-[#061526] transition-colors duration-300">
                    {item.subHeading}
                  </span>
                  <Image
                    src={item.image}
                    alt={item.heading}
                    width={240}
                    height={240}
                    className="object-contain max-h-48 w-auto relative z-10 transition-transform duration-500 ease-arch group-hover:scale-110 group-hover:-translate-y-1"
                  />
                </div>

                {/* Content + Hover-Reveal Highlights */}
                <div className="p-7 flex-1 flex flex-col">
                  <h4 className="font-display text-4xl font-semibold uppercase text-[#0a2642] group-hover:text-white transition-colors duration-300 leading-none mb-3">
                    {item.heading}
                  </h4>
                  <p className="text-sm text-slate-600 group-hover:text-slate-300 leading-relaxed transition-colors duration-300">
                    {item.description}
                  </p>

                  {/* Smooth Hover-Reveal Checklist & CTA */}
                  <div className="hover-reveal-grid">
                    <div className="hover-reveal-inner">
                      <ul className="space-y-2 pt-4 mt-4 border-t border-white/15">
                        {item.highlights.map((hl) => (
                          <li key={hl} className="flex items-center gap-2 text-xs text-[#e6f9ff]">
                            <CheckCircle2 className="w-4 h-4 text-[#00c2ff] shrink-0" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-auto pt-6">
                    <ScrollToTopLink
                      href={item.link}
                      className="inline-flex items-center gap-2 font-display text-xl uppercase tracking-wider font-semibold text-[#00a8e6] group-hover:text-[#00c2ff] transition-colors"
                    >
                      <span>Explore Our Process</span>
                      <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </ScrollToTopLink>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
