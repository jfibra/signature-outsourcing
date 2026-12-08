"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Minus } from "lucide-react"

export interface FaqItem {
  question: string
  answer: string
}

export default function FaqAccordion({
  title = "Frequently Asked Questions",
  items,
}: {
  title?: string
  items: FaqItem[]
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="mt-12 pt-10 border-t border-slate-200">
      <div className="flex items-center gap-4 mb-3">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#00c2ff]">FAQ</span>
        <span className="h-[1px] w-10 bg-slate-300" />
      </div>
      <h3 className="font-display text-4xl uppercase font-semibold text-[#0a2642] leading-none mb-6">{title}</h3>

      <div className="space-y-3">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx
          return (
            <div
              key={item.question}
              className={`rounded-md border transition-colors duration-300 overflow-hidden ${
                isOpen ? "border-[#00c2ff] bg-[#f4f8fb]" : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
              >
                <span className="font-semibold text-[#0a2642] text-sm sm:text-base">{item.question}</span>
                <span
                  className={`w-7 h-7 rounded-sm flex items-center justify-center shrink-0 transition-colors ${
                    isOpen ? "bg-[#00c2ff] text-[#061526]" : "bg-[#0a2642] text-white"
                  }`}
                >
                  {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-200/70 pt-3">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </div>
  )
}
