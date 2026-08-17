import { BUSINESS, WA_GENERAL, waUrl } from "@/lib/site"
import { WhatsAppIcon, ShieldIcon } from "./icons"
import { Container } from "./ui"

export function About() {
  return (
    <section id="tentang" className="scroll-mt-20 bg-[#111111] text-white">
      <Container className="grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-14">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#d4a72c]">Tentang</p>
          <h2 className="font-heading text-3xl font-extrabold leading-tight sm:text-4xl">
            Tentang {BUSINESS.displayName}
          </h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-neutral-300">
            <p>
              {BUSINESS.displayName} merupakan penyedia layanan rental kendaraan di Bandung yang
              melayani kebutuhan transportasi untuk berbagai keperluan.
            </p>
            <p>
              Dengan kemudahan booking melalui WhatsApp dan pilihan kendaraan yang beragam, customer
              dapat berkonsultasi terlebih dahulu mengenai kendaraan dan kebutuhan perjalanan.
            </p>
          </div>

          <ul className="mt-6 space-y-2.5">
            {[
              "Booking mudah langsung melalui WhatsApp",
              "Operasional 24 jam",
              "Rating publik 4.9/5 dengan 500+ ulasan",
            ].map((t) => (
              <li key={t} className="flex items-center gap-2.5 text-sm text-neutral-200">
                <ShieldIcon className="h-4 w-4 shrink-0 text-[#d4a72c]" />
                {t}
              </li>
            ))}
          </ul>

          <a
            href={waUrl(WA_GENERAL)}
            target="_blank"
            rel="noopener noreferrer"
            data-ev="whatsapp_click"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#25d366] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1fb959]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Konsultasi via WhatsApp
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {[
            { icon: "1", title: "Lepas Kunci", desc: "Kemudahan mengemudi sendiri" },
            { icon: "2", title: "Dengan Driver", desc: "Perjalanan lebih santai" },
            { icon: "3", title: "Konsultasi Dulu", desc: "Cocokkan armada & kebutuhan" },
            { icon: "4", title: "Booking Via WA", desc: "Cek ketersediaan & harga" },
          ].map((c) => (
            <div key={c.title} className="rounded-2xl border border-neutral-800 bg-white/[0.03] p-5">
              <p className="font-heading text-2xl font-extrabold text-[#d4a72c]">{c.icon}</p>
              <h3 className="mt-2 font-heading text-base font-bold">{c.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-neutral-400">{c.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}