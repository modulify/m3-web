import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{C as n,D as r,E as i,H as a,O as o,Q as s,S as c,a as l,b as u,ct as d,dt as f,g as p,i as m,j as ee,ot as h,rt as g,s as _,ut as v,x as y,y as te}from"./iframe-snjZrOQZ.js";import{n as b,t as x}from"./icon-BT4O070x.js";import{i as S,n as C,t as w}from"./navigation-7KTLirF5.js";import{n as T,t as E}from"./button-BIIw4JNC.js";import{n as D,t as O}from"./fab-button-CkMJLd2R.js";import{i as k,n as A,t as j}from"./snackbar-BFZPE7jT.js";var M,N,P,F,I;function L(){return(L=e((()=>{_(),E(),O(),x(),w(),j(),m(),M={class:`flex-row flex-wrap gap-4`},N={key:3,role:`status`},P=6e3,F=4e3,I=o({__name:`SnackbarInteraction`,props:{scenario:{type:String,required:!0},locale:{type:String,default:`en-US`}},setup(e){let t={"en-US":{feedback:`Save changes`,saved:`Saved`,savedMessage:`Changes saved`,archive:`Archive email`,archived:`Email archived`,action:`Undo`,close:`Close notification`,queue:`Queue two updates`,replace:`Replace with latest update`,first:`Uploading photo`,second:`Photo uploaded`,inbox:`Inbox`,browse:`Browse`,library:`Library`,compose:`Compose`},"ru-RU":{feedback:`Сохранить изменения`,saved:`Сохранено`,savedMessage:`Изменения сохранены`,archive:`Архивировать письмо`,archived:`Письмо архивировано`,action:`Отменить`,close:`Закрыть уведомление`,queue:`Поставить два сообщения в очередь`,replace:`Заменить новым сообщением`,first:`Загружаем фото`,second:`Фото загружено`,inbox:`Входящие`,browse:`Обзор`,library:`Библиотека`,compose:`Создать`}},o=e,m=g(null),_=g(``),x=te(()=>l(o.locale,t)),w=({buttonProps:e})=>ee(T,e,()=>x.value.action),E=()=>{_.value=x.value.saved,m.value?.show({message:x.value.savedMessage,duration:P,closeLabel:x.value.close})},O=()=>{_.value=x.value.archived,m.value?.show({message:x.value.archived,closeLabel:x.value.close}).then(e=>{e===`action`&&(_.value=``)})},k=()=>{m.value?.show({message:x.value.first,duration:F,closeLabel:x.value.close}),m.value?.show({message:x.value.second,duration:F,closeLabel:x.value.close})},j=()=>{m.value?.replace({message:x.value.second,duration:F,closeLabel:x.value.close})};return(t,o)=>(a(),n(`div`,null,[e.scenario===`navigation`?(a(),y(h(S),{key:0,appearance:`bar`},{default:s(()=>[r(h(C),{label:x.value.inbox,active:``},{default:s(()=>[r(h(b),{name:`inbox`})]),_:1},8,[`label`]),r(h(C),{label:x.value.browse},{default:s(()=>[r(h(b),{name:`explore`})]),_:1},8,[`label`]),r(h(C),{label:x.value.library},{default:s(()=>[r(h(b),{name:`library_music`})]),_:1},8,[`label`])]),_:1})):c(``,!0),u(`main`,{class:d([{"m3-has-navigation":e.scenario===`navigation`},`p-8`]),style:v({minHeight:e.scenario===`navigation`?`100vh`:`360px`,background:`var(--m3-sys-surface)`})},[u(`div`,M,[e.scenario===`feedback`||e.scenario===`navigation`?(a(),y(h(T),{key:0,onClick:E},{default:s(()=>[i(f(x.value.feedback),1)]),_:1})):c(``,!0),e.scenario===`undo`?(a(),y(h(T),{key:1,onClick:O},{default:s(()=>[i(f(x.value.archive),1)]),_:1})):c(``,!0),e.scenario===`queue`?(a(),n(p,{key:2},[r(h(T),{onClick:k},{default:s(()=>[i(f(x.value.queue),1)]),_:1}),r(h(T),{appearance:`outlined`,onClick:j},{default:s(()=>[i(f(x.value.replace),1)]),_:1})],64)):c(``,!0),_.value?(a(),n(`span`,N,f(_.value),1)):c(``,!0)]),r(h(A),{ref_key:`host`,ref:m,"render-action":e.scenario===`undo`?w:void 0,style:v(e.scenario===`navigation`?{"--m3-snackbar-inset-block-end":`calc(64px + 96px)`}:void 0)},null,8,[`render-action`,`style`]),e.scenario===`navigation`?(a(),y(h(D),{key:0,style:{position:`fixed`,insetInlineEnd:`24px`,insetBlockEnd:`calc(64px + 16px)`},variant:`tertiary`},{default:s(()=>[r(h(b),{name:`edit`}),i(f(x.value.compose),1)]),_:1})):c(``,!0)],6)]))}})})))()}var R;function z(){return(z=e((()=>{L(),R=I,I.__docgenInfo=Object.assign({displayName:I.name??I.__name},{exportName:`default`,displayName:`SnackbarInteraction`,description:``,tags:{},props:[{name:`scenario`,values:[`feedback`,`undo`,`queue`,`navigation`],type:{name:`string`},required:!0},{name:`locale`,type:{name:`string`},defaultValue:{func:!1,value:`'en-US'`}}],sourceFiles:[`/home/runner/work/m3-web/m3-web/m3-vue/storybook/examples/snackbar/SnackbarInteraction.vue`]})})))()}var B=t({InlineFeedback:()=>J,LongAction:()=>K,QueueAndReplace:()=>X,SingleLine:()=>U,TwoLines:()=>G,UndoAction:()=>Y,WithAction:()=>W,WithNavigationAndFab:()=>Z,__namedExportsOrder:()=>Q,default:()=>H}),V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{E(),j(),m(),z(),V={"en-US":{saved:`Changes saved`,archived:`Email archived`,action:`Undo`,close:`Close notification`,duplicate:`The item already has the label “travel.” Add a new label.`,long:`Add a new label`},"ru-RU":{saved:`Изменения сохранены`,archived:`Письмо архивировано`,action:`Отменить`,close:`Закрыть уведомление`,duplicate:`У элемента уже есть метка «путешествие». Добавьте другую метку.`,long:`Добавить новую метку`}},H={title:`Components/M3Snackbar`,component:k,args:{message:`Email archived`},parameters:{layout:`fullscreen`}},U={render:(e,{globals:t})=>({components:{M3Snackbar:k},setup:()=>({text:l(t.locale,V)}),template:`
        <div style="padding:clamp(16px,4vw,32px)">
            <M3Snackbar :message="text.saved" />
        </div>
    `})},W={render:(e,{globals:t})=>({components:{M3Button:T,M3Snackbar:k},setup:()=>({text:l(t.locale,V)}),template:`
        <div style="padding:clamp(16px,4vw,32px)">
            <M3Snackbar :message="text.archived" :close-label="text.close" closable>
                <template #action="{ buttonProps }">
                    <M3Button v-bind="buttonProps">{{ text.action }}</M3Button>
                </template>
            </M3Snackbar>
        </div>
    `})},G={render:(e,{globals:t})=>({components:{M3Snackbar:k},setup:()=>({text:l(t.locale,V)}),template:`
        <div style="padding:clamp(16px,4vw,32px)">
            <M3Snackbar :message="text.duplicate" style="max-inline-size:336px" />
        </div>
    `})},K={render:(e,{globals:t})=>({components:{M3Button:T,M3Snackbar:k},setup:()=>({text:l(t.locale,V)}),template:`
        <div style="padding:clamp(16px,4vw,32px)">
            <M3Snackbar
                :message="text.duplicate"
                :close-label="text.close"
                layout="stacked"
                closable
                style="max-inline-size:336px"
            >
                <template #action="{ buttonProps }">
                    <M3Button v-bind="buttonProps">{{ text.long }}</M3Button>
                </template>
            </M3Snackbar>
        </div>
    `})},q=(e,t)=>({components:{SnackbarInteraction:R},setup:()=>({locale:t,scenario:e}),template:`<SnackbarInteraction :scenario="scenario" :locale="locale" />`}),J={render:(e,{globals:t})=>q(`feedback`,t.locale)},Y={render:(e,{globals:t})=>q(`undo`,t.locale)},X={render:(e,{globals:t})=>q(`queue`,t.locale)},Z={render:(e,{globals:t})=>q(`navigation`,t.locale)},Q=[`SingleLine`,`WithAction`,`TwoLines`,`LongAction`,`InlineFeedback`,`UndoAction`,`QueueAndReplace`,`WithNavigationAndFab`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: (_args, {
    globals
  }) => ({
    components: {
      M3Snackbar
    },
    setup: () => ({
      text: localize(globals.locale, messages)
    }),
    template: \`
        <div style="padding:clamp(16px,4vw,32px)">
            <M3Snackbar :message="text.saved" />
        </div>
    \`
  })
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: (_args, {
    globals
  }) => ({
    components: {
      M3Button,
      M3Snackbar
    },
    setup: () => ({
      text: localize(globals.locale, messages)
    }),
    template: \`
        <div style="padding:clamp(16px,4vw,32px)">
            <M3Snackbar :message="text.archived" :close-label="text.close" closable>
                <template #action="{ buttonProps }">
                    <M3Button v-bind="buttonProps">{{ text.action }}</M3Button>
                </template>
            </M3Snackbar>
        </div>
    \`
  })
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: (_args, {
    globals
  }) => ({
    components: {
      M3Snackbar
    },
    setup: () => ({
      text: localize(globals.locale, messages)
    }),
    template: \`
        <div style="padding:clamp(16px,4vw,32px)">
            <M3Snackbar :message="text.duplicate" style="max-inline-size:336px" />
        </div>
    \`
  })
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: (_args, {
    globals
  }) => ({
    components: {
      M3Button,
      M3Snackbar
    },
    setup: () => ({
      text: localize(globals.locale, messages)
    }),
    template: \`
        <div style="padding:clamp(16px,4vw,32px)">
            <M3Snackbar
                :message="text.duplicate"
                :close-label="text.close"
                layout="stacked"
                closable
                style="max-inline-size:336px"
            >
                <template #action="{ buttonProps }">
                    <M3Button v-bind="buttonProps">{{ text.long }}</M3Button>
                </template>
            </M3Snackbar>
        </div>
    \`
  })
}`,...K.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: (_args, {
    globals
  }) => interaction('feedback', globals.locale)
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: (_args, {
    globals
  }) => interaction('undo', globals.locale)
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: (_args, {
    globals
  }) => interaction('queue', globals.locale)
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: (_args, {
    globals
  }) => interaction('navigation', globals.locale)
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as n,B as t};