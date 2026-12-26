import React, { useCallback, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import type { EngageColorMode } from '@gamiflow/engage-core'
import type { PlayerViewportProfile } from '@gamiflow/engage-player'
import {
  ShowcasePreviewShell,
  type ShowcaseRuntimeSnapshot,
} from '@/features/engage/player/ShowcasePreviewShell'

export interface MountShowcaseOptions {
  readonly demoId: string
  readonly catalogId: string
}

interface HostCommandMessage {
  type?: unknown
  demoId?: unknown
  cmd?: unknown
  presetId?: unknown
  colorMode?: unknown
  viewportProfile?: unknown
  luckOutcomeMode?: unknown
}

function readInitialQueryParams(): {
  presetId: string | null
  colorMode: EngageColorMode | null
  viewportProfile: PlayerViewportProfile
} {
  try {
    const params = new URLSearchParams(window.location.search)
    const presetId = params.get('preset')
    const mode = params.get('mode')
    const vp = params.get('viewport')
    return {
      presetId: presetId && presetId.trim().length > 0 ? presetId.trim() : null,
      colorMode: mode === 'light' || mode === 'dark' ? mode : null,
      viewportProfile: vp === 'desktop' || vp === 'embed' ? vp : 'mobile',
    }
  } catch {
    return { presetId: null, colorMode: null, viewportProfile: 'mobile' }
  }
}

function ShowcaseIframeHost({ demoId, catalogId }: MountShowcaseOptions) {
  const initial = readInitialQueryParams()
  const [presetId, setPresetId] = useState<string | null>(initial.presetId)
  const [colorMode, setColorMode] = useState<EngageColorMode | null>(initial.colorMode)
  const [viewportProfile, setViewportProfile] = useState<PlayerViewportProfile>(
    initial.viewportProfile
  )
  const [luckOutcomeMode, setLuckOutcomeMode] = useState<'win' | 'no_win' | 'weighted'>('win')
  const [restartNonce, setRestartNonce] = useState(0)

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return
      const data = event.data as HostCommandMessage | null
      if (!data || typeof data !== 'object' || data.type !== 'gf-demo-cmd') return
      if (data.demoId !== demoId) return

      if (data.cmd === 'set-preset' && typeof data.presetId === 'string') {
        setPresetId(data.presetId)
        // Reset explicit colorMode override so preset's authentic preferred mode applies
        setColorMode(null)
      } else if (
        data.cmd === 'set-color-mode' &&
        (data.colorMode === 'light' || data.colorMode === 'dark')
      ) {
        setColorMode(data.colorMode)
      } else if (
        data.cmd === 'set-viewport' &&
        (data.viewportProfile === 'mobile' ||
          data.viewportProfile === 'desktop' ||
          data.viewportProfile === 'embed')
      ) {
        setViewportProfile(data.viewportProfile)
      } else if (
        data.cmd === 'set-luck-outcome' &&
        (data.luckOutcomeMode === 'win' ||
          data.luckOutcomeMode === 'no_win' ||
          data.luckOutcomeMode === 'weighted')
      ) {
        setLuckOutcomeMode(data.luckOutcomeMode)
      } else if (data.cmd === 'restart') {
        setRestartNonce((n) => n + 1)
      }
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [demoId])

  const handleStateChange = useCallback(
    (snapshot: ShowcaseRuntimeSnapshot) => {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage(
          {
            type: 'gf-demo-state',
            demoId,
            snapshot,
          },
          window.location.origin
        )
      }
    },
    [demoId]
  )

  return (
    <div className="h-dvh w-full overflow-hidden">
      <ShowcasePreviewShell
        catalogId={catalogId}
        presetId={presetId}
        colorMode={colorMode}
        viewportProfile={viewportProfile}
        luckOutcomeMode={luckOutcomeMode}
        restartNonce={restartNonce}
        contained={true}
        onStateChange={handleStateChange}
      />
    </div>
  )
}

export function mountShowcaseEntry(options: MountShowcaseOptions) {
  const rootEl = document.getElementById('root')
  if (rootEl) {
    createRoot(rootEl).render(<ShowcaseIframeHost {...options} />)
  }
}
