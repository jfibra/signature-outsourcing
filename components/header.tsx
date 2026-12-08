"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { ChevronDown, Menu, X, Mail, MapPin, Clock, ArrowUpRight, ChevronsRight } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import ScrollToTopLink from "./scroll-to-top-link"

const positions = [
  {
    title: "CAD Design & Drafters",
    tag: "Primary Service • AutoCAD & BIM",
    url: "/services/staffing-categories/cad-drafting/",
  },
  {
    title: "Project Engineers",
    tag: "Site & Office Coordination",
    url: "/services/staffing-categories/project-coordinator/",
  },
  {
    title: "Quantity Surveyors",
    tag: "Cost & Estimating",
    url: "/services/staffing-categories/qs-estimator/",
  },
  {
    title: "Contract Administration",
    tag: "Tenders & Claims",
    url: "/services/staffing-categories/contract-administrator/",
  },
  {
    title: "Structural Design",
    tag: "Engineering & Analysis",
    url: "/services/staffing-categories/structural-design/",
  },
  {
    title: "Construction Bookkeepers",
    tag: "Job Costing & AP/AR",
    url: "/services/staffing-categories/construction-bookkeepers/",
  },
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [isPositionsOpen, setIsPositionsOpen] = useState(false)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY
      setScrolled(currentY > 40)
      if (currentY > 180 && currentY > lastScrollY.current) {
        setHidden(true)
      } else {
        setHidden(false)
      }
      lastScrollY.current = currentY
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ease-arch ${
        hidden && !isMenuOpen ? "-translate-y-full" : "translate-y-0"
      } ${
        scrolled
          ? "bg-[#061526]/95 backdrop-blur-md shadow-2xl border-b border-white/10"
          : "bg-[#061526] border-b border-white/15"
      } text-white`}
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex items-stretch">
          {/* Brand Column (Spans both utility + nav tiers on desktop) */}
          <div className="flex items-center px-4 md:px-7 py-3 lg:py-0 lg:border-r lg:border-white/15 shrink-0">
            <ScrollToTopLink href="/" className="flex items-center group">
              <Image
                src="/Header-SO-Logo.png"
                alt="Signature Outsourcing"
                width={260}
                height={70}
                className="h-12 md:h-14 w-auto transition-transform duration-300 group-hover:scale-[1.02]"
                priority
              />
            </ScrollToTopLink>
          </div>

          {/* Right 2-Tier Architectural Grid */}
          <div className="flex-1 flex flex-col">
            {/* Tier 1: Utility Contact Bar (Desktop) */}
            <div className="hidden lg:flex items-center justify-between border-b border-white/15 text-xs text-slate-300">
              <div className="flex items-center divide-x divide-white/15">
                <a
                  href="mailto:info@signatureoutsourcing.com"
                  className="flex items-center gap-2 px-5 py-2.5 hover:text-[#00c2ff] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#00c2ff]" />
                  <span>info@signatureoutsourcing.com</span>
                </a>
                <div className="flex items-center gap-2 px-5 py-2.5">
                  <MapPin className="w-3.5 h-3.5 text-[#00c2ff]" />
                  <span>Cebu I.T. Park, Philippines</span>
                </div>
                <div className="flex items-center gap-2 px-5 py-2.5">
                  <Clock className="w-3.5 h-3.5 text-[#00c2ff]" />
                  <span>Dedicated Full-Time • Your Timezone</span>
                </div>
              </div>

              <div className="flex items-center divide-x divide-white/15 border-l border-white/15">
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="px-3.5 py-2.5 text-slate-300 hover:text-[#00c2ff] hover:bg-white/5 transition-colors font-semibold"
                >
                  in
                </a>
                <a
                  href="https://www.facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="px-3.5 py-2.5 text-slate-300 hover:text-[#00c2ff] hover:bg-white/5 transition-colors font-semibold"
                >
                  f
                </a>
              </div>
            </div>

            {/* Tier 2: Main Navigation Row */}
            <div className="flex items-center justify-end lg:justify-between px-4 md:px-6 py-3 lg:py-3">
              <nav className="hidden lg:flex items-center gap-7">
                <ScrollToTopLink
                  href="/services/staffing-categories/cad-drafting/"
                  className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#00c2ff] hover:text-white transition-colors py-1"
                >
                  <span className="w-2 h-2 rounded-full bg-[#ff0099]" />
                  <span>CAD Design</span>
                </ScrollToTopLink>

                <ScrollToTopLink
                  href="/"
                  className="text-sm font-medium uppercase tracking-wider text-white/90 hover:text-[#00c2ff] transition-colors py-1"
                >
                  Home
                </ScrollToTopLink>

                <ScrollToTopLink
                  href="/about-us"
                  className="text-sm font-medium uppercase tracking-wider text-white/90 hover:text-[#00c2ff] transition-colors py-1"
                >
                  Why Signature
                </ScrollToTopLink>

                <ScrollToTopLink
                  href="/how-it-works"
                  className="text-sm font-medium uppercase tracking-wider text-white/90 hover:text-[#00c2ff] transition-colors py-1"
                >
                  How It Works
                </ScrollToTopLink>

                <ScrollToTopLink
                  href="/industries/civil-engineering"
                  className="text-sm font-medium uppercase tracking-wider text-white/90 hover:text-[#00c2ff] transition-colors py-1"
                >
                  Civil Engineering
                </ScrollToTopLink>

                {/* Positions Hover-Reveal Mega Dropdown */}
                <div className="group relative">
                  <button
                    type="button"
                    className="flex items-center gap-1.5 text-sm font-medium uppercase tracking-wider text-white/90 hover:text-[#00c2ff] transition-colors py-1"
                  >
                    <span>Positions</span>
                    <ChevronDown className="h-4 w-4 text-[#00c2ff] transition-transform duration-300 group-hover:rotate-180" />
                  </button>

                  <div className="absolute left-0 top-full pt-3 w-[440px] opacity-0 invisible translate-y-3 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 ease-arch">
                    <div className="bg-[#0a1f35] border border-white/15 border-t-2 border-t-[#00c2ff] rounded-sm shadow-2xl p-4">
                      <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-white/10">
                        <span className="font-display text-lg uppercase tracking-wider text-[#00c2ff]">
                          Specialized Staffing Roles
                        </span>
                        <span className="text-[11px] uppercase tracking-widest text-slate-400">
                          06 Categories
                        </span>
                      </div>
                      <ul className="grid grid-cols-2 gap-2">
                        {positions.map((position) => (
                          <li key={position.url}>
                            <ScrollToTopLink
                              href={position.url}
                              className="group/item flex items-start justify-between p-2.5 rounded-sm bg-white/[0.02] hover:bg-[#00c2ff]/15 border border-transparent hover:border-[#00c2ff]/40 transition-all duration-300"
                            >
                              <div>
                                <div className="text-sm font-semibold text-white group-hover/item:text-[#00c2ff] transition-colors">
                                  {position.title}
                                </div>
                                <div className="text-[11px] text-slate-400 mt-0.5">{position.tag}</div>
                              </div>
                              <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover/item:text-[#00c2ff] group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 transition-all shrink-0 mt-0.5" />
                            </ScrollToTopLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </nav>

              {/* Desktop CTA */}
              <div className="hidden lg:flex items-center gap-4">
                <ScrollToTopLink
                  href="/about-us"
                  focusId="contact-form"
                  className="group inline-flex items-center gap-3 bg-[#00c2ff] text-[#061526] font-display uppercase tracking-wider text-lg font-semibold pl-5 pr-1.5 py-1 rounded-sm hover:bg-white transition-all duration-300 shadow-lg"
                >
                  <span className="translate-y-[1px]">Request a Quote</span>
                  <span className="w-8 h-8 rounded-sm bg-[#061526] text-white group-hover:bg-[#ff0099] inline-flex items-center justify-center transition-colors duration-300">
                    <ChevronsRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </ScrollToTopLink>
              </div>

              {/* Mobile Menu Button */}
              <button
                type="button"
                className="lg:hidden text-white p-2 border border-white/15 rounded-sm hover:border-[#00c2ff] hover:text-[#00c2ff] transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle navigation menu"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-[#0a1f35] border-t border-white/10 overflow-hidden"
          >
            <nav className="flex flex-col px-6 py-5 space-y-1">
              {[
                { title: "Home", url: "/" },
                { title: "Why Signature", url: "/about-us" },
                { title: "How It Works", url: "/how-it-works" },
                { title: "Civil Engineering", url: "/industries/civil-engineering" },
              ].map((item) => (
                <div key={item.url} onClick={() => setIsMenuOpen(false)}>
                  <ScrollToTopLink
                    href={item.url}
                    className="block py-3 border-b border-white/10 font-display text-2xl uppercase tracking-wider text-white hover:text-[#00c2ff]"
                  >
                    {item.title}
                  </ScrollToTopLink>
                </div>
              ))}

              <div className="py-3 border-b border-white/10">
                <button
                  type="button"
                  className="flex items-center justify-between w-full font-display text-2xl uppercase tracking-wider text-white"
                  onClick={() => setIsPositionsOpen(!isPositionsOpen)}
                >
                  <span>Positions</span>
                  <ChevronDown
                    className={`h-5 w-5 text-[#00c2ff] transition-transform duration-300 ${
                      isPositionsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {isPositionsOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 pl-3 space-y-2 border-l-2 border-[#00c2ff]/50">
                        {positions.map((position) => (
                          <div key={position.url} onClick={() => setIsMenuOpen(false)}>
                            <ScrollToTopLink
                              href={position.url}
                              className="block py-1.5 text-sm text-slate-300 hover:text-[#00c2ff]"
                            >
                              {position.title}
                            </ScrollToTopLink>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="pt-4" onClick={() => setIsMenuOpen(false)}>
                <ScrollToTopLink
                  href="/about-us"
                  focusId="contact-form"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#00c2ff] text-[#061526] font-display uppercase tracking-wider text-xl font-semibold py-2.5 rounded-sm"
                >
                  <span>Request a Quote</span>
                  <ChevronsRight className="w-5 h-5" />
                </ScrollToTopLink>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
