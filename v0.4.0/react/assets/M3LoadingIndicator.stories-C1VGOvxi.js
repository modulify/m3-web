import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-BGJ90fIb.js";import{a as r,i}from"./iframe-Bi7qnuE_.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{B as o,N as s,V as c,t as l,z as u}from"./hooks-Bw5-EmDM.js";import{n as d,t as f}from"./styling-gIgWpKuq.js";import{n as p,t as m}from"./button-CKhrCSda.js";var h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{h=7,g=80,_=650,v=4666,y=19,b=24,x=e=>{let t=.6,n=Math.sqrt(200),r=n*Math.sqrt(1-t**2),i=Math.exp(-.6*n*e),a=r*e;return 1-i*(Math.cos(a)+Math.sin(a)*t*n/r)},S=e=>Math.min(1,Math.max(0,x(e)/x(_/1e3))),C=(e,t,n,r)=>(Math.abs(Math.cos(e)/t)**r+Math.abs(Math.sin(e)/n)**r)**(-1/r),w=(e,t)=>{switch(e){case 0:return .91+.07*Math.cos(10*t);case 1:return .91+.08*Math.cos(9*t-Math.PI/2);case 2:return .87+.12*Math.cos(5*t-Math.PI/2);case 3:return C(t,.97,.8,3.5);case 4:return .85+.14*Math.cos(8*t);case 5:return .83+.16*Math.cos(4*t);default:return C(t+Math.PI/4,.97,.67,2)}},T=e=>Number.isFinite(e)?Math.min(240,Math.max(24,e)):48,E=e=>{let t=Number.isFinite(e)?Math.max(0,e):0,n=Math.floor(t/_),r=n%h,i=(r+1)%h,a=S(t%_/1e3);return{path:`${Array.from({length:g},(e,t)=>{let n=2*Math.PI*t/g,o=y*(w(r,n)*(1-a)+w(i,n)*a),s=b+o*Math.cos(n),c=b+o*Math.sin(n);return`${t===0?`M`:`L`}${s.toFixed(3)} ${c.toFixed(3)}`}).join(` `)} Z`,rotation:t*360/v+(n+a)*90}}})))()}var O,k,A;function j(){return(j=e((()=>{O=n(),D(),c(),f(),l(),k=a(),A=o(function({ref:e,size:t=48,contained:n=!1,className:r=``,style:i,...a},{expose:o}){let c=(0,O.useRef)(null),l=(0,O.useRef)(null),f=(0,O.useRef)(null),p=u();o(s(c)),(0,O.useEffect)(()=>{let e=window.matchMedia?.(`(prefers-reduced-motion: reduce)`),t=new AbortController,n,r=t=>{n??=t;let i=E(e?.matches?0:t-n);l.current?.setAttribute(`d`,i.path),f.current?.setAttribute(`transform`,`rotate(${i.rotation} 24 24)`),e?.matches||p.request(r)};return e?.addEventListener(`change`,()=>{p.cancel(),n=void 0,p.request(r)},{signal:t.signal}),p.request(r),()=>{p.cancel(),t.abort(`Loading indicator disposed`)}},[p]);let m={...a,role:`progressbar`};return(0,k.jsx)(`div`,{ref:c,className:d([r,{"m3-loading-indicator":!0,"m3-loading-indicator_contained":n}]),style:{...i,"--m3-loading-indicator-size":`${T(t)}px`},...m,children:(0,k.jsx)(`svg`,{className:`m3-loading-indicator__shape`,viewBox:`0 0 48 48`,"aria-hidden":`true`,children:(0,k.jsx)(`g`,{ref:f,children:(0,k.jsx)(`path`,{ref:l,d:E(0).path})})})})})})))()}function M(){return(M=e((()=>{j()})))()}var N=t({Contained:()=>z,Default:()=>R,InButton:()=>V,Sizes:()=>B,__namedExportsOrder:()=>H,default:()=>L}),P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{P=n(),m(),M(),i(),F=a(),I=({label:e,busyLabel:t})=>{let[n,r]=(0,P.useState)(!1),i=(0,P.useRef)(void 0);return(0,P.useEffect)(()=>()=>window.clearTimeout(i.current),[]),(0,F.jsx)(p,{appearance:`tonal`,"aria-busy":n,"aria-disabled":n,"aria-label":n?t:void 0,style:{minInlineSize:200},onClick:()=>{n||(r(!0),i.current=window.setTimeout(()=>r(!1),2400))},children:n?(0,F.jsx)(A,{size:24,"aria-hidden":`true`,style:{color:`currentColor`}}):e})},L={title:`Components/M3LoadingIndicator`,component:A,argTypes:{size:{control:{type:`range`,min:24,max:240,step:4}}},args:{contained:!1,size:48},render:(e,{globals:t})=>(0,F.jsx)(A,{"aria-label":r(t.locale,{"en-US":`Loading article`,"ru-RU":`Загрузка статьи`}),...e}),parameters:{layout:`centered`}},R={},z={args:{contained:!0}},B={render:(e,{globals:t})=>{let n=r(t.locale,{"en-US":`Loading article`,"ru-RU":`Загрузка статьи`});return(0,F.jsx)(`div`,{className:`d-flex gap-8 align-items-center`,children:[24,48,96,160].map(e=>(0,F.jsx)(A,{size:e,"aria-label":`${n} (${e}px)`},e))})}},V={render:(e,{globals:t})=>(0,F.jsx)(I,{label:r(t.locale,{"en-US":`Save changes`,"ru-RU":`Сохранить изменения`}),busyLabel:r(t.locale,{"en-US":`Saving changes`,"ru-RU":`Сохранение изменений`})})},H=[`Default`,`Contained`,`Sizes`,`InButton`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    contained: true
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: (_args, {
    globals
  }) => {
    const label = localize(globals.locale, {
      'en-US': 'Loading article',
      'ru-RU': 'Загрузка статьи'
    });
    return <div className="d-flex gap-8 align-items-center">
      {[24, 48, 96, 160].map(size => <M3LoadingIndicator key={size} size={size} aria-label={\`\${label} (\${size}px)\`} />)}
    </div>;
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: (_args, {
    globals
  }) => <ButtonLoading label={localize(globals.locale, {
    'en-US': 'Save changes',
    'ru-RU': 'Сохранить изменения'
  })} busyLabel={localize(globals.locale, {
    'en-US': 'Saving changes',
    'ru-RU': 'Сохранение изменений'
  })} />
}`,...V.parameters?.docs?.source}}}})))()}export{B as a,N as i,R as n,U as o,V as r,z as t};