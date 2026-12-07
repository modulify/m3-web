import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{C as n,D as r,E as i,H as a,O as o,Q as s,S as c,W as l,a as u,b as d,dt as f,g as p,i as m,ot as h,rt as g,s as _,x as v,y}from"./iframe-snjZrOQZ.js";import{n as b,t as x}from"./icon-BT4O070x.js";import{n as S,t as C}from"./search-5pnT8-4V.js";import{n as w,t as T}from"./button-BIIw4JNC.js";import{n as E,t as D}from"./_plugin-vue_export-helper-ktEZWxTd.js";import{i as O,n as k,t as A}from"./list-D2rP5zqt.js";var j,M,N,P,F,I;function L(){return(L=e((()=>{_(),T(),x(),A(),C(),m(),j={class:`search-example`},M={class:`search-example__content`},N={class:`search-example__header`},P={class:`search-example__section`},F={class:`search-example__grid`},I=o({__name:`SearchExample`,props:{appearance:{type:String,default:`contained`},layout:{type:String,default:`auto`},locale:{type:String,default:`en-US`},initialOpen:{type:Boolean,default:!1},externalTrigger:{type:Boolean,default:!1}},setup(e){let t={"en-US":{heading:`Mail`,hint:`Search your messages`,back:`Back to mail`,clear:`Clear search`,example:`Use a recent query`,open:`Open search programmatically`,recent:`Recent searches`,suggestions:`Suggestions`,results:`Results`,inbox:`Inbox`,cards:[`Planning the next release`,`Notes from yesterday`,`Design review`,`Project status`]},"ru-RU":{heading:`Почта`,hint:`Поиск по сообщениям`,back:`Назад к почте`,clear:`Очистить поиск`,example:`Вставить недавний запрос`,open:`Открыть поиск программно`,recent:`Недавние запросы`,suggestions:`Подсказки`,results:`Результаты`,inbox:`Входящие`,cards:[`План следующего выпуска`,`Заметки за вчера`,`Обзор дизайна`,`Состояние проекта`]}},o=e,m=y(()=>u(o.locale,t)),_=g(``),x=g(o.initialOpen),C=g(!1),T=y(()=>m.value.cards.filter(e=>e.toLocaleLowerCase(o.locale).includes(_.value.toLocaleLowerCase(o.locale)))),E=y(()=>_.value?T.value:m.value.cards.slice(0,3)),D=y(()=>C.value?m.value.results:_.value?m.value.suggestions:m.value.recent),A=y(()=>`${D.value}: ${E.value.length}`),I=e=>{_.value=e,x.value=!1};return(t,o)=>(a(),n(`main`,j,[d(`div`,M,[d(`header`,N,[d(`h1`,null,f(m.value.heading),1),e.externalTrigger?(a(),v(h(w),{key:0,onClick:o[0]||=e=>x.value=!0},{default:s(()=>[i(f(m.value.open),1)]),_:1})):c(``,!0)]),r(h(S),{query:_.value,"onUpdate:query":[o[2]||=e=>_.value=e,o[5]||=e=>C.value=!1],open:x.value,"onUpdate:open":o[3]||=e=>x.value=e,appearance:e.appearance,layout:e.layout,label:m.value.hint,hint:m.value.hint,"back-label":m.value.back,"clear-label":m.value.clear,status:A.value,onSubmit:o[4]||=e=>C.value=!0},{actions:s(()=>[r(h(w),{"aria-label":m.value.example,appearance:`standard`,width:`medium`,onClick:o[1]||=e=>_.value=m.value.cards[0]},{default:s(()=>[r(h(b),{name:`history`})]),_:1},8,[`aria-label`])]),results:s(()=>[d(`p`,P,f(D.value),1),r(h(O),null,{default:s(()=>[(a(!0),n(p,null,l(E.value,e=>(a(),v(h(k),{key:e,headline:e,interactive:``,onClick:t=>I(e)},{leading:s(()=>[r(h(b),{name:_.value?`mail`:`history`},null,8,[`name`])]),_:1},8,[`headline`,`onClick`]))),128))]),_:1})]),_:1},8,[`query`,`open`,`appearance`,`layout`,`label`,`hint`,`back-label`,`clear-label`,`status`]),d(`h2`,null,f(m.value.inbox),1),d(`div`,F,[(a(!0),n(p,null,l(m.value.cards,e=>(a(),n(`article`,{key:e},f(e),1))),128))])])]))}})})))()}var R;function z(){return(z=e((()=>{L(),E(),R=D(I,[[`__scopeId`,`data-v-c57447a5`]]),I.__docgenInfo=Object.assign({displayName:I.name??I.__name},{exportName:`default`,displayName:`SearchExample`,description:``,tags:{},props:[{name:`appearance`,type:{name:`SearchAppearance`},defaultValue:{func:!1,value:`'contained'`}},{name:`layout`,type:{name:`SearchLayout`},defaultValue:{func:!1,value:`'auto'`}},{name:`locale`,type:{name:`string`},defaultValue:{func:!1,value:`'en-US'`}},{name:`initialOpen`,type:{name:`boolean`},defaultValue:{func:!1,value:`false`}},{name:`externalTrigger`,type:{name:`boolean`},defaultValue:{func:!1,value:`false`}}],sourceFiles:[`/home/runner/work/m3-web/m3-web/m3-vue/storybook/examples/search/SearchExample.vue`]})})))()}var B=t({AdaptiveContained:()=>H,DockedContained:()=>U,DockedDivided:()=>G,FullScreenContained:()=>W,FullScreenDivided:()=>K,InitiallyOpen:()=>J,ProgrammaticOpen:()=>q,__namedExportsOrder:()=>Y,default:()=>V}),V,H,U,W,G,K,q,J,Y;function X(){return(X=e((()=>{C(),z(),V={title:`Components/M3Search`,component:S,args:{appearance:`contained`,layout:`auto`,query:``,open:!1,label:`Search your messages`,status:``},argTypes:{appearance:{control:`select`,options:[`contained`,`divided`]},layout:{control:`select`,options:[`auto`,`full-screen`,`docked`]}},render:(e,{globals:t})=>({components:{SearchExample:R},setup:()=>({appearance:e.appearance,layout:e.layout,locale:t.locale}),template:`<SearchExample :appearance="appearance" :layout="layout" :locale="locale" />`}),parameters:{layout:`fullscreen`}},H={},U={args:{layout:`docked`}},W={args:{layout:`full-screen`}},G={args:{layout:`docked`,appearance:`divided`}},K={args:{layout:`full-screen`,appearance:`divided`}},q={render:(e,{globals:t})=>({components:{SearchExample:R},setup:()=>({appearance:e.appearance,layout:e.layout,locale:t.locale}),template:`<SearchExample :appearance="appearance" :layout="layout" :locale="locale" external-trigger />`})},J={render:(e,{globals:t})=>({components:{SearchExample:R},setup:()=>({appearance:e.appearance,layout:e.layout,locale:t.locale}),template:`<SearchExample :appearance="appearance" :layout="layout" :locale="locale" initial-open />`})},Y=[`AdaptiveContained`,`DockedContained`,`FullScreenContained`,`DockedDivided`,`FullScreenDivided`,`ProgrammaticOpen`,`InitiallyOpen`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'docked'
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'full-screen'
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'docked',
    appearance: 'divided'
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'full-screen',
    appearance: 'divided'
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: (args: Record<string, unknown>, {
    globals
  }) => ({
    components: {
      SearchExample
    },
    setup: () => ({
      appearance: args.appearance,
      layout: args.layout,
      locale: globals.locale
    }),
    template: '<SearchExample :appearance="appearance" :layout="layout" :locale="locale" external-trigger />'
  })
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: (args: Record<string, unknown>, {
    globals
  }) => ({
    components: {
      SearchExample
    },
    setup: () => ({
      appearance: args.appearance,
      layout: args.layout,
      locale: globals.locale
    }),
    template: '<SearchExample :appearance="appearance" :layout="layout" :locale="locale" initial-open />'
  })
}`,...J.parameters?.docs?.source}}}})))()}export{X as n,B as t};