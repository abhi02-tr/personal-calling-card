import { ArrowUpRight, Download, Globe } from 'lucide-react'
import { CardQr } from '@/components/card-qr'

function GithubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

const links = [
  { label: 'Portfolio', value: 'portfolio.triviksolutions.com', href: 'https://portfolio.triviksolutions.com/', Icon: Globe },
  { label: 'GitHub', value: 'github.com/abhi02-tr', href: 'https://github.com/abhi02-tr', Icon: GithubMark },
]

export default function Page() {
  return (
    <main className="flex min-h-svh items-center justify-center px-4 py-8">
      <article className="w-full max-w-lg">
        <div className="mb-5 h-1 w-10 rounded-full bg-primary" />
        <p className="text-xs font-medium tracking-widest text-primary uppercase">Full-Stack Developer</p>
        <h1 className="mt-2 font-serif text-4xl leading-tight text-balance text-foreground sm:text-5xl">Abhi Trivedi</h1>
        <p className="mt-3 text-base leading-relaxed text-pretty text-foreground">
          Specializing in backend engineering, APIs, and AI-powered applications.
        </p>
        <p className="mt-2 text-sm leading-relaxed text-pretty text-muted-foreground">
          I have 3 years of overall IT experience and 2+ years of full-stack development experience. I enjoy building
          scalable applications, integrating third-party services, and solving real-world business problems. I&apos;m
          also exploring AI-powered workflows and automation to build smarter products.
        </p>

        <ul className="mt-6 grid gap-2 sm:grid-cols-2">
          {links.map(({ label, value, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-lg border border-border px-3 py-2.5 transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                <Icon className="size-4 shrink-0 text-primary group-hover:text-primary-foreground" />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-xs text-muted-foreground group-hover:text-primary-foreground/80">{label}</span>
                  <span className="truncate text-sm font-medium">{value}</span>
                </span>
                <ArrowUpRight className="size-4 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <a
            href="/abhi-trivedi.vcf"
            download="Abhi-Trivedi.vcf"
            className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            <Download className="size-4" aria-hidden="true" />
            Save contact (vCard)
          </a>
          <CardQr />
        </div>
      </article>
    </main>
  )
}
