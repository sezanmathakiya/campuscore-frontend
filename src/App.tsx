import { useState } from 'react'

import { AppLayout } from '@/layouts/app-layout'
import { WorkspaceOverview } from '@/pages/common/workspace-overview'
import { AppearancePage } from '@/pages/common/appearance-page'

import type { WorkspaceView } from '@/layouts/app-sidebar'

function App() {
  const [activeView, setActiveView] =
    useState<WorkspaceView>('overview')

  const title =
    activeView === 'overview'
      ? 'Overview'
      : 'Appearance'

  return (
    <AppLayout
      title={title}
      activeView={activeView}
      onNavigate={setActiveView}
    >
      {activeView === 'overview' ? (
        <WorkspaceOverview
          onOpenAppearance={() =>
            setActiveView('appearance')
          }
        />
      ) : (
        <AppearancePage />
      )}
    </AppLayout>
  )
}

export default App