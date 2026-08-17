import { BUSINESS } from "@/lib/site"
import { MapPinIcon, ExternalLinkIcon } from "./icons"
import { Container, SectionHeading } from "./ui"

export function Location() {
  return (
    <section id="lokasi" className="scroll-mt-20 bg-white">
      <Container className="py-16 sm:py-20">
        <SectionHeading eyebrow="Lokasi" title="Lokasi Ibrahim Rentcar Bandung" center />
        <div className="mt-10 grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex h-full flex-col rounded-2xl border border-neutral-200 bg-[#f5f5f5] p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white">
                <MapPinIcon className="h-5 w-5 text-[#d4a72c]" />
              </div>
              <h3 className="mt-4 font-heading text-base font-bold text-[#111111]">Alamat Operasional</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-700">{BUSINESS.address}</p>
              <p className="mt-2 text-xs text-neutral-500">Operasional {BUSINESS.hours}</p>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-ev="maps_click"
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl bg-[#111111] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
              >
                Buka di Google Maps
                <ExternalLinkIcon className="h-4 w-4" />
              </a>
              <p className="mt-4 text-[11px] leading-relaxed text-neutral-400">
                Catatan: alamat perlu dikonfirmasi pemilik sebelum produksi karena terdapat
                perbedaan alamat pada direktori publik.
              </p>
            </div>
          </div>
          <div className="lg:col-span-3">
            <iframe
              title="Peta lokasi Ibrahim Rentcar Bandung"
              src={BUSINESS.mapsEmbed}
              className="h-72 w-full rounded-2xl border border-neutral-200 lg:h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </Container>
    </section>
  )
}