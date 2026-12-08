"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import {
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
  Compass,
  TrendingDown,
  Award,
  Users,
  ArrowUpRight,
} from "lucide-react"
import ScrollToTopLink from "./scroll-to-top-link"
import { RulerDivider } from "./architectural-ui"

const heroSlides = [
  {
    index: "01",
    badge: "Primary Service • CAD Design & Drafting",
    titleLine1: "OFFSHORE CAD",
    titleLine2: "DESIGN & DRAFTING",
    titleAccent: "IN THE PHILIPPINES.",
    description:
      "Scale your architectural, civil, structural, and MEP drafting output with dedicated Filipino CAD Designers, AutoCAD Drafters, and Revit/BIM Specialists—saving up to 75% on staffing costs.",
    image: "/CAD Drafters & Designers.jpg",
    isPhoto: true,
    photoTag: "AutoCAD 2D/3D • Revit • Civil 3D • BIM",
    ctaLabel: "Hire CAD Designers",
    ctaHref: "/services/staffing-categories/cad-drafting/",
    ctaFocusId: undefined,
  },
  {
    index: "02",
    badge: "Offshore Engineering & Construction",
    titleLine1: "BUILD REMOTE &",
    titleLine2: "OFFSHORE TEAMS",
    titleAccent: "SAVE UP TO 75%.",
    description:
      "Signature Outsourcing helps you hire and retain the top 1% of talent in the Philippines across CAD Design, Quantity Surveying, Project Engineering, Structural Design, and Construction Support.",
    image: "/photos/engineering-team.jpg",
    isPhoto: true,
    photoTag: "Cebu I.T. Park • Dedicated Engineering Teams",
    ctaLabel: "Start Building Your Team",
    ctaHref: "/about-us",
    ctaFocusId: "contact-form",
  },
  {
    index: "03",
    badge: "Top 1% Vetted Specialists",
    titleLine1: "DEDICATED FULL-TIME",
    titleLine2: "SPECIALISTS WHO",
    titleAccent: "REPORT DAILY.",
    description:
      "Your offshore CAD designers and engineering staff work your exact local timezone, integrate into your workflows, and are backed by our Cebu I.T. Park HR, IT, and operations management.",
    image: "/photos/structural-design.jpg",
    isPhoto: true,
    photoTag: "Your Hours • Direct Daily Reporting",
    ctaLabel: "Explore How It Works",
    ctaHref: "/how-it-works",
    ctaFocusId: undefined,
  },
]

const coreValues = [
  {
    icon: Compass,
    title: "CAD Design & BIM",
    short: "Our flagship service: dedicated AutoCAD, Revit, Civil 3D, and shop drawing specialists.",
    reveal: "Precision 2D/3D drafting, architectural & structural plans, MEP coordination, and BIM modeling aligned to your standards.",
    href: "/services/staffing-categories/cad-drafting/",
  },
  {
    icon: TrendingDown,
    title: "Save Up To 75%",
    short: "Dramatically reduce hiring and operational overhead compared to local staffing.",
    reveal: "Transparent flat monthly pricing covering payroll, CAD workstation, enterprise IT, and office management.",
    href: "/how-it-works",
  },
  {
    icon: Award,
    title: "Top 1% Talent",
    short: "AI-enhanced recruitment & technical vetting for CAD design and engineering roles.",
    reveal: "Every candidate is portfolio-tested for AutoCAD, Revit, CostX, and international engineering standards.",
    href: "/industries/civil-engineering",
  },
  {
    icon: Users,
    title: "Dedicated Full-Time",
    short: "Your offshore specialists work your hours and report directly to your managers.",
    reveal: "Seamless daily collaboration with full HR, ISO-grade security, and long-term staff retention managed by us.",
    href: "/about-us",
  },
]

export default function HeroSection() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroSlides.length)
    }, 6500)
    return () => clearInterval(timer)
  }, [paused])

  const slide = heroSlides[current]

  const prevSlide = () => setCurrent((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  const nextSlide = () => setCurrent((prev) => (prev + 1) % heroSlides.length)

  return (
    <div className="relative">
      {/* Full-Bleed Architectural Hero Slider (Metobuild Hero Motif in Signature Navy + Cyan) */}
      <section
        className="relative bg-[#061526] text-white overflow-hidden min-h-[78vh] lg:min-h-[84vh] flex flex-col justify-between"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Atmospheric Blueprint Grid + Cyan/Magenta Ambient Glows */}
        <div className="absolute inset-0 bg-blueprint-dark opacity-70 pointer-events-none" />
        <div className="absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full bg-[#00c2ff]/15 blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[460px] h-[460px] rounded-full bg-[#ff0099]/10 blur-[140px] pointer-events-none" />

        {/* Giant Subtle Brand Watermark Monogram Bottom-Right */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute right-8 bottom-14 font-display font-bold text-[220px] leading-none text-white/[0.04] select-none pointer-events-none"
        >
          SO
        </div>

        {/* Main Slide Content */}
        <div className="max-w-[1440px] w-full mx-auto px-5 md:px-10 pt-12 pb-10 lg:py-16 flex-1 flex items-center relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center w-full">
            {/* Left Typography Column */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide.index}
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.5, ease: [0.77, 0, 0.175, 1] }}
                >
                  {/* Slide Counter Eyebrow */}
                  <div className="flex items-center gap-4 mb-5">
                    <span className="font-display text-2xl tracking-wider">
                      <span className="text-white font-semibold">{slide.index}</span>
                      <span className="text-slate-500"> / 0{heroSlides.length}</span>
                    </span>
                    <span className="h-[1px] w-10 bg-[#00c2ff]" />
                    <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#00c2ff]">
                      {slide.badge}
                    </span>
                  </div>

                  {/* Massive Condensed Teko Display Headline */}
                  <h1 className="font-display font-semibold uppercase tracking-[-0.02em] text-[3.4rem] sm:text-[4.8rem] lg:text-[6.2rem] leading-[0.84] text-white mb-6">
                    <span className="block">{slide.titleLine1}</span>
                    <span className="block">{slide.titleLine2}</span>
                    <span className="block text-[#00c2ff]">{slide.titleAccent}</span>
                  </h1>

                  <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl mb-8">
                    {slide.description}
                  </p>

                  {/* Primary Split-Box CTA + Secondary Anchor */}
                  <div className="flex flex-wrap items-center gap-4">
                    <ScrollToTopLink
                      href={slide.ctaHref}
                      focusId={slide.ctaFocusId}
                      className="group inline-flex items-center gap-4 bg-[#00c2ff] hover:bg-white text-[#061526] font-display uppercase tracking-wider text-2xl font-semibold pl-6 pr-2 py-2 rounded-sm shadow-xl transition-all duration-300"
                    >
                      <span>{slide.ctaLabel}</span>
                      <span className="inline-flex items-center justify-center w-10 h-10 bg-[#061526] group-hover:bg-[#ff0099] text-white rounded-sm transition-colors duration-300">
                        <ChevronsRight className="h-5 w-5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </ScrollToTopLink>

                    <a
                      href="#consultation"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm border border-white/25 hover:border-[#00c2ff] text-white hover:text-[#00c2ff] font-display uppercase tracking-wider text-xl transition-colors duration-300"
                    >
                      <span>Schedule Free Call</span>
                      <ArrowUpRight className="h-5 w-5" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Visual Showcase Column */}
            <div className="lg:col-span-5 flex justify-center relative">
              <div className="relative w-full max-w-[480px] aspect-square flex items-center justify-center">
                {/* Architectural Frame Rings */}
                <div className="absolute inset-6 rounded-full border border-[#00c2ff]/25 animate-spin-slow pointer-events-none" />
                <div className="absolute inset-12 rounded-full bg-[#00c2ff]/10 blur-2xl pointer-events-none" />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={slide.image}
                    initial={{ opacity: 0, scale: 0.92, x: 24 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.94, x: -20 }}
                    transition={{ duration: 0.55, ease: [0.77, 0, 0.175, 1] }}
                    className="relative z-10 w-[88%] h-[88%] flex items-center justify-center"
                  >
                    {slide.isPhoto ? (
                      <div className="relative w-full h-full rounded-md overflow-hidden border border-[#00c2ff]/45 shadow-[0_25px_60px_rgba(0,194,255,0.22)] bg-[#0a1f35]">
                        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#00c2ff] via-[#00a8e6] to-[#ff0099] z-20" />
                        <Image
                          src={slide.image}
                          alt={slide.badge}
                          fill
                          priority
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#061526] via-[#061526]/20 to-transparent z-10" />
                        <div className="absolute bottom-4 inset-x-4 z-20 flex flex-col gap-1.5">
                          <span className="self-start px-2.5 py-1 rounded-sm bg-[#ff0099] text-white text-[10px] font-bold uppercase tracking-[0.2em]">
                            #1 Most Requested Service
                          </span>
                          <div className="px-3.5 py-2 rounded-sm bg-[#061526]/85 backdrop-blur-md border border-white/15 text-xs font-semibold tracking-wider text-[#00c2ff]">
                            {slide.photoTag}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <Image
                        src={slide.image}
                        alt={slide.badge}
                        width={460}
                        height={460}
                        priority
                        className="object-contain max-h-full w-auto drop-shadow-[0_25px_45px_rgba(0,194,255,0.22)]"
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Control Rail (Metobuild Hero Footer) */}
        <div className="border-t border-white/15 relative z-10">
          <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-4 flex flex-wrap items-center justify-between gap-4">
            {/* Prev / Next Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="w-10 h-10 rounded-sm bg-white/10 hover:bg-[#00c2ff] text-white hover:text-[#061526] border border-white/15 flex items-center justify-center transition-colors duration-300"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="w-10 h-10 rounded-sm bg-white/10 hover:bg-[#00c2ff] text-white hover:text-[#061526] border border-white/15 flex items-center justify-center transition-colors duration-300"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Frosted Pill Slide Indicator */}
            <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00c2ff] animate-pulse" />
              <span className="text-xs sm:text-sm font-medium tracking-wide text-white">{slide.badge}</span>
            </div>

            {/* 3-Segment Progress Pagination */}
            <div className="flex items-center gap-2">
              {heroSlides.map((s, idx) => (
                <button
                  key={s.index}
                  type="button"
                  onClick={() => setCurrent(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === current ? "w-10 bg-[#00c2ff]" : "w-4 bg-white/25 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Architectural Core Values Strip with Hover-Reveal Content (Directly Below Hero) */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
          {coreValues.map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group relative p-7 lg:p-9 bg-white hover:bg-[#0a1f35] transition-colors duration-500 ease-arch overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-[#00c2ff] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />

                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-sm bg-[#00c2ff] group-hover:bg-[#ff0099] text-[#061526] group-hover:text-white flex items-center justify-center shadow-md transition-colors duration-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="font-display text-3xl text-slate-200 group-hover:text-white/20 transition-colors">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="font-display text-3xl uppercase font-semibold tracking-wide text-[#0a2642] group-hover:text-white transition-colors duration-300 mb-2 leading-none">
                  {item.title}
                </h3>

                <p className="text-slate-600 group-hover:text-slate-300 text-sm leading-relaxed transition-colors duration-300">
                  {item.short}
                </p>

                {/* Hover-Reveal Extended Content */}
                <div className="hover-reveal-grid">
                  <div className="hover-reveal-inner">
                    <p className="pt-3 mt-3 border-t border-white/15 text-xs text-slate-300 leading-relaxed mb-3">
                      {item.reveal}
                    </p>
                    <ScrollToTopLink
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#00c2ff] hover:text-white transition-colors"
                    >
                      <span>Learn More</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </ScrollToTopLink>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* Architectural Ruler Tick-Mark Divider */}
      <RulerDivider />
    </div>
  )
}
