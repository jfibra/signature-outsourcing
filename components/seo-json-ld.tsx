interface SeoJsonLdProps {
  data: Array<Record<string, unknown>>
}

export default function SeoJsonLd({ data }: SeoJsonLdProps) {
  if (!data || data.length === 0) return null

  return (
    <>
      {data.map((block, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
        />
      ))}
    </>
  )
}
