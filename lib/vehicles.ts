export type VehicleClass = "compact" | "mpv" | "suv" | "luxury"

export interface Vehicle {
  name: string
  slug: string
  class: VehicleClass
  passengers: number
  transmission: string
  priceFrom?: number
  services: string[]
  verified: boolean
}

// ponytail: reference fleet from third-party directories. Swap with real
// fleet + verified:true once the owner confirms each unit.
export const VEHICLES: Vehicle[] = [
  {
    name: "All New Brio",
    slug: "all-new-brio",
    class: "compact",
    passengers: 5,
    transmission: "Automatic / Manual",
    priceFrom: 300000,
    services: ["Lepas Kunci", "Dengan Driver"],
    verified: false,
  },
  {
    name: "Toyota Avanza",
    slug: "toyota-avanza",
    class: "mpv",
    passengers: 7,
    transmission: "Automatic / Manual",
    priceFrom: 350000,
    services: ["Lepas Kunci", "Dengan Driver"],
    verified: false,
  },
  {
    name: "Honda Jazz",
    slug: "honda-jazz",
    class: "compact",
    passengers: 5,
    transmission: "Automatic / Manual",
    priceFrom: 350000,
    services: ["Lepas Kunci", "Dengan Driver"],
    verified: false,
  },
  {
    name: "Honda Mobilio",
    slug: "honda-mobilio",
    class: "mpv",
    passengers: 7,
    transmission: "Automatic / Manual",
    priceFrom: 350000,
    services: ["Lepas Kunci", "Dengan Driver"],
    verified: false,
  },
  {
    name: "Toyota Rush",
    slug: "toyota-rush",
    class: "suv",
    passengers: 7,
    transmission: "Automatic / Manual",
    priceFrom: 450000,
    services: ["Lepas Kunci", "Dengan Driver"],
    verified: false,
  },
  {
    name: "Toyota Innova",
    slug: "toyota-innova",
    class: "mpv",
    passengers: 7,
    transmission: "Automatic / Manual",
    priceFrom: 500000,
    services: ["Lepas Kunci", "Dengan Driver"],
    verified: false,
  },
  {
    name: "Toyota Fortuner",
    slug: "toyota-fortuner",
    class: "suv",
    passengers: 7,
    transmission: "Automatic / Manual",
    priceFrom: 1500000,
    services: ["Lepas Kunci", "Dengan Driver"],
    verified: false,
  },
  {
    name: "Toyota Alphard",
    slug: "toyota-alphard",
    class: "luxury",
    passengers: 7,
    transmission: "Automatic",
    priceFrom: 2500000,
    services: ["Lepas Kunci", "Dengan Driver"],
    verified: false,
  },
]

export function formatPrice(n: number) {
  return "Rp" + n.toLocaleString("id-ID")
}

export function getVehicle(slug: string) {
  return VEHICLES.find((v) => v.slug === slug)
}