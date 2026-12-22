import {
  Building2,
  LayoutDashboard,
  Settings,
} from 'lucide-react'

import { BrandLogo } from '@/components/common/brand-logo'
import { branding } from '@/config/branding'
import { cn } from '@/lib/utils'

export type WorkspaceView = 'overview' | 'appearance'

interface AppSidebarProps {
  collapsed?: boolean
  activeView: WorkspaceView
  onNavigate: (view: WorkspaceView) => void
}

const navigation = [
  {
    id: 'overview',
    label: 'Overview',
    icon: LayoutDashboard,
  },
  {
    id: 'appearance',
    label: 'Appearance',
    icon: Settings,
  },
] as const

export function AppSidebar({
  collapsed = false,
  activeView,
  onNavigate,
}: AppSidebarProps) {
  return (
    <aside
      className={cn(
        'flex h-full min-h-0 flex-col overflow-y-auto border-r border-sidebar-border bg-sidebar text-sidebar-foreground',
        collapsed
          ? 'w-[var(--sidebar-collapsed-width)]'
          : 'w-[var(--sidebar-width)]',
      )}
    >
      <div className="flex h-16 shrink-0 items-center border-b border-sidebar-border px-4">
        <BrandLogo
          compact={collapsed}
          className="text-white"
        />
      </div>

      <div className="p-3">
        <div
          className={cn(
            'flex items-center gap-3 rounded-lg border border-sidebar-border bg-sidebar-accent p-3',
            collapsed && 'justify-center px-0',
          )}
          title="Campus workspace"
        >
          <Building2
            className="size-5 shrink-0 text-blue-300"
            aria-hidden="true"
          />

          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-white">
                Campus workspace
              </p>
              <p className="mt-1 text-[11px] text-slate-400">
                Development
              </p>
            </div>
          )}
        </div>
      </div>

      <nav
        aria-label="Workspace navigation"
        className="flex-1 space-y-1 px-3 py-3"
      >
        {!collapsed && (
          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-widest text-slate-400">
            Workspace
          </p>
        )}

        {navigation.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            title={label}
            aria-label={label}
            aria-current={
              activeView === id ? 'page' : undefined
            }
            onClick={() => onNavigate(id)}
            className={cn(
              'flex min-h-10 w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-medium transition-colors',
              collapsed && 'justify-center px-0',
              activeView === id
                ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                : 'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
            )}
          >
            <Icon
              className="size-[18px] shrink-0"
              aria-hidden="true"
            />

            {!collapsed && <span>{label}</span>}
          </button>
        ))}
      </nav>

      {!collapsed && (
        <div className="border-t border-sidebar-border p-4 text-xs text-slate-400">
          {branding.name} v{branding.version}
        </div>
      )}
    </aside>
  )
}