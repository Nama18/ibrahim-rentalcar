import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { BUSINESS, WA_ARMADA } from "@/lib/site"
import { formatPrice, getVehicle, VEHICLES } from "@/lib/vehicles"
import { VehicleArt } from "@/components/vehicle-art"
import { UsersIcon, GaugeIcon, ArrowRightIcon } from "@/components/icons"
import { Container, WaButton } from "@/components/ui"

export const dynamicParams = false

export function generateStaticParams() {
  return VEHICLES.map((v) => ({ slug: v.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const vehicle = getVehicle(slug)
  if (!vehicle) return { title: "Armada tidak ditemukan" }
  return {
    title: `Sewa ${vehicle.name} - Rental Mobil Bandung`,
    description: `Sewa ${vehicle.name} di ${BUSINESS.displayName}. Kapasitas ${vehicle.passengers} penumpang, ${vehicle.transmission}. Booking mudah via WhatsApp.`,
  }
}

export default async function VehiclePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const vehicle = getVehicle(slug)
  if (!vehicle) notFound()

  const others = VEHICLES.filter((v) => v.slug !== vehicle.slug).slice(0, 4)

  return (
    <Container className="py-10 sm:py-14">
      <nav className="text-sm text-neutral-500">
        <Link href="/#armada" className="hover:text-[#111111]">
          Armada
        </Link>
        <span className="mx-2">/</span>
        <span className="font-medium text-[#111111]">{vehicle.name}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div className="overflow-hidden rounded-3xl border border-neutral-200">
          <VehicleArt vehicle={vehicle} className="h-auto w-full" />
        </div>

        <div>
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-[#f5f5f5] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-neutral-600">
              Data Referensi
            </span>
            {vehicle.verified ? (
              <span className="rounded-full bg-[#e8f7ee] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[#18794e]">
                Terkonfirmasi
              </span>
            ) : null}
          </div>
          <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-[#111111] sm:text-4xl">
            {vehicle.name}
          </h1>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-neutral-600">
            <span className="inline-flex items-center gap-2">
              <UsersIcon className="h-4 w-4 text-[#d4a72c]" />
              {vehicle.passengers} Seats
            </span>
            <span className="inline-flex items-center gap-2">
              <GaugeIcon className="h-4 w-4 text-[#d4a72c]" />
              {vehicle.transmission}
            </span>
            <span className="inline-flex items-center gap-2">
              {BUSINESS.hours} Operasional
            </span>
          </div>

          {vehicle.priceFrom ? (
            <div className="mt-6 rounded-2xl border border-neutral-200 bg-[#f5f5f5] p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Harga</p>
              <p className="mt-1 font-heading text-2xl font-extrabold text-[#111111]">
                Mulai dari {formatPrice(vehicle.priceFrom)}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-500">
                Harga referensi dari direktori publik. Konfirmasi harga terbaru via WhatsApp karena
                belum merupakan harga resmi.
              </p>
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-neutral-200 bg-[#f5f5f5] p-5">
              <p className="font-heading text-xl font-bold text-[#111111]">Hubungi untuk Harga</p>
            </div>
          )}

          <div className="mt-6">
            <p className="mb-2 text-sm font-semibold text-[#111111]">Layanan tersedia</p>
            <div className="flex flex-wrap gap-2">
              {vehicle.services.map((s) => (
                <span key={s} className="rounded-full border border-neutral-300 px-3 py-1 text-xs font-medium text-neutral-700">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <WaButton message={WA_ARMADA(vehicle.name)} label="Booking via WhatsApp" block className="px-6 py-4 text-base" />
            <p className="mt-3 text-xs leading-relaxed text-neutral-500">
              Kirim pesan ke {BUSINESS.displayName} dengan armada, tanggal, dan durasi. Tim kami akan
              mengonfirmasi ketersediaan dan harga.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="font-heading text-2xl font-extrabold text-[#111111]">Armada Lainnya</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((v) => (
            <Link
              key={v.slug}
              href={`/armada/${v.slug}`}
              className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-shadow hover:shadow-lg"
            >
              <VehicleArt vehicle={v} className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.02]" />
              <div className="flex items-center justify-between p-4">
                <div>
                  <p className="font-heading text-sm font-bold text-[#111111]">{v.name}</p>
                  <p className="text-xs text-neutral-500">{v.passengers} Seats</p>
                </div>
                <ArrowRightIcon className="h-4 w-4 text-[#d4a72c]" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Container>
  )
}