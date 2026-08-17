import { BUSINESS, WA_GENERAL, waUrl } from "@/lib/site"
import { VEHICLES } from "@/lib/vehicles"
import { VehicleArt } from "./vehicle-art"
import { StarIcon, ClockIcon } from "./icons"
import { Container } from "./ui"

const featured = VEHICLES[1]

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#111111] text-white">
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#d4a72c]/10 blur-3xl" />
      <Container className="relative grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-14 lg:py-24">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-neutral-700 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-neutral-300">
            <ClockIcon className="h-3.5 w-3.5 text-[#d4a72c]" />
            Operasional {BUSINESS.hours}
          </p>
          <h1 className="mt-5 font-heading text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-[3.4rem]">
            Rental Mobil Bandung untuk Perjalanan yang{" "}
            <span className="text-[#d4a72c]">Lebih Nyaman</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg">
            {BUSINESS.displayName} menyediakan pilihan kendaraan untuk berbagai kebutuhan perjalanan.
            Hubungi kami untuk mengecek ketersediaan armada dan melakukan booking.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={waUrl(WA_GENERAL)}
              target="_blank"
              rel="noopener noreferrer"
              data-ev="whatsapp_click"
              className="inline-flex items-center justify-center rounded-xl bg-[#25d366] px-7 py-4 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#1fb959] sm:text-base"
            >
              Booking via WhatsApp
            </a>
            <a
              href="#armada"
              className="inline-flex items-center justify-center rounded-xl border border-neutral-600 px-7 py-4 text-sm font-semibold text-white transition-colors hover:border-neutral-400 sm:text-base"
            >
              Lihat Armada
            </a>
          </div>
          <div className="mt-8 flex items-center gap-3">
            <div className="flex text-[#d4a72c]">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} className="h-5 w-5" />
              ))}
            </div>
            <p className="text-sm text-neutral-300">
              <span className="font-bold text-white">{BUSINESS.rating} / 5</span> · {BUSINESS.reviews} Reviews
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-3xl border border-neutral-800">
            <VehicleArt vehicle={featured} className="h-auto w-full" />
          </div>
          <div className="mt-4 flex items-center justify-between text-xs text-neutral-400">
            <span>Ilustrasi armada · {featured.name}</span>
            <a href="#armada" className="font-semibold text-[#d4a72c] hover:underline">
              Lihat semua armada →
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}