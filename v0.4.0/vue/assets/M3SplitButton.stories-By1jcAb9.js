import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{C as n,D as r,G as i,H as a,O as o,Q as s,Z as c,a as l,b as u,ct as d,g as f,i as p,m,nt as h,ot as g,rt as _,s as v}from"./iframe-snjZrOQZ.js";import{n as y,t as b}from"./id-DouBEykY.js";import{n as x,t as S}from"./icon-BT4O070x.js";import{d as C,n as w,o as T,s as E,t as D}from"./predicates-uRbEYQH1.js";import{n as O,t as k}from"./button-BIIw4JNC.js";import{i as A,n as j,t as M}from"./menu-CNhYVMZK.js";var N,P;function F(){return(F=e((()=>{v(),E(),w(),k(),S(),M(),b(),N=[`id`],P=o({__name:`M3SplitButton`,props:{id:{type:null,validator:D(C,T),default:void 0},appearance:{type:String,default:`filled`},size:{type:String,default:`sm`},menuLabel:{type:String,required:!0},open:{type:Boolean,default:void 0},disabled:{type:Boolean,default:!1}},emits:[`action`,`toggle`,`update:open`],setup(e,{expose:t,emit:o}){let l=e,p=o,v=y(`m3-split-button`,()=>l.id),b=_(null),S=_(null),C=_(null),w=h({open:l.open??!1});c(()=>l.open,e=>{e!==void 0&&e!==w.open&&(w.open=e)});let T=e=>{w.open=e,p(`update:open`,e),p(`toggle`,e)};return t({get el(){return b.value}}),(t,o)=>(a(),n(f,null,[u(`div`,{id:g(v),ref_key:`root`,ref:b,class:d({"m3-split-button":!0,[`m3-split-button_`+e.size]:!0,"m3-split-button_open":w.open&&!e.disabled}),role:`group`},[u(`span`,{class:`m3-split-button__segment`,onClick:o[1]||=m(t=>!e.disabled&&S.value?.click(),[`self`])},[r(g(O),{ref_key:`main`,ref:S,appearance:e.appearance,size:e.size,disabled:e.disabled,class:`m3-split-button__main`,onClick:o[0]||=e=>t.$emit(`action`,e)},{default:s(()=>[i(t.$slots,`default`)]),_:3},8,[`appearance`,`size`,`disabled`])]),u(`span`,{class:`m3-split-button__segment`,onClick:o[2]||=m(t=>!e.disabled&&C.value?.click(),[`self`])},[r(g(O),{ref_key:`trailing`,ref:C,appearance:e.appearance,size:e.size,disabled:e.disabled,"aria-label":e.menuLabel,"aria-expanded":w.open&&!e.disabled,"aria-controls":g(v)+`-menu`,class:`m3-split-button__trailing`,"aria-haspopup":`menu`},{default:s(()=>[r(g(x),{name:`expand_more`})]),_:1},8,[`appearance`,`size`,`disabled`,`aria-label`,`aria-expanded`,`aria-controls`])])],10,N),r(g(A),{id:g(v)+`-menu`,target:()=>C.value?.el??null,shown:w.open,disabled:e.disabled,"offset-main-axis":4,placement:`bottom-end`,"onUpdate:shown":T},{default:s(()=>[i(t.$slots,`menu`,{close:()=>T(!1)})]),_:3},8,[`id`,`target`,`shown`,`disabled`])],64))}})})))()}var I;function L(){return(L=e((()=>{F(),I=P,P.__docgenInfo=Object.assign({displayName:P.name??P.__name},{exportName:`default`,displayName:`M3SplitButton`,description:``,tags:{},props:[{name:`id`,type:{name:`string | undefined`},defaultValue:{func:!1,value:`undefined`}},{name:`appearance`,type:{name:`Appearance`},defaultValue:{func:!1,value:`'filled'`}},{name:`size`,type:{name:`Size`},defaultValue:{func:!1,value:`'sm'`}},{name:`menuLabel`,type:{name:`string`},required:!0},{name:`open`,type:{name:`boolean | undefined`},defaultValue:{func:!1,value:`undefined`}},{name:`disabled`,type:{name:`boolean`},defaultValue:{func:!1,value:`false`}}],events:[{name:`action`,type:{names:[`MouseEvent`]}},{name:`toggle`,type:{names:[`boolean`]}},{name:`update:open`,type:{names:[`boolean`]}}],slots:[{name:`default`},{name:`menu`,scoped:!0,bindings:[{name:`close`,title:`binding`}]}],sourceFiles:[`/home/runner/work/m3-web/m3-web/m3-vue/src/components/split-button/M3SplitButton.vue`]})})))()}function R(){return(R=e((()=>{L()})))()}var z=t({Elevated:()=>U,ExtraLarge:()=>q,Filled:()=>H,Medium:()=>K,Open:()=>J,Outlined:()=>G,Tonal:()=>W,__namedExportsOrder:()=>Y,default:()=>V}),B,V,H,U,W,G,K,q,J,Y;function X(){return(X=e((()=>{S(),M(),R(),p(),B={"en-US":{send:`Send`,more:`More sending options`,schedule:`Schedule send`,draft:`Save draft`},"ru-RU":{send:`Отправить`,more:`Другие варианты отправки`,schedule:`Запланировать отправку`,draft:`Сохранить черновик`}},V={title:`Components/M3SplitButton`,component:I,argTypes:{appearance:{control:`select`,options:[`elevated`,`filled`,`tonal`,`outlined`,`standard`,`text`]},size:{control:`select`,options:[`xs`,`sm`,`md`,`lg`,`xl`]},open:{control:!1}},args:{appearance:`filled`,size:`sm`,menuLabel:`More sending options`},render:(e,{globals:t})=>({components:{M3SplitButton:I,M3Icon:x,M3MenuItem:j},setup(){return{args:e,text:l(t.locale,B)}},template:`
        <div class="p-8" style="min-height: 240px">
            <M3SplitButton v-bind="args" :menu-label="text.more">
                <M3Icon name="send" />{{ text.send }}
                <template #menu="{ close }">
                    <M3MenuItem @click="close">{{ text.schedule }}</M3MenuItem>
                    <M3MenuItem @click="close">{{ text.draft }}</M3MenuItem>
                </template>
            </M3SplitButton>
        </div>
    `}),parameters:{layout:`centered`}},H={},U={args:{appearance:`elevated`}},W={args:{appearance:`tonal`}},G={args:{appearance:`outlined`}},K={args:{size:`md`}},q={args:{size:`xl`}},J={args:{open:!0}},Y=[`Filled`,`Elevated`,`Tonal`,`Outlined`,`Medium`,`ExtraLarge`,`Open`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: 'elevated'
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: 'tonal'
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: 'outlined'
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'md'
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'xl'
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    open: true
  }
}`,...J.parameters?.docs?.source}}}})))()}export{K as a,W as c,z as i,X as l,q as n,J as o,H as r,G as s,U as t};