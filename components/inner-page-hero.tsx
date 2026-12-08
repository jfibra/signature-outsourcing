import Image from "next/image"
import Link from "next/link"
import { ChevronRight, ChevronsRight } from "lucide-react"
import { RulerDivider } from "./architectural-ui"

interface BreadcrumbItem {
  label: string
  href?: string
}

interface InnerPageHeroProps {
  eyebrowIndex: string
  eyebrowLabel: string
  title: string
  titleAccent?: string
  subtitle: string
  breadcrumbs: BreadcrumbItem[]
  image: string
  imageAlt: string
  badgeText?: string
  highlights?: string[]
  ctaLabel?: string
  ctaHref?: string
}

export default function InnerPageHero({
  eyebrowIndex,
  eyebrowLabel,
  title,
  titleAccent,
  subtitle,
  breadcrumbs,
  image,
  imageAlt,
  badgeText,
  highlights,
  ctaLabel = "Request a Free Consultation",
  ctaHref = "#contact-form",
}: InnerPageHeroProps) {
  return (
    <div>
      <section className="relative bg-[#061526] text-white overflow-hidden pt-10 pb-16 lg:py-20">
        <div className="absolute inset-0 bg-blueprint-dark opacity-70 pointer-events-none" />
        <div className="absolute -top-20 -left-20 w-[440px] h-[440px] rounded-full bg-[#00c2ff]/12 blur-[130px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[360px] h-[360px] rounded-full bg-[#ff0099]/10 blur-[130px] pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-5 md:px-10 relative z-10">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-400 mb-8">
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.label} className="inline-flex items-center gap-1.5">
                {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-600" />}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-[#00c2ff] transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#00c2ff] font-medium">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4 mb-4">
                <span className="font-display text-2xl font-semibold text-white">{eyebrowIndex}</span>
                <span className="h-[1px] w-10 bg-[#00c2ff]" />
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#00c2ff]">
                  {eyebrowLabel}
                </span>
              </div>

              <h1 className="font-display font-semibold uppercase tracking-[-0.015em] text-[3rem] sm:text-[4.2rem] lg:text-[5.2rem] leading-[0.86] text-white mb-5">
                {title} {titleAccent && <span className="text-[#00c2ff]">{titleAccent}</span>}
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mb-7">{subtitle}</p>

              {highlights && highlights.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-8">
                  {highlights.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-sm bg-white/5 border border-white/15 text-xs font-semibold uppercase tracking-wider text-[#e6f9ff]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <a
                href={ctaHref}
                className="group inline-flex items-center gap-4 bg-[#00c2ff] hover:bg-white text-[#061526] font-display uppercase tracking-wider text-2xl font-semibold pl-6 pr-2 py-2 rounded-sm shadow-xl transition-all duration-300"
              >
                <span>{ctaLabel}</span>
                <span className="inline-flex items-center justify-center w-9 h-9 bg-[#061526] group-hover:bg-[#ff0099] text-white rounded-sm transition-colors duration-300">
                  <ChevronsRight className="h-5 w-5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </a>
            </div>

            {/* Right Framed Editorial Photograph (Consistent Aspect Ratio & Architectural Border) */}
            <div className="lg:col-span-5">
              <div className="group relative aspect-[16/11] w-full rounded-md overflow-hidden border border-[#00c2ff]/35 bg-[#0a1f35] shadow-2xl">
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#00c2ff] via-[#00a8e6] to-[#ff0099] z-20" />
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061526]/80 via-transparent to-transparent z-10" />
                {badgeText && (
                  <div className="absolute bottom-4 left-4 z-20 px-3.5 py-1.5 rounded-sm bg-[#061526]/85 backdrop-blur-md border border-white/15 text-xs font-semibold uppercase tracking-wider text-[#00c2ff]">
                    {badgeText}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      <RulerDivider />
    </div>
  )
}
