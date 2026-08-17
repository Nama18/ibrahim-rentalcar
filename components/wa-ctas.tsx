"use client"

import { WhatsAppIcon } from "./icons"
import { waUrl } from "@/lib/site"

export function WaCtas() {
  return (
    <>
      <a
        href={waUrl()}
        target="_blank"
        rel="noopener noreferrer"
        data-ev="whatsapp_click"
        className="fixed bottom-6 right-6 z-50 hidden items-center gap-2.5 rounded-full bg-[#25d366] px-5 py-3 text-sm font-semibold text-white shadow-xl transition-colors hover:bg-[#1fb959] md:flex"
      >
        <WhatsAppIcon className="h-5 w-5" />
        WhatsApp Ibrahim Rentcar
      </a>
      <a
        href={waUrl()}
        target="_blank"
        rel="noopener noreferrer"
        data-ev="whatsapp_click"
        className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-center gap-2 bg-[#25d366] px-4 py-4 text-sm font-semibold text-white md:hidden"
      >
        <WhatsAppIcon className="h-5 w-5" />
        Booking Sekarang
      </a>
    </>
  )
}