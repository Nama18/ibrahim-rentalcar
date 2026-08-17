import { VEHICLES } from "@/lib/vehicles"
import { VehicleArt } from "./vehicle-art"
import { CameraIcon } from "./icons"
import { Container, SectionHeading } from "./ui"

const PLACEHOLDERS = [
  { label: "Interior", note: "Dashboard, kursi, cabin" },
  { label: "Customer", note: "Dokumentasi perjalanan pelanggan" },
  { label: "Lokasi", note: "Foto lokasi usaha" },
]

export function Gallery() {
  const [a, b] = VEHICLES
  return (
    <section id="gallery" className="scroll-mt-20 bg-white">
      <Container className="py-16 sm:py-20">
        <SectionHeading
          eyebrow="Gallery"
          title="Galeri Armada & Pengalaman"
          subtitle="Kumpulan foto asli akan ditambahkan setelah dikonfirmasi oleh pemilik."
          center
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="overflow-hidden rounded-2xl border border-neutral-200">
            <VehicleArt vehicle={a} className="h-auto w-full" />
            <p className="border-t border-neutral-200 px-4 py-3 text-xs font-semibold text-neutral-600">
              Armada · {a.name}
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-neutral-200">
            <VehicleArt vehicle={b} className="h-auto w-full" />
            <p className="border-t border-neutral-200 px-4 py-3 text-xs font-semibold text-neutral-600">
              Exterior · {b.name}
            </p>
          </div>
          {PLACEHOLDERS.map((p) => (
            <div key={p.label} className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-300 bg-[#f5f5f5] p-8 text-center">
              <CameraIcon className="h-8 w-8 text-neutral-400" />
              <p className="mt-3 font-heading text-sm font-bold text-[#111111]">{p.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-500">{p.note}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}