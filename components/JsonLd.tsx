type JsonLdProps = { data: unknown }

/** Server-rendered JSON-LD. Escapes `<` so the script cannot break HTML parsing. */
export default function JsonLd({ data }: JsonLdProps) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  )
}
