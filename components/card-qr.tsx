'use client'

import { QRCodeSVG } from 'qrcode.react'

const vCard = [
  'BEGIN:VCARD',
  'VERSION:3.0',
  'N:Trivedi;Abhi;;;',
  'FN:Abhi Trivedi',
  'TITLE:Full-Stack Developer',
  'URL:https://portfolio.triviksolutions.com/',
  'URL:https://github.com/abhi02-tr',
  'END:VCARD',
].join('\n')

export function CardQr() {
  return (
    <figure className="mt-12 flex items-center gap-5">
      <div className="rounded-xl border border-border bg-white p-3">
        <QRCodeSVG
          value={vCard}
          size={112}
          level="M"
          fgColor="#047857"
          bgColor="#ffffff"
          title="QR code containing Abhi Trivedi's contact card"
        />
      </div>
      <figcaption className="text-sm leading-relaxed text-muted-foreground">
        <span className="block font-medium text-foreground">Scan to save my contact</span>
        Opens my details in your phone&apos;s contacts app.
      </figcaption>
    </figure>
  )
}
