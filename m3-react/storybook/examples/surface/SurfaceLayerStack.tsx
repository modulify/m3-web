import type { FC } from 'react'
import type { SnackbarHostMethods } from '@/components/snackbar'
import type { StorybookLocale } from '../../i18n'

import { useCallback, useRef, useState } from 'react'

import { M3Button } from '@/components/button'
import { M3Menu, M3MenuItem } from '@/components/menu'
import { M3SnackbarHost } from '@/components/snackbar'
import { M3Surface } from '@/components/surface'

const copy = {
  'en-US': {
    title: 'UI layer stack',
    description: 'Open a dialog, then its menu, snackbar, and nested dialog. Escape closes the top interaction first.',
    open: 'Open first dialog',
    first: 'First dialog',
    firstDescription: 'The menu, snackbar, and next dialog each occupy a separate layer above this surface.',
    second: 'Second dialog',
    secondDescription: 'This dialog appears above the first one.',
    menu: 'Open menu',
    menuAction: 'Show confirmation',
    snackbar: 'Show snackbar',
    snackbarMessage: 'Saved in the first dialog',
    next: 'Open second dialog',
    close: 'Close',
  },
  'ru-RU': {
    title: 'Стек слоёв интерфейса',
    description: 'Откройте диалог, затем его меню, snackbar и вложенный диалог. Escape закрывает верхнее взаимодействие первым.',
    open: 'Открыть первый диалог',
    first: 'Первый диалог',
    firstDescription: 'Меню, snackbar и следующий диалог располагаются каждый на отдельном слое поверх этой поверхности.',
    second: 'Второй диалог',
    secondDescription: 'Этот диалог расположен поверх первого.',
    menu: 'Открыть меню',
    menuAction: 'Показать подтверждение',
    snackbar: 'Показать snackbar',
    snackbarMessage: 'Сохранено в первом диалоге',
    next: 'Открыть второй диалог',
    close: 'Закрыть',
  },
}

const SurfaceLayerStack: FC<{ locale: StorybookLocale }> = ({ locale }) => {
  const text = copy[locale]
  const [first, setFirst] = useState(false)
  const [second, setSecond] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuTarget, setMenuTarget] = useState<HTMLElement | null>(null)
  const snackbar = useRef<SnackbarHostMethods | null>(null)

  const bindMenuTarget = useCallback((element: HTMLElement) => {
    setMenuTarget(element)
    return () => setMenuTarget(current => current === element ? null : current)
  }, [])

  const showSnackbar = () => {
    void snackbar.current?.show({ message: text.snackbarMessage, duration: null })
  }

  const closeFirst = () => {
    setMenuOpen(false)
    setSecond(false)
    setFirst(false)
    snackbar.current?.dismiss()
  }

  return (
    <main className="surface-layer-stack">
      <div className="surface-layer-stack__intro">
        <h1>{text.title}</h1>
        <p>{text.description}</p>
        <M3Button onClick={() => setFirst(true)}>{text.open}</M3Button>
      </div>

      <M3SnackbarHost ref={snackbar} />

      <M3Surface
        mode="modal"
        shown={first}
        anchor="center"
        fillWidth={false}
        fillHeight={false}
        width={440}
        maxWidth="calc(100vw - 48px)"
        insetTop={24}
        insetBottom={24}
        rounding={28}
        variant="surface-container-high"
        onToggle={shown => { if (!shown) closeFirst() }}
      >
        <div className="surface-layer-stack__dialog">
          <h2>{text.first}</h2>
          <p>{text.firstDescription}</p>

          <div className="surface-layer-stack__controls">
            <M3Button
              effects={[bindMenuTarget]}
              appearance="tonal"
              aria-haspopup="menu"
              aria-expanded={menuOpen}
            >
              {text.menu}
            </M3Button>

            <M3Menu
              target={menuTarget}
              shown={menuOpen}
              placement="bottom-start"
              offsetMainAxis={8}
              onToggle={setMenuOpen}
            >
              <M3MenuItem onClick={() => {
                setMenuOpen(false)
                showSnackbar()
              }}
              >
                {text.menuAction}
              </M3MenuItem>
            </M3Menu>

            <M3Button appearance="outlined" onClick={showSnackbar}>{text.snackbar}</M3Button>
            <M3Button appearance="tonal" onClick={() => setSecond(true)}>{text.next}</M3Button>
          </div>

          <div className="surface-layer-stack__actions">
            <M3Button appearance="text" onClick={closeFirst}>{text.close}</M3Button>
          </div>
        </div>
      </M3Surface>

      <M3Surface
        mode="modal"
        shown={second}
        anchor="center"
        fillWidth={false}
        fillHeight={false}
        width={320}
        maxWidth="calc(100vw - 48px)"
        insetTop={24}
        insetBottom={24}
        rounding={28}
        variant="surface-container-high"
        onToggle={setSecond}
      >
        <div className="surface-layer-stack__dialog">
          <h2>{text.second}</h2>
          <p>{text.secondDescription}</p>
          <div className="surface-layer-stack__actions">
            <M3Button appearance="text" onClick={() => setSecond(false)}>{text.close}</M3Button>
          </div>
        </div>
      </M3Surface>
    </main>
  )
}

export default SurfaceLayerStack
