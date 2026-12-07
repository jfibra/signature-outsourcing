"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useInView } from "framer-motion"
import { CheckCircle2, ShieldCheck, Clock, Sparkles } from "lucide-react"
import ContactForm from "./contact-form"

const trustPoints = [
  { icon: ShieldCheck, text: "ISO-standard data security & enterprise IT infrastructure" },
  { icon: Clock, text: "Dedicated full-time staff aligned to your local business hours" },
  { icon: Sparkles, text: "Zero recruitment risk—you interview and hand-pick your team" },
]

export default function BuildSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.15 })

  return (
    <section
      id="consultation"
      ref={ref}
      className="relative bg-gradient-to-br from-[#00c2ff] via-[#00a8e6] to-[#0077b6] text-[#061526] pt-20 lg:pt-24 overflow-hidden"
    >
      {/* Subtle architectural grid overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(6,21,38,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(6,21,38,0.18) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      <div className="max-w-[1440px] mx-auto px-4 md:px-10 relative z-10 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Massive Display CTA + Visual */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-sm bg-[#061526] text-white text-xs font-semibold uppercase tracking-[0.2em]">
              <span className="w-2 h-2 rounded-full bg-[#ff0099]" />
              <span>05 • Start Building Your Team</span>
            </div>

            <h2 className="font-display font-semibold uppercase tracking-[-0.015em] text-[3rem] sm:text-[4.2rem] lg:text-[5.2rem] leading-[0.86] text-[#061526]">
              BUILD YOUR MANAGED,{" "}
              <span className="text-white">FULL-TIME SIGNATURE OUTSOURCING</span> TEAM IN THE PHILIPPINES.
            </h2>

            <p className="text-[#061526]/85 text-base md:text-lg max-w-xl leading-relaxed font-medium">
              Tell us about the engineering, drafting, estimating, or construction support roles you need. Our
              specialists will respond with a tailored staffing plan and transparent cost breakdown.
            </p>

            <div className="space-y-3 pt-2">
              {trustPoints.map((pt) => {
                const Icon = pt.icon
                return (
                  <div key={pt.text} className="flex items-center gap-3 text-sm md:text-base font-medium text-[#061526]">
                    <span className="w-8 h-8 rounded-sm bg-[#061526] text-[#00c2ff] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span>{pt.text}</span>
                  </div>
                )
              })}
            </div>

            <div className="pt-4 hidden sm:flex items-center gap-6">
              <div className="relative w-32 h-32 rounded-md bg-white/25 backdrop-blur-sm border border-white/40 p-3 flex items-center justify-center shadow-lg">
                <Image
                  src="/team-collaboration.png"
                  alt="Signature Outsourcing team collaboration"
                  width={110}
                  height={110}
                  className="object-contain"
                />
              </div>
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#061526]">
                  <CheckCircle2 className="w-4 h-4 text-[#061526]" />
                  <span>Direct Email Confirmation</span>
                </div>
                <p className="text-sm text-[#061526]/80 max-w-xs">
                  You&apos;ll receive an instant copy of your inquiry and a follow-up from our recruitment team.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Elevated Metobuild Consultation Card with Working ContactForm */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="lg:col-span-6"
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>

      {/* Edge-to-Edge Giant Translucent Scrolling Marquee (Metobuild CTA Motif) */}
      <div className="relative z-10 border-t border-[#061526]/15 py-4 overflow-hidden select-none pointer-events-none">
        <div className="flex w-max animate-marquee-slow gap-12">
          {Array.from({ length: 4 }).map((_, i) => (
            <span
              key={i}
              className="font-display font-semibold uppercase text-[3.5rem] sm:text-[5rem] lg:text-[6.5rem] leading-none tracking-wide text-white/30 whitespace-nowrap"
            >
              LET&apos;S BUILD SOMETHING EXCEPTIONAL TOGETHER &nbsp;•&nbsp; SIGNATURE OUTSOURCING PHILIPPINES &nbsp;•&nbsp;
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
