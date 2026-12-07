import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-BGJ90fIb.js";import{a as r,i}from"./iframe-Bi7qnuE_.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{B as o,T as s,V as c,t as l}from"./hooks-Bw5-EmDM.js";import{n as u,t as d}from"./styling-gIgWpKuq.js";import{r as f,t as p}from"./icon-LW6yb8Dz.js";import{n as m,t as h}from"./button-CKhrCSda.js";import{s as g,t as _}from"./popper-C83Y65HI.js";import{n as v,t as y}from"./fab-button-mmFOajQX.js";import{i as b,n as x,t as S}from"./menu-oO1IpDUc.js";var C,w,T;function E(){return(E=e((()=>{C=n(),h(),y(),p(),S(),_(),c(),d(),l(),w=a(),T=o(function({ref:e,id:t,menuLabel:n,menu:r,actions:i=[],layout:a=`web`,closeLabel:o=`Close menu`,placement:c=`top-end`,open:l,onToggle:d=()=>{},variant:p=`primary-container`,size:h=`sm`,disabled:_=!1,className:y=``,children:x=(0,w.jsx)(f,{name:`add`}),...S},{expose:T}){let E=(0,C.useRef)(null),D=(0,C.useRef)(null),O=(0,C.useRef)(null),[k,A]=(0,C.useState)(null),[j,M]=(0,C.useState)(l??!1),[N,P]=(0,C.useState)(0),[F,I]=(0,C.useState)(`ltr`),L=s(t,`m3-fab-menu`),R=L+`-menu`,z=!_&&j,B=a===`compact`,V=p.startsWith(`secondary`)?`secondary`:p.startsWith(`tertiary`)?`tertiary`:`primary`;T({get el(){return E.current?.el??null},click:()=>E.current?.click(),focus:()=>E.current?.focus(),blur:()=>E.current?.blur()}),(0,C.useEffect)(()=>{l!==void 0&&M(l)},[l]),(0,C.useLayoutEffect)(()=>{if(!B||!k||!z)return;let e=()=>{P(Math.max(0,Math.floor(k.getBoundingClientRect().top-16))),I(getComputedStyle(k).direction===`rtl`?`rtl`:`ltr`)};return e(),window.addEventListener(`resize`,e),window.addEventListener(`scroll`,e,!0),()=>{window.removeEventListener(`resize`,e),window.removeEventListener(`scroll`,e,!0)}},[B,k,z]);let H=(0,C.useCallback)(e=>{E.current=e;let t=e?.el;A(t instanceof HTMLButtonElement?t:null)},[]),U=e=>{M(e),d(e)},W=()=>{O.current?.el?.contains(document.activeElement)&&requestAnimationFrame(()=>E.current?.focus())};return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(v,{ref:H,id:L,variant:p,size:h,disabled:_,"aria-label":n,"aria-haspopup":B?void 0:`menu`,"aria-expanded":z,"aria-controls":R,"aria-hidden":B&&z?!0:void 0,tabIndex:B&&z?-1:void 0,className:u([y,{"m3-fab-menu__anchor":B,"m3-fab-menu__anchor_open":B&&z}]),...S,children:x}),B?(0,w.jsxs)(g,{ref:O,id:R,target:k,shown:z,disabled:_,targetTriggers:[`click`],placement:F===`rtl`?`top-start`:`top-end`,offsetMainAxis:-56,className:u({"m3-fab-menu":!0,"m3-fab-menu_secondary":V===`secondary`,"m3-fab-menu_tertiary":V===`tertiary`,"m3-fab-menu_md":h===`md`,"m3-fab-menu_lg":h===`lg`}),style:{"--m3-fab-menu-available":`${N}px`,direction:F},role:`group`,"aria-label":n,hideOnMissClick:!0,onToggle:e=>{U(e),e&&requestAnimationFrame(()=>D.current?.focus())},onHide:W,children:[(0,w.jsx)(v,{ref:D,variant:V,"aria-label":o,"aria-expanded":z,"aria-controls":R,className:`m3-fab-menu__close`,onClick:()=>U(!1),children:(0,w.jsx)(f,{name:`close`})}),(0,w.jsx)(`div`,{className:`m3-fab-menu__actions`,children:i.map((e,t)=>(0,w.jsxs)(m,{size:`md`,className:`m3-fab-menu__action`,disabled:e.disabled,"aria-label":e.label,style:{"--m3-fab-menu-order":i.length-t-1,"--m3-fab-menu-exit-order":t},onClick:()=>{e.onSelect?.(),U(!1)},children:[e.icon&&(0,w.jsx)(f,{name:e.icon}),e.label]},t))})]}):(0,w.jsx)(b,{id:R,target:k,shown:z,disabled:_,placement:c,offsetMainAxis:4,onToggle:U,children:typeof r==`function`?r({close:()=>U(!1)}):r})]})})})))()}function D(){return(D=e((()=>{E()})))()}var O=t({BelowFab:()=>I,CompactLarge:()=>B,CompactOpen:()=>R,CompactRtl:()=>V,CompactSixActions:()=>z,CompactTwoActions:()=>L,Open:()=>P,SixActions:()=>F,TwoActions:()=>N,__namedExportsOrder:()=>H,default:()=>j}),k,A,j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{D(),p(),S(),i(),k=a(),A={"en-US":{label:`Create content`,close:`Close menu`,document:`New document`,folder:`New folder`,note:`New note`,board:`New board`,project:`New project`,template:`From template`},"ru-RU":{label:`Создать содержимое`,close:`Закрыть меню`,document:`Новый документ`,folder:`Новая папка`,note:`Новая заметка`,board:`Новая доска`,project:`Новый проект`,template:`По шаблону`}},j={title:`Components/M3FabMenu`,component:T,argTypes:{variant:{control:`select`,options:[`primary`,`primary-container`,`secondary`,`secondary-container`,`tertiary`,`tertiary-container`]},size:{control:`select`,options:[`sm`,`md`,`lg`]},placement:{control:`select`,options:[`top-end`,`bottom-start`,`bottom-end`]},layout:{control:`select`,options:[`web`,`compact`]},menu:{control:!1},actions:{control:!1},open:{control:!1},onToggle:{control:!1}},args:{variant:`primary-container`,size:`sm`,placement:`top-end`,menuLabel:`Create content`,menu:null},render:(e,{globals:t})=>{let n=r(t.locale,A),i=({close:e})=>(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(x,{onClick:e,children:n.document}),(0,k.jsx)(x,{onClick:e,children:n.folder})]}),a={...e,menuLabel:n.label,menu:i};return(0,k.jsx)(`div`,{className:`p-8`,style:{minHeight:280,display:`flex`,alignItems:`end`},children:(0,k.jsx)(T,{...a,children:(0,k.jsx)(f,{name:`add`})})})},parameters:{layout:`centered`}},M=(e,t=`ltr`)=>function(n,{globals:i}){let a=r(i.locale,A),o=[{label:a.document,icon:`note_add`},{label:a.folder,icon:`create_new_folder`},{label:a.note,icon:`edit_note`},{label:a.board,icon:`dashboard`},{label:a.project,icon:`work`},{label:a.template,icon:`file_copy`}].slice(0,e),s={...n,menuLabel:a.label,closeLabel:a.close,actions:o};return(0,k.jsx)(`div`,{dir:t,className:`p-8`,style:{minHeight:`min(${e===6?520:320}px, calc(100vh - 32px))`,display:`flex`,alignItems:`end`},children:(0,k.jsx)(T,{...s,children:(0,k.jsx)(f,{name:`add`})})})},N={},P={args:{open:!0}},F={render:(e,{globals:t})=>{let n=r(t.locale,A),i=({close:e})=>(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(x,{onClick:e,children:n.document}),(0,k.jsx)(x,{onClick:e,children:n.folder}),(0,k.jsx)(x,{onClick:e,children:n.note}),(0,k.jsx)(x,{onClick:e,children:n.board}),(0,k.jsx)(x,{onClick:e,children:n.project}),(0,k.jsx)(x,{onClick:e,children:n.template})]}),a={...e,menuLabel:n.label,menu:i};return(0,k.jsx)(`div`,{className:`p-8`,style:{minHeight:400,display:`flex`,alignItems:`end`},children:(0,k.jsx)(T,{...a,children:(0,k.jsx)(f,{name:`add`})})})}},I={args:{placement:`bottom-start`}},L={args:{layout:`compact`},render:M(2)},R={args:{layout:`compact`,open:!0},render:M(2)},z={args:{layout:`compact`},render:M(6)},B={args:{layout:`compact`,size:`lg`,open:!0},render:M(6)},V={args:{layout:`compact`,open:!0},render:M(2,`rtl`)},H=[`TwoActions`,`Open`,`SixActions`,`BelowFab`,`CompactTwoActions`,`CompactOpen`,`CompactSixActions`,`CompactLarge`,`CompactRtl`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    open: true
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: (args, {
    globals
  }) => {
    const text = localize(globals.locale, messages);
    const menu = ({
      close
    }: {
      close: () => void;
    }) => <>
      <M3MenuItem onClick={close}>{text.document}</M3MenuItem>
      <M3MenuItem onClick={close}>{text.folder}</M3MenuItem>
      <M3MenuItem onClick={close}>{text.note}</M3MenuItem>
      <M3MenuItem onClick={close}>{text.board}</M3MenuItem>
      <M3MenuItem onClick={close}>{text.project}</M3MenuItem>
      <M3MenuItem onClick={close}>{text.template}</M3MenuItem>
    </>;
    const props = {
      ...args,
      menuLabel: text.label,
      menu
    };
    return <div className="p-8" style={{
      minHeight: 400,
      display: 'flex',
      alignItems: 'end'
    }}>
      <M3FabMenu {...props}>
        <M3Icon name="add" />
      </M3FabMenu>
    </div>;
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    placement: 'bottom-start'
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'compact'
  },
  render: renderCompact(2)
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'compact',
    open: true
  },
  render: renderCompact(2)
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'compact'
  },
  render: renderCompact(6)
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'compact',
    size: 'lg',
    open: true
  },
  render: renderCompact(6)
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'compact',
    open: true
  },
  render: renderCompact(2, 'rtl')
}`,...V.parameters?.docs?.source}}}})))()}export{U as i,O as n,N as r,L as t};