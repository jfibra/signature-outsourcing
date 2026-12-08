"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Calculator, ChevronsRight, CheckCircle2, Sparkles } from "lucide-react"
import { SectionEyebrow } from "./architectural-ui"

type RegionKey = "AU" | "US" | "UK"

interface RoleBenchmark {
  id: string
  label: string
  featured?: boolean
  localAnnual: Record<RegionKey, number>
  offshoreAnnual: Record<RegionKey, number>
}

const REGIONS: Record<RegionKey, { label: string; symbol: string; code: string }> = {
  AU: { label: "Australia (AUD)", symbol: "A$", code: "AUD" },
  US: { label: "United States (USD)", symbol: "$", code: "USD" },
  UK: { label: "United Kingdom (GBP)", symbol: "£", code: "GBP" },
}

const ROLES: RoleBenchmark[] = [
  {
    id: "cad-design",
    label: "CAD Designer / Drafter",
    featured: true,
    localAnnual: { AU: 95000, US: 78000, UK: 46000 },
    offshoreAnnual: { AU: 28000, US: 22000, UK: 14500 },
  },
  {
    id: "project-engineer",
    label: "Project Engineer",
    localAnnual: { AU: 120000, US: 98000, UK: 58000 },
    offshoreAnnual: { AU: 34000, US: 26500, UK: 17500 },
  },
  {
    id: "quantity-surveyor",
    label: "Quantity Surveyor / Estimator",
    localAnnual: { AU: 125000, US: 102000, UK: 62000 },
    offshoreAnnual: { AU: 35000, US: 27000, UK: 18000 },
  },
  {
    id: "structural-design",
    label: "Structural Design Engineer",
    localAnnual: { AU: 130000, US: 108000, UK: 64000 },
    offshoreAnnual: { AU: 36000, US: 28000, UK: 18500 },
  },
  {
    id: "contract-admin",
    label: "Contract Administrator",
    localAnnual: { AU: 110000, US: 90000, UK: 54000 },
    offshoreAnnual: { AU: 31000, US: 24000, UK: 16000 },
  },
  {
    id: "bookkeeper",
    label: "Construction Bookkeeper",
    localAnnual: { AU: 82000, US: 68000, UK: 40000 },
    offshoreAnnual: { AU: 24000, US: 19000, UK: 12500 },
  },
]

function formatCurrency(amount: number, symbol: string) {
  return `${symbol}${amount.toLocaleString("en-US")}`
}

export default function SavingsCalculator() {
  const [region, setRegion] = useState<RegionKey>("AU")
  const [roleId, setRoleId] = useState<string>("cad-design")
  const [teamSize, setTeamSize] = useState<number>(2)

  const activeRole = ROLES.find((r) => r.id === roleId) || ROLES[0]
  const reg = REGIONS[region]

  const localTotal = activeRole.localAnnual[region] * teamSize
  const offshoreTotal = activeRole.offshoreAnnual[region] * teamSize
  const annualSavings = localTotal - offshoreTotal
  const savingsPercent = Math.round((annualSavings / localTotal) * 100)

  return (
    <section className="py-20 lg:py-24 bg-[#061526] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-blueprint-dark opacity-60 pointer-events-none" />
      <div className="absolute -left-24 top-1/2 -translate-y-1/2 w-[460px] h-[460px] rounded-full bg-[#00c2ff]/10 blur-[130px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-4 md:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Controls */}
          <div className="lg:col-span-7">
            <SectionEyebrow index="ROI" label="Offshore Savings Estimator" dark />
            <h2 className="font-display font-semibold uppercase tracking-[-0.01em] text-[2.8rem] sm:text-[3.8rem] lg:text-[4.6rem] leading-[0.86] text-white mb-4">
              CALCULATE YOUR <span className="text-[#00c2ff]">OFFSHORE CAD &amp; ENGINEERING</span> SAVINGS.
            </h2>
            <p className="text-slate-300 text-base max-w-2xl mb-8 leading-relaxed">
              Estimate how much your firm can save annually by building a dedicated full-time team in the Philippines
              compared to local hiring overhead.
            </p>

            {/* Region Selector */}
            <div className="mb-6">
              <label className="block text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-3">
                1. Your Location / Currency
              </label>
              <div className="flex flex-wrap gap-2.5">
                {(Object.keys(REGIONS) as RegionKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setRegion(key)}
                    className={`px-4 py-2.5 rounded-sm text-xs font-bold uppercase tracking-wider border transition-all duration-200 ${
                      region === key
                        ? "bg-[#00c2ff] text-[#061526] border-[#00c2ff] shadow-md"
                        : "bg-white/5 text-slate-300 border-white/15 hover:border-[#00c2ff]/60"
                    }`}
                  >
                    {REGIONS[key].label}
                  </button>
                ))}
              </div>
            </div>

            {/* Role Selector */}
            <div className="mb-6">
              <label className="block text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-3">
                2. Primary Role Needed
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                {ROLES.map((role) => (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setRoleId(role.id)}
                    className={`text-left px-3.5 py-3 rounded-sm border transition-all duration-200 ${
                      roleId === role.id
                        ? "bg-[#0a2642] border-[#00c2ff] text-white shadow-lg ring-1 ring-[#00c2ff]/40"
                        : "bg-white/[0.03] border-white/10 text-slate-300 hover:border-white/30"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold leading-snug">{role.label}</span>
                      {role.featured && (
                        <span className="px-1.5 py-0.5 rounded-sm bg-[#ff0099] text-[9px] font-bold uppercase tracking-wider text-white shrink-0">
                          #1
                        </span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Team Size Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="team-size-range"
                  className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400"
                >
                  3. Dedicated Full-Time Staff
                </label>
                <span className="font-display text-3xl font-semibold text-[#00c2ff] leading-none">
                  {teamSize} {teamSize === 1 ? "Specialist" : "Specialists"}
                </span>
              </div>
              <input
                id="team-size-range"
                type="range"
                min={1}
                max={15}
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                className="w-full h-2 bg-white/15 rounded-lg appearance-none cursor-pointer accent-[#00c2ff]"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1.5">
                <span>1 Staff</span>
                <span>5 Staff</span>
                <span>10 Staff</span>
                <span>15 Staff</span>
              </div>
            </div>
          </div>

          {/* Right Live Output Card */}
          <motion.div
            key={`${region}-${roleId}-${teamSize}`}
            initial={{ opacity: 0.85, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:col-span-5 bg-[#0a2642] border border-[#00c2ff]/40 rounded-md overflow-hidden shadow-2xl"
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-[#00c2ff] via-[#00a8e6] to-[#ff0099]" />
            <div className="p-7 sm:p-8">
              <div className="flex items-center justify-between mb-5">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#00c2ff]">
                  <Calculator className="w-4 h-4" />
                  <span>Estimated Annual Savings</span>
                </span>
                <span className="px-2.5 py-1 rounded-sm bg-[#ff0099] text-white text-xs font-bold uppercase tracking-wider">
                  Save ~{savingsPercent}%
                </span>
              </div>

              <div className="font-display text-6xl sm:text-7xl font-semibold text-white leading-none mb-2">
                {formatCurrency(annualSavings, reg.symbol)}
                <span className="text-2xl text-[#00c2ff] ml-1.5">/YR</span>
              </div>
              <p className="text-xs text-slate-300 mb-6">
                Based on {teamSize} full-time {activeRole.label}
                {teamSize > 1 ? "s" : ""} vs. typical {reg.code} local salary + on-costs.
              </p>

              <div className="space-y-3 py-5 border-y border-white/15 mb-6 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Estimated Local Hiring Cost</span>
                  <span className="font-semibold text-slate-300 line-through">
                    {formatCurrency(localTotal, reg.symbol)}/yr
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white font-medium">Signature Outsourcing Managed Team</span>
                  <span className="font-bold text-[#00c2ff] text-base">
                    {formatCurrency(offshoreTotal, reg.symbol)}/yr
                  </span>
                </div>
              </div>

              <ul className="space-y-2 mb-7 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#00c2ff] shrink-0" />
                  <span>Includes recruitment, HR, payroll &amp; Cebu office workstation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#00c2ff] shrink-0" />
                  <span>Zero local super/payroll taxes or long-term lease commitments</span>
                </li>
              </ul>

              <a
                href="#consultation"
                className="group w-full inline-flex items-center justify-between bg-[#00c2ff] hover:bg-white text-[#061526] font-display uppercase tracking-wider text-2xl font-semibold pl-5 pr-2 py-2 rounded-sm transition-colors duration-300 shadow-lg"
              >
                <span className="inline-flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>Get Exact Quote for This Team</span>
                </span>
                <span className="w-9 h-9 rounded-sm bg-[#061526] group-hover:bg-[#ff0099] text-white inline-flex items-center justify-center transition-colors">
                  <ChevronsRight className="w-5 h-5" />
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
