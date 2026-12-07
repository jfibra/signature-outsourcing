import type React from "react"
import type { Metadata, Viewport } from "next"
import Script from "next/script"
import { Inter, Teko } from "next/font/google"
import "./globals.css"
import Header from "@/components/header"
import Footer from "@/components/footer"
import ScrollToTop from "@/components/scroll-to-top"
import AnimationProvider from "@/components/animation-provider"
import SeoJsonLd from "@/components/seo-json-ld"
import {
  resolveSeo,
  toNextMetadata,
  toNextViewport,
  buildOrganizationJsonLd,
  getStructuredDataBlocks,
} from "@/lib/mydailykit"

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
})

const teko = Teko({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-teko",
})

export async function generateMetadata(): Promise<Metadata> {
  const seo = await resolveSeo("/")
  return toNextMetadata(seo)
}

export async function generateViewport(): Promise<Viewport> {
  const seo = await resolveSeo("/")
  return toNextViewport(seo)
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const seo = await resolveSeo("/")
  const orgJsonLd = buildOrganizationJsonLd(seo)
  const extraJsonLd = getStructuredDataBlocks(seo)

  return (
    <html lang="en" className={`${inter.variable} ${teko.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-white text-[#0a2642] selection:bg-[#00c2ff] selection:text-[#0a1f35]">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NC7ZCXPK"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5M2BSK88"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        {/* Google Tag Manager & Analytics */}
        <Script
          id="gtm-datalayer-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
            `,
          }}
        />
        <Script
          id="gtm-nc7zcxpk"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-NC7ZCXPK"
          strategy="afterInteractive"
        />
        <Script
          id="gtm-5m2bsk88"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-5M2BSK88"
          strategy="afterInteractive"
        />

        <SeoJsonLd data={[orgJsonLd, ...extraJsonLd]} />
        <Header />
        <AnimationProvider>{children}</AnimationProvider>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  )
}
