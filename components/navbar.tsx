"use client"

import { useState } from "react"
import Link from "next/link"
import { WhatsAppIcon, MenuIcon, CloseIcon } from "./icons"
import { waUrl } from "@/lib/site"

const NAV = [
  { label: "Armada", href: "/#armada" },
  { label: "Layanan", href: "/#layanan" },
  { label: "Tentang", href: "/#tentang" },
  { label: "FAQ", href: "/#faq" },
  { label: "Lokasi", href: "/#lokasi" },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#111111]">
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-[#d4a72c]" aria-hidden="true">
              <path d="M4 12l1.5-4.5A2 2 0 0 1 7.4 6h9.2a2 2 0 0 1 1.9 1.5L20 12v5h-2a2 2 0 1 1-4 0h-4a2 2 0 1 1-4 0H4z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              <circle cx="7.5" cy="16" r="1.4" fill="currentColor" strokeWidth="0" />
              <circle cx="16.5" cy="16" r="1.4" fill="currentColor" strokeWidth="0" />
            </svg>
          </span>
          <span className="leading-tight">
            <span className="block font-heading text-sm font-extrabold tracking-tight text-[#111111]">Ibrahim Rentcar</span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500">Bandung</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="text-sm font-medium text-neutral-700 transition-colors hover:text-[#111111]">
              {n.label}
            </Link>
          ))}
          <a
            href={waUrl()}
            target="_blank"
            rel="noopener noreferrer"
            data-ev="whatsapp_click"
            className="inline-flex items-center gap-2 rounded-xl bg-[#111111] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#d4a72c]" />
            Booking via WhatsApp
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#111111] md:hidden"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </div>

      {open ? (
        <nav className="border-t border-neutral-200 bg-white px-5 py-4 md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-neutral-800 hover:bg-neutral-100" onClick={() => setOpen(false)}>
                  {n.label}
                </Link>
              </li>
            ))}
            <li className="mt-2">
              <a href={waUrl()} target="_blank" rel="noopener noreferrer" data-ev="whatsapp_click" className="flex items-center justify-center gap-2 rounded-xl bg-[#25d366] px-4 py-3 text-sm font-semibold text-white">
                <WhatsAppIcon className="h-4 w-4" />
                Booking via WhatsApp
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  )
}