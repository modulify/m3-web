import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{C as n,D as r,H as i,O as a,P as o,S as s,W as c,a as l,b as u,dt as d,g as f,i as p,ot as m,rt as h,s as g,x as _,y as v}from"./iframe-snjZrOQZ.js";import{n as y,t as b}from"./id-DouBEykY.js";import{n as x,t as S}from"./ripple-Ds6h0PnI.js";var C,w;function T(){return(T=e((()=>{g(),S(),b(),C=[`id`,`name`,`aria-checked`,`aria-disabled`,`aria-invalid`,`checked`,`disabled`],w=a({__name:`M3Radio`,props:{id:{},name:{},model:{},value:{},invalid:{type:Boolean},disabled:{type:Boolean},equalsFn:{type:Function}},emits:[`change`,`update:model`],setup(e,{expose:t,emit:r}){let a=e,c=r,l=h(null),d=h(null),f=y(`m3-radio`,v(()=>a.id)),p=h(null),g=v(()=>a.value===void 0||a.value);t({get el(){return l.value},click:()=>p.value?.click(),focus:()=>p.value?.focus(),blur:()=>p.value?.blur()});let b=(e,t)=>a.equalsFn?.call(null,e,t)??e===t,S=v(()=>b(a.model,g.value)),w=e=>{!a.disabled&&e.target.checked&&(c(`change`,g.value),c(`update:model`,g.value))};return(t,r)=>(i(),n(`span`,o({ref_key:`root`,ref:l,class:{"m3-radio":!0,"m3-radio_checked":S.value,"m3-radio_invalid":e.invalid,"m3-radio_disabled":e.disabled}},t.$attrs),[u(`input`,{id:m(f),ref_key:`_input`,ref:p,name:e.name,"aria-checked":S.value?`true`:`false`,"aria-disabled":e.disabled?`true`:`false`,"aria-invalid":e.invalid?`true`:`false`,checked:S.value,disabled:e.disabled,type:`radio`,class:`m3-radio__input`,onChange:w},null,40,C),r[0]||=u(`span`,{"aria-hidden":`true`,class:`m3-radio__state`},null,-1),u(`span`,{ref_key:`rippleSurface`,ref:d,"aria-hidden":`true`,class:`m3-radio__ripple`},[e.disabled?s(``,!0):(i(),_(m(x),{key:0,owner:h(l.value),surface:d.value},null,8,[`owner`,`surface`]))],512),r[1]||=u(`span`,{"aria-hidden":`true`,class:`m3-radio__icon`},null,-1)],16))}})})))()}var E;function D(){return(D=e((()=>{T(),E=w,w.__docgenInfo=Object.assign({displayName:w.name??w.__name},{exportName:`default`,displayName:`M3Radio`,description:``,tags:{},props:[{name:`id`,required:!1,type:{name:`string`}},{name:`name`,required:!1,type:{name:`string`}},{name:`model`,required:!1,type:{name:`Value`}},{name:`value`,required:!1,type:{name:`Value`}},{name:`invalid`,required:!1,type:{name:`boolean`}},{name:`disabled`,required:!1,type:{name:`boolean`}},{name:`equalsFn`,required:!1,type:{name:`TSFunctionType`}}],events:[{name:`change`,type:{names:[`Value`]}},{name:`update:model`,type:{names:[`Value`]}}],sourceFiles:[`/home/runner/work/m3-web/m3-web/m3-vue/src/components/radio/M3Radio.vue`]})})))()}function O(){return(O=e((()=>{D()})))()}var k,A;function j(){return(j=e((()=>{g(),O(),b(),k=[`for`],A=a({__name:`RadioGroup`,props:{legend:{default:`Selection`},options:{},invalid:{type:Boolean,default:!1}},setup(e){let t=e,a=y(`m3-radio-group`),o=h(t.options[0]?.value),s={margin:0,border:`none`,minWidth:`280px`},l={fontSize:`14px`,lineHeight:`20px`,color:`var(--m3-sys-on-surface-variant)`};return(t,p)=>(i(),n(`fieldset`,{style:s,class:`d-grid gap-3`},[u(`legend`,{style:l,class:`p-0 mb-2`},d(e.legend),1),(i(!0),n(f,null,c(e.options,t=>(i(),n(`label`,{key:t.value,for:m(a)+`-`+t.value,class:`flex-row gap-3`},[r(m(E),{id:m(a)+`-`+t.value,name:m(a),model:o.value,value:t.value,invalid:e.invalid,disabled:t.disabled,"onUpdate:model":p[0]||=e=>o.value=e},null,8,[`id`,`name`,`model`,`value`,`invalid`,`disabled`]),u(`span`,null,d(t.label),1)],8,k))),128))]))}})})))()}var M;function N(){return(N=e((()=>{j(),M=A,A.__docgenInfo=Object.assign({displayName:A.name??A.__name},{exportName:`default`,displayName:`RadioGroup`,description:``,tags:{},props:[{name:`legend`,required:!1,type:{name:`string`},defaultValue:{func:!1,value:`'Selection'`}},{name:`options`,required:!0,type:{name:`Array`,elements:[{name:`RadioOption`}]}},{name:`invalid`,required:!1,type:{name:`boolean`},defaultValue:{func:!1,value:`false`}}],sourceFiles:[`/home/runner/work/m3-web/m3-web/m3-vue/storybook/examples/radio/RadioGroup.vue`]})})))()}var P=t({InvalidGroup:()=>z,PreferenceGroup:()=>R,Standard:()=>L,__namedExportsOrder:()=>B,default:()=>I}),F,I,L,R,z,B;function V(){return(V=e((()=>{g(),O(),b(),p(),N(),F={"en-US":{choice:`Choice`,email:`Email`,notificationChannel:`Notification channel`,preview:`Preview`,push:`Push`,releaseCadence:`Release cadence`,sms:`SMS`,stable:`Stable`},"ru-RU":{choice:`Выбор`,email:`Электронная почта`,notificationChannel:`Канал уведомлений`,preview:`Предварительные версии`,push:`Push-уведомления`,releaseCadence:`Канал обновлений`,sms:`SMS`,stable:`Стабильные версии`}},I={title:`Components/M3Radio`,component:E,args:{invalid:!1,disabled:!1},render:(e,{globals:t})=>({components:{M3Radio:E},setup:()=>({id:y(`m3-radio`),name:y(`m3-radio-group`),args:e,label:l(t.locale,F).choice,model:h(`choice`)}),template:`
      <label class="flex-row gap-3">
          <M3Radio
              :id="id"
              :name="name"
              :model="model"
              value="choice"
              v-bind="args"
              @update:model="model = $event"
          />

          <span>{{ label }}</span>
      </label>
    `}),parameters:{layout:`centered`}},L={},R={render:(e,{globals:t})=>({components:{RadioGroup:M},setup:()=>({text:l(t.locale,F)}),template:`
      <RadioGroup
          :legend="text.notificationChannel"
          :options="[{
              label: text.email,
              value: 'email',
          }, {
              label: text.push,
              value: 'push',
          }, {
              label: text.sms,
              value: 'sms',
              disabled: true,
          }]"
      />
    `})},z={render:(e,{globals:t})=>({components:{RadioGroup:M},setup:()=>({text:l(t.locale,F)}),template:`
      <RadioGroup
          :legend="text.releaseCadence"
          invalid
          :options="[{
              label: text.stable,
              value: 'stable',
          }, {
              label: text.preview,
              value: 'preview',
          }]"
      />
    `})},B=[`Standard`,`PreferenceGroup`,`InvalidGroup`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: (_args, {
    globals
  }) => ({
    components: {
      RadioGroup
    },
    setup: () => ({
      text: localize(globals.locale, messages)
    }),
    template: \`
      <RadioGroup
          :legend="text.notificationChannel"
          :options="[{
              label: text.email,
              value: 'email',
          }, {
              label: text.push,
              value: 'push',
          }, {
              label: text.sms,
              value: 'sms',
              disabled: true,
          }]"
      />
    \`
  })
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: (_args, {
    globals
  }) => ({
    components: {
      RadioGroup
    },
    setup: () => ({
      text: localize(globals.locale, messages)
    }),
    template: \`
      <RadioGroup
          :legend="text.releaseCadence"
          invalid
          :options="[{
              label: text.stable,
              value: 'stable',
          }, {
              label: text.preview,
              value: 'preview',
          }]"
      />
    \`
  })
}`,...z.parameters?.docs?.source}}}})))()}export{N as i,V as n,M as r,P as t};