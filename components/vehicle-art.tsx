import type { Vehicle } from "@/lib/vehicles"

// ponytail: flat SVG placeholders until real fleet photos from the owner
// replace them. Swap this component for next/image when photos exist.

const CLASS_COLORS: Record<Vehicle["class"], string> = {
  compact: "#cfc8bb",
  mpv: "#e6e4de",
  suv: "#8f959b",
  luxury: "#212325",
}

const CLASS_PATHS: Record<Vehicle["class"], { body: string; cabin: string }> = {
  compact: {
    body: "M170 388 C170 352 184 322 220 302 C252 285 300 280 500 280 C560 280 612 302 654 346 C672 363 679 374 679 388 Z",
    cabin: "M318 290 L498 290 L580 330 L252 330 Z",
  },
  mpv: {
    body: "M165 388 L160 340 C180 285 225 262 500 262 C575 262 630 282 662 335 L676 350 L678 388 Z",
    cabin: "M280 268 L500 268 L600 322 L225 322 Z",
  },
  suv: {
    body: "M165 390 L158 344 C170 292 210 262 500 262 C580 262 640 288 672 345 L680 360 L682 390 Z",
    cabin: "M290 268 L500 268 L598 316 L238 316 Z",
  },
  luxury: {
    body: "M170 388 C166 330 210 258 500 258 C590 258 655 290 676 350 L685 366 L684 388 Z",
    cabin: "M300 266 L500 266 L596 306 L252 306 Z",
  },
}

export function VehicleArt({
  vehicle,
  className,
}: {
  vehicle: Vehicle
  className?: string
}) {
  const { body, cabin } = CLASS_PATHS[vehicle.class]
  const bodyColor = CLASS_COLORS[vehicle.class]
  const glass = vehicle.class === "luxury" ? "#dfe6ec" : "#35424d"
  const glassOpacity = vehicle.class === "luxury" ? 0.7 : 0.5
  return (
    <svg
      viewBox="0 0 800 500"
      className={className}
      role="img"
      aria-label={`Ilustrasi ${vehicle.name}`}
    >
      <rect width="800" height="500" fill="#f5f5f5" />
      <ellipse cx="405" cy="462" rx="320" ry="16" fill="#111111" opacity="0.08" />
      <line x1="70" y1="462" x2="730" y2="462" stroke="#111111" strokeOpacity="0.12" strokeWidth="4" strokeLinecap="round" strokeDasharray="0 26" />
      <path d={body} fill={bodyColor} stroke="#111111" strokeOpacity="0.15" strokeWidth="3" strokeLinejoin="round" />
      <path d={cabin} fill={glass} opacity={glassOpacity} />
      <line x1="330" y1="282" x2="330" y2="388" stroke="#111111" strokeOpacity="0.14" strokeWidth="3" />
      <line x1="556" y1="310" x2="610" y2="388" stroke="#111111" strokeOpacity="0.14" strokeWidth="3" />
      <line x1="250" y1="352" x2="430" y2="352" stroke="#d4a72c" strokeWidth="7" strokeLinecap="round" />
      <circle cx="605" cy="410" r="50" fill="#151515" />
      <circle cx="605" cy="410" r="31" fill="#c9c9c9" />
      <circle cx="605" cy="410" r="12" fill="#d4a72c" />
      <circle cx="210" cy="410" r="50" fill="#151515" />
      <circle cx="210" cy="410" r="31" fill="#c9c9c9" />
      <circle cx="210" cy="410" r="12" fill="#d4a72c" />
    </svg>
  )
}