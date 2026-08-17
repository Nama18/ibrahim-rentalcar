import { FAQS } from "@/lib/content"
import { ChevronDownIcon } from "./icons"
import { Container, SectionHeading, WaButton } from "./ui"

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 bg-[#f5f5f5]">
      <Container className="py-16 sm:py-20">
        <SectionHeading
          eyebrow="FAQ"
          title="Pertanyaan yang Sering Diajukan"
          subtitle="Masih ada pertanyaan lain? Langsung tanyakan via WhatsApp."
          center
        />
        <div className="mx-auto mt-10 max-w-3xl space-y-3">
          {FAQS.map((f, i) => (
            <details
              key={i}
              className="group rounded-2xl border border-neutral-200 bg-white px-5 py-4 open:shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-[#111111]">
                {f.q}
                <ChevronDownIcon className="h-5 w-5 shrink-0 text-neutral-400 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-10 text-center">
          <WaButton label="Tanya-tanya via WhatsApp" />
        </div>
      </Container>
    </section>
  )
}