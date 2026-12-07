import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import ContactForm from "@/components/contact-form"
import SeoJsonLd from "@/components/seo-json-ld"
import { resolveSeo, toNextMetadata, getStructuredDataBlocks } from "@/lib/mydailykit"

export async function generateMetadata(): Promise<Metadata> {
  const seo = await resolveSeo("/services/staffing-categories/construction-bookkeepers", {
    context: { role: "Construction Bookkeepers" },
    fallback: {
      title: "Offshore Construction Bookkeepers — Financial Management Philippines | Signature Outsourcing",
      description:
        "Hire dedicated Construction Bookkeepers in the Philippines experienced in job costing, AP/AR, invoicing, payroll, Xero, and MYOB.",
    },
  })
  return toNextMetadata(seo)
}

export default async function ConstructionBookkeepersPage() {
  const seo = await resolveSeo("/services/staffing-categories/construction-bookkeepers", {
    context: { role: "Construction Bookkeepers" },
  })
  const jsonLd = getStructuredDataBlocks(seo)

  return (
    <main className="overflow-hidden">
      <SeoJsonLd data={jsonLd} />
      {/* Breadcrumb */}
      <div className="bg-white py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-sm text-gray-500">
            <Link href="/" className="hover:text-[#00c2ff]">
              Home
            </Link>{" "}
            / <span className="text-gray-700">Staffing Categories</span> /{" "}
            <span className="text-gray-700">Construction Bookkeepers</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white py-8">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-[#0a2642] mb-2">Construction Bookkeepers</h1>
          <h2 className="text-xl text-[#00c2ff] mb-6">Financial Management for Construction from the Philippines</h2>

          <div className="mb-8">
            <Image
              src="/Construction Bookkeepers.jpg"
              alt="Construction Bookkeeper working at computer"
              width={800}
              height={500}
              className="rounded-lg shadow-md w-full"
            />
          </div>

          <div className="prose max-w-none mb-12">
            <p className="text-gray-700 mb-6 text-justify">
              When looking to outsource in the Philippines, don't forget about bookkeepers. Accounting standards are
              similar, worldwide. We have plenty of talented bookkeepers to provide you with.
            </p>

            <p className="text-gray-700 mb-6 text-justify">
              Most bookkeepers in the Philippines are proficient in Xero and QuickBooks. As in your country, they may
              initially be unfamiliar with your construction management system or customized ERP. However, whether it's
              Foundation, Spectrum, Cheops, or another platform, they can adapt and learn quickly.
            </p>

            <p className="text-gray-700 mb-6 text-justify font-bold text-xl">
              Do you want to save up to 75% off your current costs? Are interested hiring Construction Bookkeepers from
              the Philippines? Please fill out the form below.
            </p>
          </div>

          {/* Contact Form */}
          <div className="max-w-3xl mx-auto">
            <ContactForm />
          </div>
        </div>
      </div>
    </main>
  )
}
