import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'

import { X } from 'lucide-react'

import { Footer } from '@/components/common/footer'
import { Button } from '@/components/ui/button'

import { AppHeader } from './app-header'
import {
  AppSidebar,
  type WorkspaceView,
} from './app-sidebar'

interface AppLayoutProps {
  title: string
  activeView: WorkspaceView
  onNavigate: (view: WorkspaceView) => void
  children: ReactNode
}

export function AppLayout({
  title,
  activeView,
  onNavigate,
  children,
}: AppLayoutProps) {
  const [collapsed, setCollapsed] = useState(
    () => window.matchMedia('(max-width: 1279px)').matches,
  )

  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)')

    const handleResize = () => {
      if (media.matches) {
        dialogRef.current?.close()
      }
    }

    media.addEventListener('change', handleResize)

    return () => {
      media.removeEventListener('change', handleResize)
    }
  }, [])

  const navigateMobile = (view: WorkspaceView) => {
    dialogRef.current?.close()
    onNavigate(view)
  }

  return (
    <div className="flex min-h-dvh bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-card focus:p-3"
      >
        Skip to content
      </a>

      <div className="sticky top-0 hidden h-dvh shrink-0 md:block">
        <AppSidebar
          collapsed={collapsed}
          activeView={activeView}
          onNavigate={onNavigate}
        />
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Mobile navigation"
        className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-[var(--sidebar-width)] max-w-[90vw] border-0 bg-sidebar p-0 text-sidebar-foreground backdrop:bg-black/50"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            dialogRef.current?.close()
          }
        }}
      >
        <div className="relative h-full">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="absolute right-2 top-2 z-10 text-white hover:bg-sidebar-accent hover:text-white"
            aria-label="Close navigation"
            onClick={() => dialogRef.current?.close()}
          >
            <X aria-hidden="true" />
          </Button>

          <AppSidebar
            activeView={activeView}
            onNavigate={navigateMobile}
          />
        </div>
      </dialog>

      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader
          title={title}
          collapsed={collapsed}
          onToggleSidebar={() =>
            setCollapsed((value) => !value)
          }
          onOpenMobileSidebar={() =>
            dialogRef.current?.showModal()
          }
        />

        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto w-full max-w-[1600px] flex-1 p-4 sm:p-6 lg:p-8"
        >
          {children}
        </main>

        <Footer />
      </div>
    </div>
  )
}