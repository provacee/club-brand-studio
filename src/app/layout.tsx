import type { Metadata } from "next"
import localFont from "next/font/local"
import "./globals.css"

const fontHeading = localFont({
  src: [
    { path: "../../public/brand/fonts/Escapulada.ttf", weight: "400", style: "normal" },
  ],
  variable: "--font-heading",
  display: "swap",
})

const fontHeadingInline = localFont({
  src: [
    { path: "../../public/brand/fonts/EscapuladaInline.ttf", weight: "400", style: "normal" },
  ],
  variable: "--font-heading-inline",
  display: "swap",
})

const fontBody = localFont({
  src: [
    { path: "../../public/brand/fonts/GeneralSans-Regular.ttf",  weight: "400", style: "normal" },
    { path: "../../public/brand/fonts/GeneralSans-Medium.otf",   weight: "500", style: "normal" },
    { path: "../../public/brand/fonts/GeneralSans-Semibold.otf", weight: "600", style: "normal" },
    { path: "../../public/brand/fonts/GeneralSans-Bold.otf",     weight: "700", style: "normal" },
  ],
  variable: "--font-body",
  display: "swap",
})

export const metadata: Metadata = {
  title: "CE Europa · Estudi de disseny",
  description: "Eina de comunicació visual del Club Esportiu Europa",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ca"
      className={`${fontHeading.variable} ${fontHeadingInline.variable} ${fontBody.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-gray-50 text-gray-900">{children}</body>
    </html>
  )
}
