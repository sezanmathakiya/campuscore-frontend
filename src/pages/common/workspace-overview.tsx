import {
  ArrowRight,
  Layers,
  Palette,
  MonitorSmartphone,
  Code2,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { branding } from '@/config/branding'
import { useTheme } from '@/hooks/use-theme'

interface WorkspaceOverviewProps {
  onOpenAppearance: () => void
}

export function WorkspaceOverview({
  onOpenAppearance,
}: WorkspaceOverviewProps) {
  const { resolvedTheme } = useTheme()

  const details = [
    {
      label: 'Application version',
      value: `v${branding.version}`,
      icon: Code2,
    },
    {
      label: 'Active appearance',
      value: resolvedTheme,
      icon: Palette,
    },
    {
      label: 'Layout',
      value: 'Responsive',
      icon: MonitorSmartphone,
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Workspace / Overview
        </p>

        <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
          Welcome to {branding.name}
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Unified college management and academic operations.
        </p>
      </div>

      <section className="rounded-xl border border-border bg-card p-5 shadow-sm sm:p-8">
        <div className="flex size-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
          <Layers className="size-6" aria-hidden="true" />
        </div>

        <h2 className="mt-5 text-xl font-semibold tracking-tight">
          Application foundation
        </h2>

        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
          This development workspace provides the shared layout,
          branding and appearance controls for CampusCore.
          Academic modules will be connected in subsequent
          development phases.
        </p>

        <Button
          type="button"
          className="mt-5"
          onClick={onOpenAppearance}
        >
          Customize appearance
          <ArrowRight aria-hidden="true" />
        </Button>
      </section>

      <section
        aria-label="Application information"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
      >
        {details.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="rounded-xl border border-border bg-card p-5 shadow-sm"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground">
                {label}
              </p>

              <Icon
                className="size-4 text-muted-foreground"
                aria-hidden="true"
              />
            </div>

            <p className="mt-3 text-xl font-semibold capitalize tracking-tight">
              {value}
            </p>
          </div>
        ))}
      </section>
    </div>
  )
}