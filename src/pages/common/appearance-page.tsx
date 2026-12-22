import {
  Check,
  Monitor,
  Moon,
  Sun,
} from 'lucide-react'

import { useTheme } from '@/hooks/use-theme'
import { cn } from '@/lib/utils'

const options = [
  {
    value: 'light',
    label: 'Light',
    description: 'A clean and bright workspace.',
    icon: Sun,
  },
  {
    value: 'dark',
    label: 'Dark',
    description: 'A low-light workspace appearance.',
    icon: Moon,
  },
  {
    value: 'system',
    label: 'System',
    description: 'Follow your device appearance.',
    icon: Monitor,
  },
] as const

export function AppearancePage() {
  const { theme, resolvedTheme, setTheme } = useTheme()

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Workspace / Appearance
        </p>

        <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
          Appearance
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Personalize your CampusCore workspace.
        </p>
      </div>

      <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
        <h2 className="text-base font-semibold">
          Interface theme
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Select your preferred appearance.
        </p>

        <div
          role="group"
          aria-label="Interface theme"
          className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3"
        >
          {options.map(({ value, label, description, icon: Icon }) => (
            <button
              key={value}
              type="button"
              aria-pressed={theme === value}
              onClick={() => setTheme(value)}
              className={cn(
                'relative rounded-xl border p-5 text-left transition-colors',
                theme === value
                  ? 'border-ring bg-accent'
                  : 'border-border hover:bg-muted',
              )}
            >
              <Icon
                className="size-6 text-muted-foreground"
                aria-hidden="true"
              />

              {theme === value && (
                <Check
                  className="absolute right-4 top-4 size-5 text-accent-foreground"
                  aria-hidden="true"
                />
              )}

              <span className="mt-4 block text-sm font-semibold">
                {label}
              </span>

              <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                {description}
              </span>
            </button>
          ))}
        </div>

        <div
          aria-live="polite"
          className="mt-6 flex flex-wrap items-center gap-2 border-t border-border pt-4 text-sm"
        >
          <span className="text-muted-foreground">
            Active appearance:
          </span>

          <span className="font-medium capitalize">
            {resolvedTheme}
          </span>
        </div>
      </section>
    </div>
  )
}