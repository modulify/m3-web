import type { FC } from 'react'

import type { StorybookLocale } from '../../i18n'

import { useState } from 'react'

import { M3Button } from '@/components/button'
import { M3Surface, M3SurfacePanel } from '@/components/surface'

import { localize } from '../../i18n'

const SurfaceWorkspaceDialog: FC<{ locale: StorybookLocale }> = ({ locale }) => {
  const text = localize(locale, {
    'en-US': {
      activity: 'Activity',
      archive: 'Archive',
      archiveProject: 'Archive project',
      cancel: 'Cancel',
      cards: ['Roadmap', 'Assets', 'Owners'],
      cardText: 'Supporting surface inside the same workspace scene.',
      decision: 'Archive this workspace?',
      decisionText: 'Archiving hides the project from active planning views but keeps its history available for reporting.',
      description: 'A blocking decision interrupts the current workspace without replacing the layout beneath it.',
      heading: 'Scenario: workspace confirmation dialog',
      overview: 'Workspace overview',
      overviewText: 'Main content remains visible under the dialog, so the user keeps the surrounding context while confirming the action.',
      retention: 'Team members will retain read access until the workspace is restored.',
      tasks: '12 tasks updated today',
    },
    'ru-RU': {
      activity: 'Активность',
      archive: 'Архивировать',
      archiveProject: 'Архивировать проект',
      cancel: 'Отмена',
      cards: ['План', 'Материалы', 'Владельцы'],
      cardText: 'Вспомогательная поверхность в том же рабочем пространстве.',
      decision: 'Архивировать рабочее пространство?',
      decisionText: 'Архивация скроет проект из активного планирования, но сохранит историю для отчётов.',
      description: 'Блокирующее решение прерывает текущую работу, не заменяя расположенный ниже интерфейс.',
      heading: 'Сценарий: диалог подтверждения',
      overview: 'Обзор рабочего пространства',
      overviewText: 'Основное содержимое остаётся видимым под диалогом, сохраняя контекст во время подтверждения.',
      retention: 'Участники сохранят доступ на чтение до восстановления рабочего пространства.',
      tasks: 'Сегодня обновлено 12 задач',
    },
  })
  const [opened, setOpened] = useState(false)

  return (
    <div className="surface-workspace-dialog">
      <M3SurfacePanel
        fillHeight={false}
        rounding={24}
        variant="surface-container"
        elevation={0}
        className="surface-workspace-dialog__topbar"
      >
        <div className="surface-workspace-dialog__topbar-content">
          <div>
            <strong>{text.heading}</strong>
            <p>{text.description}</p>
          </div>

          <M3Button onClick={() => setOpened(true)}>
            {text.archiveProject}
          </M3Button>
        </div>
      </M3SurfacePanel>

      <div className="surface-workspace-dialog__summary">
        <M3SurfacePanel rounding={20} variant="surface-container-lowest" elevation={0} className="surface-workspace-dialog__panel">
          <h3>{text.overview}</h3>
          <p>{text.overviewText}</p>
        </M3SurfacePanel>

        <M3SurfacePanel rounding={20} variant="surface-container-low" elevation={1} className="surface-workspace-dialog__panel">
          <h3>{text.activity}</h3>
          <p>{text.tasks}</p>
        </M3SurfacePanel>
      </div>

      <div className="surface-workspace-dialog__grid">
        {text.cards.map(label => (
          <M3SurfacePanel
            key={label}
            fillHeight={false}
            height={180}
            rounding={18}
            variant="surface-container-low"
            elevation={1}
            className="surface-workspace-dialog__panel"
          >
            <h3>{label}</h3>
            <p>{text.cardText}</p>
          </M3SurfacePanel>
        ))}
      </div>

      <M3Surface
        mode="modal"
        shown={opened}
        anchor="center"
        fillWidth={false}
        fillHeight={false}
        width={520}
        maxWidth="calc(100vw - 48px)"
        insetTop={24}
        insetBottom={24}
        rounding={28}
        elevation={3}
        variant="surface-container-high"
        onToggle={setOpened}
        onDismiss={() => setOpened(false)}
      >
        <div className="surface-workspace-dialog__dialog-content">
          <h3>{text.decision}</h3>
          <p>{text.decisionText}</p>

          <M3SurfacePanel
            fillHeight={false}
            height={92}
            rounding={18}
            variant="surface-container"
            elevation={0}
            className="surface-workspace-dialog__notice"
          >
            {text.retention}
          </M3SurfacePanel>

          <div className="surface-workspace-dialog__actions">
            <M3Button appearance="text" onClick={() => setOpened(false)}>
              {text.cancel}
            </M3Button>

            <M3Button appearance="filled" onClick={() => setOpened(false)}>
              {text.archive}
            </M3Button>
          </div>
        </div>
      </M3Surface>
    </div>
  )
}

export default SurfaceWorkspaceDialog
