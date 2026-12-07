"use client"

import { useState, type ChangeEvent, type FormEvent } from "react"
import Swal from "sweetalert2"
import { ChevronsRight } from "lucide-react"

export default function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    location: "",
    company: "",
    staffCount: "",
    message: "",
    marketing: false,
    outsourcingInterest: false,
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleCheckboxChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target
    setFormData((prev) => ({ ...prev, [name]: checked }))
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const contentType = response.headers.get("content-type")
      if (!contentType || !contentType.includes("application/json")) {
        const text = await response.text()
        console.error("Non-JSON response:", text)
        throw new Error("Server returned non-JSON response")
      }

      const result = await response.json()

      if (result.success) {
        Swal.fire({
          title: "Thank you!",
          text: "We've received your information and will contact you within a few days.",
          icon: "success",
          confirmButtonText: "OK",
          confirmButtonColor: "#00c2ff",
        })

        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          location: "",
          company: "",
          staffCount: "",
          message: "",
          marketing: false,
          outsourcingInterest: false,
        })
      } else {
        throw new Error(result.message || "Failed to send message")
      }
    } catch (error) {
      console.error("Form submission error:", error)

      Swal.fire({
        title: "Oops!",
        text: "There was an error sending your message. Please try again or contact us directly at info@signatureoutsourcing.com",
        icon: "error",
        confirmButtonText: "OK",
        confirmButtonColor: "#ff0099",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClass =
    "w-full px-3.5 py-2.5 text-sm bg-[#f8fbfd] text-[#0a2642] placeholder:text-slate-400 rounded-sm border border-slate-300 focus:outline-none focus:bg-white focus:border-[#00c2ff] focus:ring-2 focus:ring-[#00c2ff]/25 transition-all"
  const labelClass =
    "block font-display text-base uppercase tracking-wider font-semibold text-[#0a2642] mb-1 leading-none"

  return (
    <div className="bg-white rounded-md shadow-2xl overflow-hidden border border-slate-200">
      {/* Metobuild-style Top Magenta Accent + Deep Navy Header Bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#ff0099] via-[#00c2ff] to-[#ff0099]" />
      <div className="bg-[#061526] text-white px-6 py-5">
        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00c2ff]">
          Free Staffing Consultation
        </span>
        <h3 className="font-display text-3xl uppercase tracking-wide font-semibold leading-none mt-1">
          Schedule A Free Consultation
        </h3>
      </div>

      <form className="p-6 space-y-4" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="firstName" className={labelClass}>
              First Name *
            </label>
            <input
              id="firstName"
              type="text"
              name="firstName"
              placeholder="John"
              value={formData.firstName}
              onChange={handleChange}
              className={inputClass}
              required
              disabled={isSubmitting}
            />
          </div>
          <div>
            <label htmlFor="lastName" className={labelClass}>
              Last Name *
            </label>
            <input
              id="lastName"
              type="text"
              name="lastName"
              placeholder="Smith"
              value={formData.lastName}
              onChange={handleChange}
              className={inputClass}
              required
              disabled={isSubmitting}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="email" className={labelClass}>
              Work Email *
            </label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="john@company.com"
              value={formData.email}
              onChange={handleChange}
              className={inputClass}
              required
              disabled={isSubmitting}
            />
          </div>
          <div>
            <label htmlFor="phone" className={labelClass}>
              Phone Number *
            </label>
            <input
              id="phone"
              type="tel"
              name="phone"
              placeholder="+61 / +1 ..."
              value={formData.phone}
              onChange={handleChange}
              className={inputClass}
              required
              disabled={isSubmitting}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="company" className={labelClass}>
              Company Name *
            </label>
            <input
              id="company"
              type="text"
              name="company"
              placeholder="Your Company"
              value={formData.company}
              onChange={handleChange}
              className={inputClass}
              required
              disabled={isSubmitting}
            />
          </div>
          <div>
            <label htmlFor="location" className={labelClass}>
              Location / Time Zone *
            </label>
            <select
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className={inputClass}
              required
              disabled={isSubmitting}
            >
              <option value="">Select location *</option>
              <option value="Australia / New Zealand">Australia</option>
              <option value="Canada">Canada</option>
              <option value="New Zealand">New Zealand</option>
              <option value="UK / Europe">UK / Europe</option>
              <option value="USA / Canada (EST)">USA (EST)</option>
              <option value="USA / Canada (PST)">USA (PST)</option>
              <option value="USA / Canada (MST)">USA (MST)</option>
              <option value="USA / Canada (CST)">USA (CST)</option>
              <option value="Middle East">Middle East</option>
              <option value="Asia">Philippines</option>
              <option value="Singapore">Singapore</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="staffCount" className={labelClass}>
            How Many Staff Are You Looking For? *
          </label>
          <select
            id="staffCount"
            name="staffCount"
            value={formData.staffCount}
            onChange={handleChange}
            className={inputClass}
            required
            disabled={isSubmitting}
          >
            <option value="">Select team size *</option>
            <option value="1">1 Full-Time</option>
            <option value="1 - 5">2 - 5 Full-Time</option>
            <option value="5 - 10">6 - 10 Full-Time</option>
            <option value="10 - 30">11 - 30 Full-Time</option>
            <option value="30+">30+ Full-Time</option>
            <option value="I'm not looking to hire staff">I&apos;m not looking to hire staff</option>
            <option value="I'm looking for work">I&apos;m looking for work</option>
            <option value="I'm looking for Part-Time staff">I&apos;m looking for Part-Time staff</option>
          </select>
        </div>

        <div>
          <label htmlFor="message" className={labelClass}>
            Role Requirements
          </label>
          <textarea
            id="message"
            name="message"
            placeholder="Describe your requirements in terms of job titles, software, or project scope..."
            value={formData.message}
            onChange={handleChange}
            className={`${inputClass} min-h-[88px] resize-y`}
            disabled={isSubmitting}
          />
        </div>

        <div className="space-y-2.5 pt-1">
          <div className="flex items-start gap-2.5">
            <input
              type="checkbox"
              id="outsourcingInterest"
              name="outsourcingInterest"
              checked={formData.outsourcingInterest}
              onChange={handleCheckboxChange}
              className="mt-1 h-4 w-4 accent-[#00c2ff]"
              disabled={isSubmitting}
            />
            <label htmlFor="outsourcingInterest" className="text-xs text-slate-600 leading-relaxed">
              I want to be contacted about outsourcing staff from Signature Outsourcing.
            </label>
          </div>

          <div className="flex items-start gap-2.5">
            <input
              type="checkbox"
              id="marketing"
              name="marketing"
              checked={formData.marketing}
              onChange={handleCheckboxChange}
              className="mt-1 h-4 w-4 accent-[#00c2ff]"
              disabled={isSubmitting}
            />
            <label htmlFor="marketing" className="text-xs text-slate-600 leading-relaxed">
              Yes, I would like to receive marketing communications from Signature Outsourcing.
            </label>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="group w-full bg-[#061526] hover:bg-[#00c2ff] text-white hover:text-[#061526] font-display uppercase tracking-wider text-2xl font-semibold pl-6 pr-2 py-2 rounded-sm transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-between shadow-lg"
        >
          <span>{isSubmitting ? "Sending Inquiry..." : "Send Message Now"}</span>
          <span className="w-10 h-10 rounded-sm bg-[#00c2ff] group-hover:bg-[#061526] text-[#061526] group-hover:text-white inline-flex items-center justify-center transition-colors duration-300">
            {isSubmitting ? (
              <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
            ) : (
              <ChevronsRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5" />
            )}
          </span>
        </button>
      </form>
    </div>
  )
}
