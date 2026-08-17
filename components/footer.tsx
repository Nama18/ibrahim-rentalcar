import Link from "next/link"
import { BUSINESS, waUrl } from "@/lib/site"
import { WhatsAppIcon, MapPinIcon, PhoneIcon, ClockIcon } from "./icons"
import { Container } from "./ui"

const NAV = [
  { label: "Armada", href: "/#armada" },
  { label: "Layanan", href: "/#layanan" },
  { label: "Tentang", href: "/#tentang" },
  { label: "Gallery", href: "/#gallery" },
  { label: "FAQ", href: "/#faq" },
  { label: "Lokasi", href: "/#lokasi" },
]

export function Footer() {
  return (
    <footer className="bg-[#111111] pb-20 text-neutral-300 md:pb-0">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <p className="font-heading text-lg font-extrabold text-white">Ibrahim Rentcar</p>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">Bandung · 24 Jam</p>
          <p className="mt-4 text-sm leading-relaxed text-neutral-400">
            Layanan rental mobil di Bandung dengan booking mudah melalui WhatsApp.
          </p>
          <div className="mt-4 rounded-xl border border-neutral-800 p-3">
            <p className="text-sm font-bold text-white">⭐⭐⭐⭐⭐ {BUSINESS.rating}/5</p>
            <p className="text-xs text-neutral-400">{BUSINESS.reviews} ulasan di Google</p>
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">Navigasi</p>
          <ul className="space-y-2">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-sm text-neutral-400 transition-colors hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">Kontak</p>
          <ul className="space-y-3 text-sm text-neutral-400">
            <li className="flex items-start gap-2.5">
              <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#d4a72c]" />
              <span>{BUSINESS.shortAddress}</span>
            </li>
            <li>
              <a href={`tel:${BUSINESS.phoneDisplay.replace(/-/g, "")}`} data-ev="phone_click" className="flex items-center gap-2.5 hover:text-white">
                <PhoneIcon className="h-4 w-4 shrink-0 text-[#d4a72c]" />
                {BUSINESS.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <ClockIcon className="h-4 w-4 shrink-0 text-[#d4a72c]" />
              {BUSINESS.hours}
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">Booking</p>
          <a
            href={waUrl()}
            target="_blank"
            rel="noopener noreferrer"
            data-ev="whatsapp_click"
            className="inline-flex items-center gap-2 rounded-xl bg-[#25d366] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1fb959]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp Ibrahim Rentcar
          </a>
          <p className="mt-3 text-xs leading-relaxed text-neutral-500">
            Klik tombol WhatsApp untuk cek ketersediaan armada dan harga.
          </p>
        </div>
      </Container>
      <div className="border-t border-neutral-800">
        <Container className="flex flex-col gap-1.5 py-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Ibrahim Rentcar Bandung. All rights reserved.</p>
          <p>Info armada & harga merupakan data referensi dan menunggu konfirmasi pemilik.</p>
        </Container>
      </div>
    </footer>
  )
}