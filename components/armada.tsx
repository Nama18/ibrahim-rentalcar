import Link from "next/link"
import { BUSINESS } from "@/lib/site"
import { formatPrice, getVehicle, type Vehicle } from "@/lib/vehicles"
import { VehicleArt } from "./vehicle-art"
import { UsersIcon, GaugeIcon, ArrowRightIcon } from "./icons"
import { Container, SectionHeading, WaButton } from "./ui"

function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-shadow hover:shadow-lg">
      <Link href={`/armada/${vehicle.slug}`} className="block" aria-label={vehicle.name}>
        <VehicleArt vehicle={vehicle} className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.02]" />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading text-lg font-bold text-[#111111]">
            <Link href={`/armada/${vehicle.slug}`} className="hover:text-[#d4a72c]">
              {vehicle.name}
            </Link>
          </h3>
          <span className="shrink-0 rounded-full bg-[#f5f5f5] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-neutral-600">
            Referensi
          </span>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-neutral-600">
          <span className="inline-flex items-center gap-1.5">
            <UsersIcon className="h-4 w-4 text-[#d4a72c]" />
            {vehicle.passengers} Seats
          </span>
          <span className="inline-flex items-center gap-1.5">
            <GaugeIcon className="h-4 w-4 text-[#d4a72c]" />
            {vehicle.transmission}
          </span>
        </div>
        {vehicle.priceFrom ? (
          <p className="mt-3 text-sm text-neutral-500">
            Harga: <span className="font-heading text-lg font-extrabold text-[#111111]">Mulai dari {formatPrice(vehicle.priceFrom)}</span>
          </p>
        ) : (
          <p className="mt-3 font-heading text-base font-bold text-[#111111]">Hubungi untuk Harga</p>
        )}
        <div className="mt-5 flex flex-1 items-end gap-2.5">
          <Link
            href={`/armada/${vehicle.slug}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-neutral-300 px-4 py-2.5 text-sm font-semibold text-[#111111] transition-colors hover:border-[#111111]"
          >
            Detail
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
          <WaButton message={`${BUSINESS.displayName},\n\nSaya tertarik menyewa ${vehicle.name}. Tanggal & durasi saya kirim setelah info harga.\n\nTerima kasih.`} label="Booking" />
        </div>
      </div>
    </article>
  )
}

export function Armada() {
  // ponytail: explicit order per PRD, not the source array order
  const vehicles = [
    "all-new-brio",
    "toyota-avanza",
    "honda-jazz",
    "honda-mobilio",
    "toyota-rush",
    "toyota-innova",
    "toyota-fortuner",
    "toyota-alphard",
  ]
    .map((slug) => getVehicle(slug))
    .filter((v): v is Vehicle => Boolean(v))

  return (
    <section id="armada" className="scroll-mt-20 bg-[#f5f5f5]">
      <Container className="py-16 sm:py-20">
        <SectionHeading
          eyebrow="Armada"
          title="Pilihan Armada untuk Perjalananmu"
          subtitle="Daftar armada dan harga merupakan data referensi. Cek ketersediaan unit via WhatsApp."
          center
        />
        <p className="mx-auto mt-6 max-w-xl text-center text-xs text-neutral-400">
          Harga merupakan referensi dari direktori publik dan belum merupakan harga resmi. Konfirmasi harga terbaru dengan chat WhatsApp.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {vehicles.map((vehicle) => (
            <VehicleCard key={vehicle.slug} vehicle={vehicle} />
          ))}
        </div>
      </Container>
    </section>
  )
}