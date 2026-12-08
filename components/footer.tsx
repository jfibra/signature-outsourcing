import Image from "next/image"
import { Mail, MapPin, ArrowUpRight } from "lucide-react"
import ScrollToTopLink from "./scroll-to-top-link"

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

export default function Footer() {
  const staffingRoles = [
    { title: "CAD Design & Drafters (Primary)", url: "/services/staffing-categories/cad-drafting/" },
    { title: "Project Engineers", url: "/services/staffing-categories/project-coordinator/" },
    { title: "Quantity Surveyors", url: "/services/staffing-categories/qs-estimator/" },
    { title: "Contract Administration", url: "/services/staffing-categories/contract-administrator/" },
    { title: "Structural Design", url: "/services/staffing-categories/structural-design/" },
    { title: "Construction Bookkeepers", url: "/services/staffing-categories/construction-bookkeepers/" },
  ]

  const quickLinks = [
    { title: "Home", url: "/" },
    { title: "About Us", url: "/about-us/" },
    { title: "How It Works", url: "/how-it-works/" },
    { title: "Civil Engineering", url: "/industries/civil-engineering/" },
  ]

  return (
    <footer className="bg-[#061525] text-white relative overflow-hidden pt-20">
      {/* Subtle architectural blueprint overlay */}
      <div className="absolute inset-0 bg-architectural-grid opacity-30 pointer-events-none" />
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#00c2ff]/50 to-transparent" />

      <div className="max-w-[1440px] mx-auto px-5 md:px-10 relative z-10">
        {/* 4-Column Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <ScrollToTopLink href="/" className="inline-block mb-6">
              <Image
                src="/Footer-SO-Logo.png"
                alt="Signature Outsourcing"
                width={180}
                height={180}
                className="w-auto h-32"
              />
            </ScrollToTopLink>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm mb-6">
              A Division of Evotech, Inc. Building dedicated remote &amp; offshore engineering, construction, and
              operations teams in the Philippines since 2015.
            </p>
            <div className="flex items-center gap-3">
              <ScrollToTopLink
                href="https://www.facebook.com"
                target="_blank"
                className="w-10 h-10 rounded-sm border border-white/15 bg-white/5 hover:bg-[#00c2ff] hover:border-[#00c2ff] text-white hover:text-[#061525] inline-flex items-center justify-center transition-all duration-300"
                ariaLabel="Facebook"
              >
                <FacebookIcon className="h-4 w-4" />
              </ScrollToTopLink>
              <ScrollToTopLink
                href="https://www.linkedin.com"
                target="_blank"
                className="w-10 h-10 rounded-sm border border-white/15 bg-white/5 hover:bg-[#00c2ff] hover:border-[#00c2ff] text-white hover:text-[#061525] inline-flex items-center justify-center transition-all duration-300"
                ariaLabel="LinkedIn"
              >
                <LinkedinIcon className="h-4 w-4" />
              </ScrollToTopLink>
            </div>
          </div>

          {/* Useful Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-2xl uppercase tracking-wider text-white mb-5">Useful Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.url}>
                  <ScrollToTopLink
                    href={link.url}
                    className="group inline-flex items-center gap-2.5 text-sm text-slate-300 hover:text-[#00c2ff] transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00c2ff] group-hover:scale-150 transition-transform" />
                    <span>{link.title}</span>
                  </ScrollToTopLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Staffing Roles */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-2xl uppercase tracking-wider text-white mb-5">Staffing Roles</h3>
            <ul className="space-y-3">
              {staffingRoles.map((link) => (
                <li key={link.url}>
                  <ScrollToTopLink
                    href={link.url}
                    className="group inline-flex items-center gap-2.5 text-sm text-slate-300 hover:text-[#00c2ff] transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00c2ff] group-hover:scale-150 transition-transform" />
                    <span>{link.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#00c2ff]" />
                  </ScrollToTopLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in Touch */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-2xl uppercase tracking-wider text-white mb-5">Get in Touch</h3>
            <div className="space-y-4 text-sm text-slate-300">
              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-[#00c2ff] shrink-0 mt-1" />
                <div>
                  <div className="text-xs uppercase tracking-wider text-slate-500 mb-0.5">Email Us</div>
                  <a
                    href="mailto:info@signatureoutsourcing.com"
                    className="text-[#00c2ff] hover:text-white transition-colors break-all"
                  >
                    info@signatureoutsourcing.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#00c2ff] shrink-0 mt-1" />
                <div>
                  <div className="text-xs uppercase tracking-wider text-slate-500 mb-0.5">Head Office</div>
                  <address className="not-italic leading-relaxed text-slate-300">
                    9th Floor Park Centrale Tower,
                    <br />
                    Jose Ma. Del Mar Street, B2 L3
                    <br />
                    Cebu I.T. Park, Apas 6000,
                    <br />
                    Cebu City, Philippines
                  </address>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="pt-8 text-center">
          <p className="font-display text-xl uppercase tracking-[0.22em] text-slate-400">
            © {new Date().getFullYear()} Signature Outsourcing. All Rights Reserved.
          </p>
        </div>
      </div>

      {/* Monumental Edge-to-Edge Watermark Wordmark (Metobuild Footer Signature) */}
      <div className="relative z-10 overflow-hidden select-none pointer-events-none pt-2">
        <div className="font-display font-bold uppercase text-center text-[20vw] xl:text-[260px] leading-[0.76] tracking-[-0.02em] text-transparent bg-clip-text bg-gradient-to-b from-white/15 via-white/[0.06] to-transparent -mb-4 sm:-mb-8">
          SIGNATURE
        </div>
      </div>
    </footer>
  )
}
