"use client"

import { useEffect, useRef, useState } from "react"
import { useInView } from "framer-motion"
import { ArrowUpRight, ChevronsRight } from "lucide-react"
import ScrollToTopLink from "./scroll-to-top-link"

export function RulerDivider({ dark = false }: { dark?: boolean }) {
  return <div aria-hidden="true" className={dark ? "ruler-divider-dark" : "ruler-divider"} />
}

export function SectionEyebrow({
  index,
  label,
  dark = false,
  centered = false,
}: {
  index: string
  label: string
  dark?: boolean
  centered?: boolean
}) {
  return (
    <div className={`flex items-center gap-5 mb-4 ${centered ? "justify-center" : ""}`}>
      <span className={`font-display text-2xl font-semibold ${dark ? "text-white" : "text-[#0a2642]"}`}>{index}</span>
      <span className={`h-[1px] w-10 ${dark ? "bg-white/30" : "bg-slate-300"}`} />
      <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#00c2ff]">{label}</span>
    </div>
  )
}

export function SplitActionButton({
  href,
  label,
  focusId,
  variant = "cyan",
}: {
  href: string
  label: string
  focusId?: string
  variant?: "cyan" | "navy" | "outline"
}) {
  if (variant === "navy") {
    return (
      <ScrollToTopLink
        href={href}
        focusId={focusId}
        className="group inline-flex items-center gap-4 bg-[#0a1f35] hover:bg-[#0d3d62] text-white font-display uppercase tracking-wider text-xl font-semibold pl-6 pr-2 py-2 rounded-sm shadow-lg transition-all duration-300"
      >
        <span>{label}</span>
        <span className="inline-flex items-center justify-center w-10 h-10 bg-[#00c2ff] group-hover:bg-[#ff0099] text-[#061526] group-hover:text-white rounded-sm transition-colors duration-300">
          <ChevronsRight className="h-5 w-5 group-hover:translate-x-0.5 transition-transform" />
        </span>
      </ScrollToTopLink>
    )
  }

  if (variant === "outline") {
    return (
      <ScrollToTopLink
        href={href}
        focusId={focusId}
        className="group inline-flex items-center gap-4 border border-white/30 hover:border-[#00c2ff] bg-white/5 hover:bg-[#00c2ff] text-white hover:text-[#061526] font-display uppercase tracking-wider text-xl font-semibold pl-6 pr-2 py-2 rounded-sm shadow-lg transition-all duration-300"
      >
        <span>{label}</span>
        <span className="inline-flex items-center justify-center w-10 h-10 bg-[#00c2ff] group-hover:bg-[#061526] text-[#061526] group-hover:text-white rounded-sm transition-colors duration-300">
          <ChevronsRight className="h-5 w-5 group-hover:translate-x-0.5 transition-transform" />
        </span>
      </ScrollToTopLink>
    )
  }

  return (
    <ScrollToTopLink
      href={href}
      focusId={focusId}
      className="group inline-flex items-center gap-4 bg-[#00c2ff] hover:bg-white text-[#061526] font-display uppercase tracking-wider text-xl font-semibold pl-6 pr-2 py-2 rounded-sm shadow-lg transition-all duration-300"
    >
      <span>{label}</span>
      <span className="inline-flex items-center justify-center w-10 h-10 bg-[#061526] group-hover:bg-[#ff0099] text-white rounded-sm transition-colors duration-300">
        <ChevronsRight className="h-5 w-5 group-hover:translate-x-0.5 transition-transform" />
      </span>
    </ScrollToTopLink>
  )
}

export function RotatingBadge({
  href = "/about-us",
  focusId = "contact-form",
  text = "BUILD YOUR TEAM • PHILIPPINES • ",
}: {
  href?: string
  focusId?: string
  text?: string
}) {
  return (
    <ScrollToTopLink
      href={href}
      focusId={focusId}
      className="group relative w-24 h-24 rounded-full bg-[#00c2ff] flex items-center justify-center shadow-lg hover:bg-[#ff0099] transition-colors duration-300 shrink-0"
      ariaLabel="Know more about us"
    >
      <svg viewBox="0 0 100 100" className="w-20 h-20 animate-spin-slow">
        <defs>
          <path id="archCirclePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
        </defs>
        <text className="fill-[#061526] group-hover:fill-white text-[9.5px] font-bold uppercase tracking-[0.22em]">
          <textPath href="#archCirclePath">{text}</textPath>
        </text>
      </svg>
      <span className="absolute inset-0 m-auto w-9 h-9 rounded-full bg-white text-[#0a2642] flex items-center justify-center shadow">
        <ArrowUpRight className="h-5 w-5 group-hover:rotate-45 transition-transform duration-300" />
      </span>
    </ScrollToTopLink>
  )
}

export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  duration = 1400,
}: {
  value: number
  prefix?: string
  suffix?: string
  duration?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!isInView) return
    const start = performance.now()
    let rafId = 0

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(eased * value))
      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [isInView, value, duration])

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix && <span className="text-[#00c2ff] text-[0.7em] align-top ml-0.5">{suffix}</span>}
    </span>
  )
}
