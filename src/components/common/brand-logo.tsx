import { GraduationCap } from 'lucide-react'

import { branding } from '@/config/branding'
import { cn } from '@/lib/utils'

interface BrandLogoProps {
  className?: string
  compact?: boolean
}

export function BrandLogo({
  className,
  compact = false,
}: BrandLogoProps) {
  return (
    <div
      className={cn(
        'flex min-w-0 items-center gap-3',
        className,
      )}
      aria-label={branding.name}
    >
      <div
        className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground"
        aria-hidden="true"
      >
        <GraduationCap className="size-6" strokeWidth={1.8} />
      </div>

      {!compact && (
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold tracking-tight">
            {branding.name}
          </div>

          <div className="text-xs text-muted-foreground">
            {branding.tagline}
          </div>
        </div>
      )}
    </div>
  )
}