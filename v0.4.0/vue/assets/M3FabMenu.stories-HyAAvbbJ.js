import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{B as ee,C as n,D as r,E as te,F as ne,G as i,H as a,O as o,P as re,Q as s,S as ie,W as ae,Z as c,a as l,b as oe,ct as se,dt as ce,g as u,i as d,nt as le,ot as f,rt as p,s as m,ut as h,x as g,y as _,z as ue}from"./iframe-snjZrOQZ.js";import{n as de,t as v}from"./id-DouBEykY.js";import{n as y,t as b}from"./icon-BT4O070x.js";import{d as x,n as S,o as C,s as w,t as T}from"./predicates-uRbEYQH1.js";import{n as fe,t as E}from"./button-BIIw4JNC.js";import{d as D,i as pe,s as O,t as k}from"./popper-DvmWjFOx.js";import{a as A,i as j,n as M,o as me,t as he}from"./fab-button-CkMJLd2R.js";import{i as ge,n as N,t as P}from"./menu-CNhYVMZK.js";var F,I;function L(){return(L=e((()=>{m(),w(),O(),S(),E(),he(),b(),P(),k(),v(),j(),F={class:`m3-fab-menu__actions`},I=o({inheritAttrs:!1,__name:`M3FabMenu`,props:{id:{type:null,validator:T(x,C),default:void 0},menuLabel:{type:String,required:!0},actions:{type:Array,default:()=>[]},layout:{type:String,default:`web`},closeLabel:{type:String,default:`Close menu`},variant:me,size:A,placement:{type:String,validator:D,default:`top-end`},open:{type:Boolean,default:void 0},disabled:{type:Boolean,default:!1}},emits:[`toggle`,`update:open`],setup(e,{expose:t,emit:o}){let l=e,d=o,m=de(`m3-fab-menu`,()=>l.id),v=p(null),b=p(null),x=p(null),S=p(0),C=p(`ltr`),w=_(()=>l.layout===`compact`),T=_(()=>l.variant.startsWith(`secondary`)?`secondary`:l.variant.startsWith(`tertiary`)?`tertiary`:`primary`),E=le({open:l.open??!1});c(()=>l.open,e=>{e!==void 0&&e!==E.open&&(E.open=e)});let D=e=>{E.open=e,d(`update:open`,e),d(`toggle`,e)},O=()=>{w.value&&E.open&&v.value?.el&&(S.value=Math.max(0,Math.floor(v.value.el.getBoundingClientRect().top-16)),C.value=getComputedStyle(v.value.el).direction===`rtl`?`rtl`:`ltr`)};c(()=>[w.value,E.open],async()=>{await ne(),O()}),ue(()=>{window.addEventListener(`resize`,O),window.addEventListener(`scroll`,O,!0),O()}),ee(()=>{window.removeEventListener(`resize`,O),window.removeEventListener(`scroll`,O,!0)});let k=e=>{D(e),e&&requestAnimationFrame(()=>b.value?.focus())},A=()=>{x.value?.el?.contains(document.activeElement)&&requestAnimationFrame(()=>v.value?.focus())},j=e=>{e.disabled||(e.onSelect?.(),D(!1))};return t({get el(){return v.value?.el??null},click:()=>v.value?.click(),focus:()=>v.value?.focus(),blur:()=>v.value?.blur()}),(e,t)=>(a(),n(u,null,[r(f(M),re({id:f(m),ref_key:`trigger`,ref:v,variant:l.variant,size:l.size,disabled:l.disabled,"aria-label":l.menuLabel,"aria-expanded":E.open&&!l.disabled,"aria-controls":f(m)+`-menu`,"aria-haspopup":w.value?void 0:`menu`,"aria-hidden":w.value&&E.open&&!l.disabled?!0:void 0,tabindex:w.value&&E.open&&!l.disabled?-1:void 0,class:{"m3-fab-menu__anchor":w.value,"m3-fab-menu__anchor_open":w.value&&E.open&&!l.disabled}},e.$attrs),{default:s(()=>[i(e.$slots,`default`,{},()=>[r(f(y),{name:`add`})])]),_:3},16,[`id`,`variant`,`size`,`disabled`,`aria-label`,`aria-expanded`,`aria-controls`,`aria-haspopup`,`aria-hidden`,`tabindex`,`class`]),w.value?(a(),g(f(pe),{key:0,id:f(m)+`-menu`,ref_key:`compactPanel`,ref:x,target:()=>v.value?.el??null,shown:E.open&&!l.disabled,disabled:l.disabled,"target-triggers":[`click`],"offset-main-axis":-56,style:h({"--m3-fab-menu-available":S.value+`px`,direction:C.value}),class:se({"m3-fab-menu":!0,"m3-fab-menu_secondary":T.value===`secondary`,"m3-fab-menu_tertiary":T.value===`tertiary`,"m3-fab-menu_md":l.size===`md`,"m3-fab-menu_lg":l.size===`lg`}),"aria-label":l.menuLabel,placement:C.value===`rtl`?`top-start`:`top-end`,role:`group`,"hide-on-miss-click":``,onHide:A,"onUpdate:shown":k},{default:s(()=>[r(f(M),{ref_key:`closer`,ref:b,variant:T.value,"aria-label":l.closeLabel,"aria-expanded":E.open&&!l.disabled,"aria-controls":f(m)+`-menu`,class:`m3-fab-menu__close`,onClick:t[0]||=e=>D(!1)},{default:s(()=>[r(f(y),{name:`close`})]),_:1},8,[`variant`,`aria-label`,`aria-expanded`,`aria-controls`]),oe(`div`,F,[(a(!0),n(u,null,ae(l.actions,(e,t)=>(a(),g(f(fe),{key:t,disabled:e.disabled,"aria-label":e.label,style:h({"--m3-fab-menu-order":l.actions.length-t-1,"--m3-fab-menu-exit-order":t}),size:`md`,class:`m3-fab-menu__action`,onClick:t=>j(e)},{default:s(()=>[e.icon?(a(),g(f(y),{key:0,name:e.icon},null,8,[`name`])):ie(``,!0),te(` `+ce(e.label),1)]),_:2},1032,[`disabled`,`aria-label`,`style`,`onClick`]))),128))])]),_:1},8,[`id`,`target`,`shown`,`disabled`,`style`,`class`,`aria-label`,`placement`])):(a(),g(f(ge),{key:1,id:f(m)+`-menu`,target:()=>v.value?.el??null,shown:E.open&&!l.disabled,disabled:l.disabled,placement:l.placement,"offset-main-axis":4,"onUpdate:shown":D},{default:s(()=>[i(e.$slots,`menu`,{close:()=>D(!1)})]),_:3},8,[`id`,`target`,`shown`,`disabled`,`placement`]))],64))}})})))()}var R;function z(){return(z=e((()=>{L(),R=I,I.__docgenInfo=Object.assign({displayName:I.name??I.__name},{exportName:`default`,displayName:`M3FabMenu`,description:``,tags:{},props:[{name:`id`,type:{name:`string | undefined`},defaultValue:{func:!1,value:`undefined`}},{name:`menuLabel`,type:{name:`string`},required:!0},{name:`actions`,type:{name:`FabMenuAction[]`},defaultValue:{func:!0,value:`() => []`}},{name:`layout`,type:{name:`Layout`},defaultValue:{func:!1,value:`'web'`}},{name:`closeLabel`,type:{name:`string`},defaultValue:{func:!1,value:`'Close menu'`}},{name:`variant`,type:{name:`variantProp`}},{name:`size`,type:{name:`sizeProp`}},{name:`placement`,type:{name:`Placement`},defaultValue:{func:!1,value:`'top-end'`}},{name:`open`,type:{name:`boolean | undefined`},defaultValue:{func:!1,value:`undefined`}},{name:`disabled`,type:{name:`boolean`},defaultValue:{func:!1,value:`false`}}],events:[{name:`toggle`,type:{names:[`boolean`]}},{name:`update:open`,type:{names:[`boolean`]}}],slots:[{name:`default`},{name:`menu`,scoped:!0,bindings:[{name:`close`,title:`binding`}]}],sourceFiles:[`/home/runner/work/m3-web/m3-web/m3-vue/src/components/fab-menu/M3FabMenu.vue`]})})))()}function B(){return(B=e((()=>{z()})))()}var _e=t({BelowFab:()=>q,CompactLarge:()=>Z,CompactOpen:()=>Y,CompactRtl:()=>Q,CompactSixActions:()=>X,CompactTwoActions:()=>J,Open:()=>G,SixActions:()=>K,TwoActions:()=>W,__namedExportsOrder:()=>ve,default:()=>H}),V,H,U,W,G,K,q,J,Y,X,Z,Q,ve;function $(){return($=e((()=>{B(),b(),P(),d(),V={"en-US":{label:`Create content`,close:`Close menu`,document:`New document`,folder:`New folder`,note:`New note`,board:`New board`,project:`New project`,template:`From template`},"ru-RU":{label:`Создать содержимое`,close:`Закрыть меню`,document:`Новый документ`,folder:`Новая папка`,note:`Новая заметка`,board:`Новая доска`,project:`Новый проект`,template:`По шаблону`}},H={title:`Components/M3FabMenu`,component:R,argTypes:{variant:{control:`select`,options:[`primary`,`primary-container`,`secondary`,`secondary-container`,`tertiary`,`tertiary-container`]},size:{control:`select`,options:[`sm`,`md`,`lg`]},placement:{control:`select`,options:[`top-end`,`bottom-start`,`bottom-end`]},layout:{control:`select`,options:[`web`,`compact`]},actions:{control:!1},open:{control:!1}},args:{variant:`primary-container`,size:`sm`,placement:`top-end`,menuLabel:`Create content`},render:(e,{globals:t})=>({components:{M3FabMenu:R,M3Icon:y,M3MenuItem:N},setup(){return{args:e,text:l(t.locale,V)}},template:`
        <div class="p-8" style="min-height: 280px; display: flex; align-items: end">
            <M3FabMenu v-bind="args" :menu-label="text.label">
                <M3Icon name="add" />
                <template #menu="{ close }">
                    <M3MenuItem @click="close">{{ text.document }}</M3MenuItem>
                    <M3MenuItem @click="close">{{ text.folder }}</M3MenuItem>
                </template>
            </M3FabMenu>
        </div>
    `}),parameters:{layout:`centered`}},U=(e,t=`ltr`)=>(ee,{globals:n})=>({components:{M3FabMenu:R,M3Icon:y},setup(){let t=l(n.locale,V);return{actions:[{label:t.document,icon:`note_add`},{label:t.folder,icon:`create_new_folder`},{label:t.note,icon:`edit_note`},{label:t.board,icon:`dashboard`},{label:t.project,icon:`work`},{label:t.template,icon:`file_copy`}].slice(0,e),args:ee,text:t}},template:`
      <div dir="${t}" class="p-8" style="min-height: min(${e===6?520:320}px, calc(100vh - 32px)); display: flex; align-items: end">
          <M3FabMenu
              v-bind="args"
              :menu-label="text.label"
              :close-label="text.close"
              :actions="actions"
          >
              <M3Icon name="add" />
          </M3FabMenu>
      </div>
  `}),W={},G={args:{open:!0}},K={render:(e,{globals:t})=>({components:{M3FabMenu:R,M3Icon:y,M3MenuItem:N},setup(){return{args:e,text:l(t.locale,V)}},template:`
        <div class="p-8" style="min-height: 400px; display: flex; align-items: end">
            <M3FabMenu v-bind="args" :menu-label="text.label">
                <M3Icon name="add" />
                <template #menu="{ close }">
                    <M3MenuItem @click="close">{{ text.document }}</M3MenuItem>
                    <M3MenuItem @click="close">{{ text.folder }}</M3MenuItem>
                    <M3MenuItem @click="close">{{ text.note }}</M3MenuItem>
                    <M3MenuItem @click="close">{{ text.board }}</M3MenuItem>
                    <M3MenuItem @click="close">{{ text.project }}</M3MenuItem>
                    <M3MenuItem @click="close">{{ text.template }}</M3MenuItem>
                </template>
            </M3FabMenu>
        </div>
    `})},q={args:{placement:`bottom-start`}},J={args:{layout:`compact`},render:U(2)},Y={args:{layout:`compact`,open:!0},render:U(2)},X={args:{layout:`compact`},render:U(6)},Z={args:{layout:`compact`,size:`lg`,open:!0},render:U(6)},Q={args:{layout:`compact`,open:!0},render:U(2,`rtl`)},ve=[`TwoActions`,`Open`,`SixActions`,`BelowFab`,`CompactTwoActions`,`CompactOpen`,`CompactSixActions`,`CompactLarge`,`CompactRtl`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    open: true
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: (args, {
    globals
  }) => ({
    components: {
      M3FabMenu,
      M3Icon,
      M3MenuItem
    },
    setup() {
      return {
        args,
        text: localize(globals.locale, messages)
      };
    },
    template: \`
        <div class="p-8" style="min-height: 400px; display: flex; align-items: end">
            <M3FabMenu v-bind="args" :menu-label="text.label">
                <M3Icon name="add" />
                <template #menu="{ close }">
                    <M3MenuItem @click="close">{{ text.document }}</M3MenuItem>
                    <M3MenuItem @click="close">{{ text.folder }}</M3MenuItem>
                    <M3MenuItem @click="close">{{ text.note }}</M3MenuItem>
                    <M3MenuItem @click="close">{{ text.board }}</M3MenuItem>
                    <M3MenuItem @click="close">{{ text.project }}</M3MenuItem>
                    <M3MenuItem @click="close">{{ text.template }}</M3MenuItem>
                </template>
            </M3FabMenu>
        </div>
    \`
  })
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    placement: 'bottom-start'
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'compact'
  },
  render: renderCompact(2)
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'compact',
    open: true
  },
  render: renderCompact(2)
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'compact'
  },
  render: renderCompact(6)
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'compact',
    size: 'lg',
    open: true
  },
  render: renderCompact(6)
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'compact',
    open: true
  },
  render: renderCompact(2, 'rtl')
}`,...Q.parameters?.docs?.source}}}})))()}export{$ as i,_e as n,W as r,J as t};