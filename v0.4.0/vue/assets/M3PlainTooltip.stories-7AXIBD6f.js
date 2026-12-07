import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{a as n,i as r}from"./iframe-snjZrOQZ.js";import{n as i,t as a}from"./icon-BT4O070x.js";import{n as o,t as s}from"./button-BIIw4JNC.js";import{r as c,t as l}from"./plain-tooltip-BMWynZpv.js";var u=t({Basic:()=>h,__namedExportsOrder:()=>g,default:()=>m}),d,f,p,m,h,g;function _(){return(_=e((()=>{s(),a(),l(),r(),{expect:d,userEvent:f,within:p}=__STORYBOOK_MODULE_TEST__,m={title:`Components/M3PlainTooltip`,parameters:{layout:`centered`}},h={render:(e,{globals:t})=>({components:{M3Button:o,M3Icon:i},directives:{m3PlainTooltip:c},setup(){return{text:n(t.locale,{"en-US":{trigger:`Settings`,tooltip:`Change your preferences`},"ru-RU":{trigger:`Настройки`,tooltip:`Изменить параметры`}})}},template:`
        <M3Button
            v-m3-plain-tooltip="text.tooltip"
            :aria-label="text.trigger"
            appearance="tonal"
            width="medium"
        >
            <M3Icon name="settings" />
        </M3Button>
    `}),play:async({canvasElement:e})=>{await f.hover(p(e).getByRole(`button`)),await d(await p(document.body).findByRole(`tooltip`)).toHaveClass(`m3-popper_shown`)}},g=[`Basic`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: (_args, {
    globals
  }) => ({
    components: {
      M3Button,
      M3Icon
    },
    directives: {
      m3PlainTooltip: vM3PlainTooltip
    },
    setup() {
      const text = localize(globals.locale, {
        'en-US': {
          trigger: 'Settings',
          tooltip: 'Change your preferences'
        },
        'ru-RU': {
          trigger: 'Настройки',
          tooltip: 'Изменить параметры'
        }
      });
      return {
        text
      };
    },
    template: \`
        <M3Button
            v-m3-plain-tooltip="text.tooltip"
            :aria-label="text.trigger"
            appearance="tonal"
            width="medium"
        >
            <M3Icon name="settings" />
        </M3Button>
    \`
  }),
  play: async ({
    canvasElement
  }) => {
    await userEvent.hover(within(canvasElement).getByRole('button'));
    await expect(await within(document.body).findByRole('tooltip')).toHaveClass('m3-popper_shown');
  }
}`,...h.parameters?.docs?.source}}}})))()}export{u as n,_ as r,h as t};