import {
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { ThemeSwitcher } from '@/components/common/theme-switcher'

interface AppHeaderProps {
  title: string
  collapsed: boolean
  onToggleSidebar: () => void
  onOpenMobileSidebar: () => void
}

export function AppHeader({
  title,
  collapsed,
  onToggleSidebar,
  onOpenMobileSidebar,
}: AppHeaderProps) {
  const SidebarIcon = collapsed
    ? PanelLeftOpen
    : PanelLeftClose

  return (
    <header className="sticky top-0 z-20 flex h-[var(--header-height)] shrink-0 items-center justify-between gap-3 border-b border-border bg-card px-4 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label="Open navigation"
          onClick={onOpenMobileSidebar}
        >
          <Menu aria-hidden="true" />
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="hidden md:inline-flex"
          aria-label={
            collapsed
              ? 'Expand sidebar'
              : 'Collapse sidebar'
          }
          aria-expanded={!collapsed}
          onClick={onToggleSidebar}
        >
          <SidebarIcon aria-hidden="true" />
        </Button>

        <span className="truncate text-sm font-semibold">
          {title}
        </span>
      </div>

      <ThemeSwitcher />
    </header>
  )
}