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
    <figure className="flex items-center gap-3">
      <div className="rounded-lg border border-border bg-white p-2">
        <QRCodeSVG
          value={vCard}
          size={72}
          level="M"
          fgColor="#047857"
          bgColor="#ffffff"
          title="QR code containing Abhi Trivedi's contact card"
        />
      </div>
      <figcaption className="text-xs leading-relaxed text-muted-foreground">
        <span className="block text-sm font-medium text-foreground">Scan to save</span>
        Opens in your contacts app.
      </figcaption>
    </figure>
  )
}
