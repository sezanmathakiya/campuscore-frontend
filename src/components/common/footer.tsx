import { Mail, Phone } from 'lucide-react'

import { branding } from '@/config/branding'
import { cn } from '@/lib/utils'

import { BrandLogo } from './brand-logo'

const copyrightYear = new Date().getFullYear()

interface FooterProps {
  className?: string
}

export function Footer({ className }: FooterProps) {


  return (
    <footer
      className={cn(
        'mt-auto w-full border-t border-border bg-card text-card-foreground',
        className,
      )}
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 py-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <BrandLogo />

            <span className="rounded-md border border-border px-2 py-1 text-[10px] font-medium text-muted-foreground">
              v{branding.version}
            </span>
          </div>

          <div className="sm:text-right">
            <p className="text-xs text-muted-foreground">
              Designed &amp; Developed by
            </p>

            <p className="mt-1 text-sm font-semibold text-primary dark:text-blue-300">
              {branding.developer}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 border-t border-border pt-4 text-xs text-muted-foreground lg:flex-row lg:items-center lg:justify-between">
          <p>
            &copy; {copyrightYear} {branding.name} ERP
          </p>

          <address className="flex min-w-0 flex-col gap-3 not-italic sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
            <a
              href={branding.phoneHref}
              className="inline-flex w-fit items-center gap-2 transition-colors hover:text-foreground"
            >
              <Phone
                className="size-3.5 shrink-0"
                aria-hidden="true"
              />
              <span>{branding.phone}</span>
            </a>

            <a
              href={branding.emailHref}
              className="inline-flex min-w-0 items-center gap-2 transition-colors hover:text-foreground"
            >
              <Mail
                className="size-3.5 shrink-0"
                aria-hidden="true"
              />
              <span className="break-all">
                {branding.email}
              </span>
            </a>
          </address>
        </div>
      </div>
    </footer>
  )
}