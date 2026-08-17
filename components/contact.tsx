import { BUSINESS, WA_GENERAL, waUrl } from "@/lib/site"
import { WhatsAppIcon, MapPinIcon, PhoneIcon, ClockIcon } from "./icons"
import { Container, SectionHeading } from "./ui"

export function Contact() {
  return (
    <section id="kontak" className="scroll-mt-20 bg-[#f5f5f5]">
      <Container className="py-16 sm:py-20">
        <SectionHeading
          eyebrow="Kontak & Booking"
          title="Booking Mudah via WhatsApp"
          subtitle="Tinggalkan nomor, tanggal, dan kebutuhanmu — kami bantu cek ketersediaan dan harga."
          center
        />
        <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
          <a
            href={waUrl(WA_GENERAL)}
            target="_blank"
            rel="noopener noreferrer"
            data-ev="whatsapp_click"
            className="flex items-center gap-4 rounded-2xl bg-[#25d366] p-6 text-white transition-colors hover:bg-[#1fb959]"
          >
            <WhatsAppIcon className="h-8 w-8 shrink-0" />
            <div>
              <p className="font-heading text-lg font-bold">WhatsApp</p>
              <p className="text-sm text-white/90">{BUSINESS.phoneDisplay}</p>
            </div>
          </a>
          <a
            href={`tel:${BUSINESS.phoneDisplay.replace(/-/g, "")}`}
            data-ev="phone_click"
            className="flex items-center gap-4 rounded-2xl border border-neutral-200 bg-white p-6 transition-shadow hover:shadow-md"
          >
            <PhoneIcon className="h-8 w-8 shrink-0 text-[#d4a72c]" />
            <div>
              <p className="font-heading text-lg font-bold text-[#111111]">Telepon</p>
              <p className="text-sm text-neutral-600">{BUSINESS.phoneDisplay}</p>
            </div>
          </a>
          <div className="flex items-center gap-4 rounded-2xl border border-neutral-200 bg-white p-6 sm:col-span-2">
            <MapPinIcon className="h-8 w-8 shrink-0 text-[#d4a72c]" />
            <div>
              <p className="font-heading text-lg font-bold text-[#111111]">Alamat</p>
              <p className="text-sm leading-relaxed text-neutral-600">{BUSINESS.address}</p>
            </div>
            <ClockIcon className="ml-auto h-8 w-8 shrink-0 text-[#d4a72c]" />
            <div>
              <p className="font-heading text-lg font-bold text-[#111111]">Jam Operasional</p>
              <p className="text-sm text-neutral-600">{BUSINESS.hours}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}