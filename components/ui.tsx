import { WhatsAppIcon } from "./icons"
import { waUrl } from "@/lib/site"

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = false,
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  center?: boolean
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow ? (
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#d4a72c]">{eyebrow}</p>
      ) : null}
      <h2 className="font-heading text-3xl font-extrabold leading-tight text-[#111111] sm:text-4xl">
        {title}
      </h2>
      {subtitle ? <p className="mt-3 text-base text-neutral-600 sm:text-lg">{subtitle}</p> : null}
    </div>
  )
}

export function WaButton({
  message,
  label = "Chat via WhatsApp",
  className = "",
  block = false,
}: {
  message?: string
  label?: string
  className?: string
  block?: boolean
}) {
  return (
    <a
      href={waUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      data-ev="whatsapp_click"
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#25d366] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1fb959] ${block ? "w-full" : ""} ${className}`}
    >
      <WhatsAppIcon className="h-4.5 w-4.5" />
      {label}
    </a>
  )
}