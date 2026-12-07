import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-BGJ90fIb.js";import{a as r,i}from"./iframe-Bi7qnuE_.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{r as o,t as s}from"./icon-LW6yb8Dz.js";import{n as c,t as l}from"./button-CKhrCSda.js";import{n as u,t as d}from"./plain-tooltip-BOn5XiVe.js";var f=t({Basic:()=>y,__namedExportsOrder:()=>b,default:()=>v}),p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{p=n(),l(),s(),d(),i(),m=a(),{expect:h,userEvent:g,within:_}=__STORYBOOK_MODULE_TEST__,v={title:`Components/M3PlainTooltip`,component:u,args:{target:null,children:``},parameters:{layout:`centered`}},y={render:(e,{globals:t})=>{let n=r(t.locale,{"en-US":{trigger:`Settings`,tooltip:`Change your preferences`},"ru-RU":{trigger:`Настройки`,tooltip:`Изменить параметры`}});return(0,m.jsx)(()=>{let[e,t]=(0,p.useState)(null),r=(0,p.useCallback)(e=>{t(e?.el??null)},[]);return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(c,{ref:r,appearance:`tonal`,width:`medium`,"aria-label":n.trigger,children:(0,m.jsx)(o,{name:`settings`})}),(0,m.jsx)(u,{target:e,children:n.tooltip})]})},{})},play:async({canvasElement:e})=>{await g.hover(_(e).getByRole(`button`)),await h(await _(document.body).findByRole(`tooltip`)).toHaveClass(`m3-popper_shown`)}},b=[`Basic`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: (_args, {
    globals
  }) => {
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
    const Example = () => {
      const [target, setTarget] = useState<HTMLElement | null>(null);
      const attachTarget = useCallback((button: M3ButtonExposed | null) => {
        setTarget(button?.el ?? null);
      }, []);
      return <>
          <M3Button ref={attachTarget} appearance="tonal" width="medium" aria-label={text.trigger}>
            <M3Icon name="settings" />
          </M3Button>
          <M3PlainTooltip target={target}>{text.tooltip}</M3PlainTooltip>
        </>;
    };
    return <Example />;
  },
  play: async ({
    canvasElement
  }) => {
    await userEvent.hover(within(canvasElement).getByRole('button'));
    await expect(await within(document.body).findByRole('tooltip')).toHaveClass('m3-popper_shown');
  }
}`,...y.parameters?.docs?.source}}}})))()}export{f as n,x as r,y as t};