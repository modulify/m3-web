import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{C as n,D as r,F as i,G as a,H as o,J as ee,O as s,P as c,Q as l,S as u,X as d,Z as te,a as f,b as p,ct as ne,i as m,ot as h,rt as g,s as _,x as v,y}from"./iframe-snjZrOQZ.js";import{n as re,t as b}from"./animation-3aq7uhgG.js";import{n as x,t as S}from"./id-DouBEykY.js";import{n as C,t as w}from"./timing-S2qYfXOq.js";import{n as T,t as E}from"./icon-BT4O070x.js";import{d as D,n as O,o as k,s as A,t as j}from"./predicates-uRbEYQH1.js";import{r as M,t as N}from"./values-CB25pXp8.js";import{n as P,t as F}from"./button-BIIw4JNC.js";import{n as ie,t as I}from"./surface-BTn7CDV5.js";import{n as ae,t as L}from"./scroll-rail-C4xgH99n.js";var R,z,B,V,H,U;function W(){return(W=e((()=>{_(),A(),O(),M(),F(),L(),I(),b(),S(),w(),R={key:0,class:`m3-side-sheet__affordance`},z=[`id`],B={class:`m3-side-sheet__affordance`},V={class:`m3-side-sheet__content`},H={key:0,class:`m3-side-sheet__footer`},U=s({__name:`M3SideSheet`,props:{id:{type:String,validator:j(D,k),default:void 0},shown:{type:Boolean,default:!1},docked:{type:Boolean,default:!1}},emits:[`update:shown`],setup(e,{emit:t}){let s=N.long2,f=N[`extra-long2`],m=e,_=t,b=ee(),S=d(),w=x(`m3-side-sheet`,y(()=>m.id)),T=g(m.shown),E=g(`idle`),D=re(),O=C(()=>E.value=`idle`,s),k=C(()=>{T.value=!1,E.value=`idle`},f),A=y(()=>({"m3-side-sheet":!0,"m3-side-sheet_docked":m.docked,"m3-transition-slide-right-enter":E.value===`pre-enter`,"m3-transition-slide-right-leave-to":E.value===`exiting`})),j=y(()=>({"m3-side-sheet__header":!0,"m3-side-sheet__header_has-leading-affordance":`affordance`in S})),M=y(()=>!m.docked&&m.shown&&E.value!==`pre-enter`),F=y(()=>({...b,...`aria-label`in b||`aria-labelledby`in b?{}:{"aria-labelledby":w.value+`-title`},...`aria-modal`in b||!m.docked?{}:{"aria-modal":`false`}}));function I(){D.cancel(),O.cancel(),k.cancel()}async function L(){I(),T.value=!0,E.value=`pre-enter`,await i(),D.request(()=>{E.value=`entering`,O.schedule()})}async function U(){T.value?(I(),E.value=`pre-exit`,await i(),D.request(()=>{E.value=`exiting`,k.schedule()})):E.value=`idle`}return te(()=>m.shown,e=>{e?L():U()},{immediate:!0}),(t,i)=>T.value?(o(),v(h(ie),c({key:0,id:h(w),shown:!0,"scrim-shown":M.value,"fill-width":!1,"fill-height":!0,width:e.docked?256:void 0,"min-width":e.docked?256:320,"max-width":e.docked?256:400,"rounding-top-left":e.docked?0:16,"rounding-bottom-left":e.docked?0:16,"rounding-top-right":0,"rounding-bottom-right":0,"transition-ms":h(s),elevation:0,class:A.value,role:`dialog`,tag:`div`,mode:`modal`,anchor:`end`,overflow:`hidden`,variant:`surface-container-low`},F.value,{"onUpdate:shown":i[1]||=e=>_(`update:shown`,e)}),{default:l(()=>[p(`header`,{class:ne(j.value)},[`affordance`in t.$slots?(o(),n(`div`,R,[a(t.$slots,`affordance`)])):u(``,!0),p(`div`,{id:h(w)+`-title`,class:`m3-side-sheet__title`},[a(t.$slots,`title`)],8,z),p(`div`,B,[r(h(P),{appearance:`standard`,width:`medium`,onClick:i[0]||=e=>_(`update:shown`,!1)},{default:l(()=>[a(t.$slots,`close-icon`)]),_:3})])],2),p(`div`,V,[r(h(ae)),a(t.$slots,`default`)]),`footer`in t.$slots?(o(),n(`footer`,H,[a(t.$slots,`footer`)])):u(``,!0)]),_:3},16,[`id`,`scrim-shown`,`width`,`min-width`,`max-width`,`rounding-top-left`,`rounding-bottom-left`,`transition-ms`,`class`])):u(``,!0)}})})))()}var G;function K(){return(K=e((()=>{W(),G=U,U.__docgenInfo=Object.assign({displayName:U.name??U.__name},{exportName:`default`,displayName:`M3SideSheet`,description:``,tags:{},props:[{name:`id`,type:{name:`string`},defaultValue:{func:!1,value:`undefined`}},{name:`shown`,type:{name:`boolean`},defaultValue:{func:!1,value:`false`}},{name:`docked`,type:{name:`boolean`},defaultValue:{func:!1,value:`false`}}],events:[{name:`update:shown`}],slots:[{name:`affordance`},{name:`title`},{name:`close-icon`},{name:`default`},{name:`footer`}],sourceFiles:[`/home/runner/work/m3-web/m3-web/m3-vue/src/components/side-sheet/M3SideSheet.vue`]})})))()}function q(){return(q=e((()=>{K()})))()}var oe=t({Docked:()=>Z,Standard:()=>X,__namedExportsOrder:()=>Q,default:()=>Y}),J,Y,X,Z,Q;function $(){return($=e((()=>{_(),F(),E(),q(),m(),J=`
    <M3Button @click="shown = true">
        {{ text.open }}
    </M3Button>

    <M3SideSheet
        v-bind="args"
        :shown="shown"
        @update:shown="shown = $event"
    >
        <template #title>
            {{ text.filter }}
        </template>

        <template #close-icon>
            <M3Icon name="close" />
        </template>

        <p class="m-4">{{ text.body }}</p>

        <template #footer>
            <div class="p-4">{{ text.footer }}</div>
        </template>
    </M3SideSheet>
`,Y={title:`Components/M3SideSheet`,component:G,argTypes:{shown:{control:!1}},args:{docked:!1},render:(e,{globals:t})=>({components:{M3Button:P,M3Icon:T,M3SideSheet:G},setup(){return{args:e,shown:g(!1),text:f(t.locale,{"en-US":{body:`Choose filters and apply changes.`,filter:`Filters`,footer:`Footer actions`,open:`Open side sheet`},"ru-RU":{body:`Выберите фильтры и примените изменения.`,filter:`Фильтры`,footer:`Действия`,open:`Открыть боковую панель`}})}},template:J}),parameters:{layout:`centered`}},X={},Z={args:{docked:!0}},Q=[`Standard`,`Docked`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    docked: true
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as n,oe as t};