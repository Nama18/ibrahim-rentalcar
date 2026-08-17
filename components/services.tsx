import type { ComponentType } from "react"
import { SERVICES } from "@/lib/content"
import { waUrl } from "@/lib/site"
import { KeyIcon, CarFrontIcon, ClockIcon, CalendarIcon, WhatsAppIcon } from "./icons"
import { Container, SectionHeading } from "./ui"

const ICONS: Record<string, ComponentType<{ className?: string }>> = {
  key: KeyIcon,
  driver: CarFrontIcon,
  clock: ClockIcon,
  calendar: CalendarIcon,
}

export function Services() {
  return (
    <section id="layanan" className="scroll-mt-20 bg-white">
      <Container className="py-16 sm:py-20">
        <SectionHeading
          eyebrow="Layanan"
          title="Layanan Rental Mobil"
          subtitle="Pilih opsi layanan yang sesuai kebutuhan perjalananmu."
          center
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {SERVICES.map((s) => {
            const Icon = ICONS[s.icon] ?? ClockIcon
            return (
              <div key={s.title} className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f5f5f5]">
                  <Icon className="h-5 w-5 text-[#d4a72c]" />
                </div>
                <h3 className="mt-4 font-heading text-base font-bold text-[#111111]">{s.title}</h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-neutral-600">{s.description}</p>
                <a
                  href={waUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ev="whatsapp_click"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#25d366] hover:underline"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Chat via WhatsApp
                </a>
              </div>
            )
          })}
        </div>
        <p className="mt-6 text-center text-xs text-neutral-400">
          Layanan tersebut perlu konfirmasi pemilik sebelum dipublikasikan secara resmi.
        </p>
      </Container>
    </section>
  )
}