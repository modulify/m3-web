import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{E as t,T as n,c as r,n as i,o as a}from"./blocks-BOyOBM_I.js";import{i as o,r as s}from"./iframe-Bi7qnuE_.js";import{t as c}from"./jsx-runtime-MKhVqBIO.js";import{a as l,i as u,n as d,r as f,t as p}from"./M3RichTooltip.stories-DcMOic47.js";function m(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(a,{of:f}),`
`,(0,g.jsxs)(s,{locale:`en-US`,children:[(0,g.jsx)(n.h1,{id:`rich-tooltip`,children:`Rich tooltip`}),(0,g.jsx)(n.p,{children:`Rich tooltips provide contextual, supplementary information near a trigger element. Compared with plain tooltips, they support a slightly denser content payload while still staying lightweight and non-blocking.`}),(0,g.jsx)(n.h2,{id:`api`,children:`API`}),(0,g.jsx)(n.h3,{id:`when-to-use`,children:`When to use`}),(0,g.jsx)(n.p,{children:`Use a rich tooltip for brief supporting information, shortcuts, or action consequences that help the user decide without forcing them into a dialog. If the content becomes critical or requires interaction-heavy confirmation, move to a larger surface.`}),(0,g.jsx)(n.h3,{id:`content-limits`,children:`Content limits`}),(0,g.jsx)(n.p,{children:`Rich tooltips should stay short, contextual, and secondary:`}),(0,g.jsxs)(n.ul,{children:[`
`,(0,g.jsx)(n.li,{children:`one clear heading or intent`}),`
`,(0,g.jsx)(n.li,{children:`one compact supporting explanation`}),`
`,(0,g.jsx)(n.li,{children:`up to two brief text actions, or a shortcut hint`}),`
`]}),(0,g.jsx)(n.h3,{id:`behavior`,children:`Behavior`}),(0,g.jsxs)(n.p,{children:[`By default, a rich tooltip is transient: hover, focus, or a long touch press opens it, and leaving the target and tooltip closes it after 1.5 seconds. Set `,(0,g.jsx)(n.code,{children:`persistent`}),` for a click-open tooltip with actions; clicking elsewhere closes it. Do not use persistent tooltips on icon buttons. The default position is below and aligned to the start of its target, with an 8 dp gap; it shifts in 8 dp steps to stay on screen.`]}),(0,g.jsx)(n.h2,{id:`accessibility-semantics`,children:`Accessibility semantics`}),(0,g.jsxs)(n.ul,{children:[`
`,(0,g.jsxs)(n.li,{children:[`Link trigger and tooltip with `,(0,g.jsx)(n.code,{children:`aria-describedby`}),`.`]}),`
`,(0,g.jsx)(n.li,{children:`Keep tooltip text concise and task-relevant.`}),`
`,(0,g.jsx)(n.li,{children:`Avoid using tooltips as the only way to convey critical information.`}),`
`]}),(0,g.jsx)(n.h2,{id:`story-guide`,children:`Story guide`}),(0,g.jsxs)(n.ul,{children:[`
`,(0,g.jsx)(n.li,{children:(0,g.jsx)(n.a,{href:`?path=/story/components-m3richtooltip--action-consequence`,children:`Action consequence`})}),`
`,(0,g.jsx)(n.li,{children:(0,g.jsx)(n.a,{href:`?path=/story/components-m3richtooltip--bulk-selection`,children:`Bulk Selection`})}),`
`,(0,g.jsx)(n.li,{children:(0,g.jsx)(n.a,{href:`?path=/story/components-m3richtooltip--shortcut-hint`,children:`Shortcut Hint`})}),`
`]}),(0,g.jsx)(n.h2,{id:`demo`,children:`Demo`}),(0,g.jsx)(i,{of:p}),(0,g.jsx)(i,{of:d}),(0,g.jsx)(i,{of:u}),(0,g.jsx)(n.h2,{id:`usage-guidance`,children:`Usage guidance`}),(0,g.jsx)(n.h3,{id:`avoid-hidden-requirements`,children:`Avoid hidden requirements`}),(0,g.jsx)(n.p,{children:`If the user must know the message to complete the task safely, do not hide it behind a tooltip. Surface it directly in the layout.`}),(0,g.jsx)(n.h3,{id:`keep-interaction-lightweight`,children:`Keep interaction lightweight`}),(0,g.jsx)(n.p,{children:`Rich tooltips can contain more than plain text, but they should still feel like supplementary context, not a mini dialog.`}),(0,g.jsx)(n.h3,{id:`keep-actions-brief`,children:`Keep actions brief`}),(0,g.jsx)(n.p,{children:`Use no more than two short text buttons. Put the surrounding context in supporting text so the buttons can remain concise and stay side by side.`}),(0,g.jsx)(n.h2,{id:`content-anatomy`,children:`Content anatomy`}),(0,g.jsxs)(n.ul,{children:[`
`,(0,g.jsx)(n.li,{children:`short title or intent cue that helps users scan quickly`}),`
`,(0,g.jsx)(n.li,{children:`one supporting sentence that explains the consequence, shortcut, or background`}),`
`,(0,g.jsx)(n.li,{children:`optional trailing hint such as a keyboard shortcut or low-friction action`}),`
`]}),(0,g.jsx)(n.p,{children:`The stories in this workspace keep the payload deliberately compact so the tooltip stays tethered to the trigger instead of competing with nearby layout.`}),(0,g.jsx)(n.h2,{id:`do--dont`,children:`Do / don't`}),(0,g.jsx)(n.h3,{id:`do`,children:`Do`}),(0,g.jsxs)(n.ul,{children:[`
`,(0,g.jsx)(n.li,{children:`keep the message tightly tied to the hovered or focused trigger`}),`
`,(0,g.jsx)(n.li,{children:`prefer consequence framing for risky actions and hint framing for shortcuts`}),`
`,(0,g.jsx)(n.li,{children:`keep action labels brief and explain their context in the supporting text`}),`
`,(0,g.jsx)(n.li,{children:`keep the tooltip short enough to read without shifting task focus`}),`
`]}),(0,g.jsx)(n.h3,{id:`dont`,children:`Don’t`}),(0,g.jsxs)(n.ul,{children:[`
`,(0,g.jsx)(n.li,{children:`move essential validation, permissions, or policy copy only into a tooltip`}),`
`,(0,g.jsx)(n.li,{children:`stack multiple paragraphs or full form controls inside the surface`}),`
`,(0,g.jsx)(n.li,{children:`use a rich tooltip when the user needs blocking confirmation or multi-step input`}),`
`]}),(0,g.jsx)(n.h2,{id:`resources`,children:`Resources`}),(0,g.jsxs)(n.ul,{children:[`
`,(0,g.jsx)(n.li,{children:(0,g.jsx)(n.a,{href:`https://m3.material.io/components/tooltips/overview`,rel:`nofollow`,children:`M3 Tooltips overview`})}),`
`,(0,g.jsx)(n.li,{children:(0,g.jsx)(n.a,{href:`https://m3.material.io/components/tooltips/guidelines`,rel:`nofollow`,children:`M3 Tooltips guidelines`})}),`
`,(0,g.jsx)(n.li,{children:(0,g.jsx)(n.a,{href:`https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/`,rel:`nofollow`,children:`WAI-ARIA APG: Tooltip Pattern`})}),`
`]})]}),`
`,(0,g.jsxs)(s,{locale:`ru-RU`,children:[(0,g.jsx)(n.h1,{id:`расширенная-подсказка`,children:`Расширенная подсказка`}),(0,g.jsx)(n.p,{children:`Расширенные подсказки показывают дополнительную контекстную информацию рядом с управляющим элементом. Они содержательнее обычных tooltip, но остаются лёгкими и неблокирующими.`}),(0,g.jsx)(n.h2,{id:`api-1`,children:`API`}),(0,g.jsx)(n.h3,{id:`когда-использовать`,children:`Когда использовать`}),(0,g.jsx)(n.p,{children:`Используйте подсказку для краткой справки, сочетаний клавиш или последствий действия. Критичное содержимое и подтверждения со сложным взаимодействием лучше поместить в отдельную поверхность.`}),(0,g.jsx)(n.h3,{id:`ограничения-содержимого`,children:`Ограничения содержимого`}),(0,g.jsxs)(n.ul,{children:[`
`,(0,g.jsx)(n.li,{children:`один понятный заголовок или намерение`}),`
`,(0,g.jsx)(n.li,{children:`одно краткое объяснение`}),`
`,(0,g.jsx)(n.li,{children:`до двух коротких текстовых действий или подсказка о сочетании клавиш`}),`
`]}),(0,g.jsx)(n.h3,{id:`поведение`,children:`Поведение`}),(0,g.jsxs)(n.p,{children:[`По умолчанию расширенная подсказка временная: она открывается при наведении, фокусе или долгом нажатии и закрывается через 1,5 секунды после ухода с цели и подсказки. Для подсказки с действиями задайте `,(0,g.jsx)(n.code,{children:`persistent`}),`: она откроется по нажатию и закроется по нажатию вне её. Не используйте постоянную подсказку на иконочной кнопке. По умолчанию она расположена снизу по начальному краю цели с отступом 8 dp; при нехватке места подсказка сдвигается шагами по 8 dp.`]}),(0,g.jsx)(n.h2,{id:`доступность`,children:`Доступность`}),(0,g.jsxs)(n.ul,{children:[`
`,(0,g.jsxs)(n.li,{children:[`Свяжите триггер и подсказку через `,(0,g.jsx)(n.code,{children:`aria-describedby`}),`.`]}),`
`,(0,g.jsx)(n.li,{children:`Делайте текст кратким и относящимся к задаче.`}),`
`,(0,g.jsx)(n.li,{children:`Не используйте tooltip как единственный источник критичных сведений.`}),`
`]}),(0,g.jsx)(n.h2,{id:`примеры-в-storybook`,children:`Примеры в Storybook`}),(0,g.jsxs)(n.ul,{children:[`
`,(0,g.jsx)(n.li,{children:(0,g.jsx)(n.a,{href:`?path=/story/components-m3richtooltip--action-consequence`,children:`Последствия действия`})}),`
`,(0,g.jsx)(n.li,{children:(0,g.jsx)(n.a,{href:`?path=/story/components-m3richtooltip--bulk-selection`,children:`Множественный выбор`})}),`
`,(0,g.jsx)(n.li,{children:(0,g.jsx)(n.a,{href:`?path=/story/components-m3richtooltip--shortcut-hint`,children:`Сочетание клавиш`})}),`
`]}),(0,g.jsx)(n.h2,{id:`демонстрация`,children:`Демонстрация`}),(0,g.jsx)(i,{of:p}),(0,g.jsx)(i,{of:d}),(0,g.jsx)(i,{of:u}),(0,g.jsx)(n.h2,{id:`рекомендации`,children:`Рекомендации`}),(0,g.jsx)(n.h3,{id:`не-скрывайте-требования`,children:`Не скрывайте требования`}),(0,g.jsx)(n.p,{children:`Если сообщение необходимо для безопасного завершения задачи, покажите его непосредственно в интерфейсе.`}),(0,g.jsx)(n.h3,{id:`не-усложняйте-взаимодействие`,children:`Не усложняйте взаимодействие`}),(0,g.jsx)(n.p,{children:`Даже расширенная подсказка должна оставаться вспомогательным контекстом, а не превращаться в мини-диалог.`}),(0,g.jsx)(n.h3,{id:`короткие-подписи-действий`,children:`Короткие подписи действий`}),(0,g.jsx)(n.p,{children:`Используйте не более двух коротких текстовых кнопок. Переносите уточняющий контекст в поясняющий текст, чтобы кнопки оставались лаконичными и помещались рядом.`}),(0,g.jsx)(n.h2,{id:`структура-содержимого`,children:`Структура содержимого`}),(0,g.jsxs)(n.ul,{children:[`
`,(0,g.jsx)(n.li,{children:`короткий заголовок`}),`
`,(0,g.jsx)(n.li,{children:`одно предложение о последствиях, сочетании клавиш или контексте`}),`
`,(0,g.jsx)(n.li,{children:`необязательная завершающая подсказка или простое действие`}),`
`]}),(0,g.jsx)(n.h2,{id:`что-делать-и-чего-избегать`,children:`Что делать и чего избегать`}),(0,g.jsx)(n.h3,{id:`можно`,children:`Можно`}),(0,g.jsxs)(n.ul,{children:[`
`,(0,g.jsx)(n.li,{children:`тесно связывать сообщение с триггером`}),`
`,(0,g.jsx)(n.li,{children:`описывать последствия рискованных действий и подсказки для сочетаний клавиш`}),`
`,(0,g.jsx)(n.li,{children:`делать подписи действий короткими, а их контекст раскрывать в поясняющем тексте`}),`
`,(0,g.jsx)(n.li,{children:`сохранять текст достаточно коротким`}),`
`]}),(0,g.jsx)(n.h3,{id:`нельзя`,children:`Нельзя`}),(0,g.jsxs)(n.ul,{children:[`
`,(0,g.jsx)(n.li,{children:`прятать в tooltip обязательную валидацию, разрешения или правила`}),`
`,(0,g.jsx)(n.li,{children:`помещать в него несколько абзацев или полноценные формы`}),`
`,(0,g.jsx)(n.li,{children:`заменять им блокирующее подтверждение`}),`
`]}),(0,g.jsx)(n.h2,{id:`полезные-ссылки`,children:`Полезные ссылки`}),(0,g.jsxs)(n.ul,{children:[`
`,(0,g.jsx)(n.li,{children:(0,g.jsx)(n.a,{href:`https://m3.material.io/components/tooltips/overview`,rel:`nofollow`,children:`Обзор M3 Tooltips`})}),`
`,(0,g.jsx)(n.li,{children:(0,g.jsx)(n.a,{href:`https://m3.material.io/components/tooltips/guidelines`,rel:`nofollow`,children:`Рекомендации M3 Tooltips`})}),`
`,(0,g.jsx)(n.li,{children:(0,g.jsx)(n.a,{href:`https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/`,rel:`nofollow`,children:`WAI-ARIA APG: паттерн Tooltip`})}),`
`]})]})]})}function h(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,g.jsx)(n,{...e,children:(0,g.jsx)(m,{...e})}):m(e)}var g;function _(){return(_=e((()=>{g=c(),n(),r(),o(),l()})))()}_();export{h as default};