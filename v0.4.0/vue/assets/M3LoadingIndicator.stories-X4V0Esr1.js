import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{C as n,H as r,L as i,O as a,P as o,a as s,b as c,i as l,ot as u,rt as d,s as f,z as p}from"./iframe-snjZrOQZ.js";import{n as m,t as h}from"./animation-3aq7uhgG.js";import{n as g,t as _}from"./button-BIIw4JNC.js";var v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{v=7,y=80,b=650,x=4666,S=19,C=24,w=e=>{let t=.6,n=Math.sqrt(200),r=n*Math.sqrt(1-t**2),i=Math.exp(-.6*n*e),a=r*e;return 1-i*(Math.cos(a)+Math.sin(a)*t*n/r)},T=e=>Math.min(1,Math.max(0,w(e)/w(b/1e3))),E=(e,t,n,r)=>(Math.abs(Math.cos(e)/t)**r+Math.abs(Math.sin(e)/n)**r)**(-1/r),D=(e,t)=>{switch(e){case 0:return .91+.07*Math.cos(10*t);case 1:return .91+.08*Math.cos(9*t-Math.PI/2);case 2:return .87+.12*Math.cos(5*t-Math.PI/2);case 3:return E(t,.97,.8,3.5);case 4:return .85+.14*Math.cos(8*t);case 5:return .83+.16*Math.cos(4*t);default:return E(t+Math.PI/4,.97,.67,2)}},O=e=>Number.isFinite(e)?Math.min(240,Math.max(24,e)):48,k=e=>{let t=Number.isFinite(e)?Math.max(0,e):0,n=Math.floor(t/b),r=n%v,i=(r+1)%v,a=T(t%b/1e3);return{path:`${Array.from({length:y},(e,t)=>{let n=2*Math.PI*t/y,o=S*(D(r,n)*(1-a)+D(i,n)*a),s=C+o*Math.cos(n),c=C+o*Math.sin(n);return`${t===0?`M`:`L`}${s.toFixed(3)} ${c.toFixed(3)}`}).join(` `)} Z`,rotation:t*360/x+(n+a)*90}}})))()}var j,M,N;function P(){return(P=e((()=>{f(),A(),h(),j={class:`m3-loading-indicator__shape`,viewBox:`0 0 48 48`,"aria-hidden":`true`},M=[`d`],N=a({inheritAttrs:!1,__name:`M3LoadingIndicator`,props:{size:{type:Number,default:48},contained:{type:Boolean,default:!1}},setup(e,{expose:t}){let a=d(null),s=d(null),l=d(null),f=k(0),h=m();t({get el(){return a.value}});let g;return p(()=>{let e=window.matchMedia?.(`(prefers-reduced-motion: reduce)`);g=new AbortController;let t,n=r=>{t??=r;let i=k(e?.matches?0:r-t);s.value?.setAttribute(`d`,i.path),l.value?.setAttribute(`transform`,`rotate(${i.rotation} 24 24)`),e?.matches||h.request(n)};e?.addEventListener(`change`,()=>{h.cancel(),t=void 0,h.request(n)},{signal:g.signal}),h.request(n)}),i(()=>{h.cancel(),g?.abort(`Loading indicator disposed`)}),(t,i)=>(r(),n(`div`,o({ref_key:`root`,ref:a},t.$attrs,{class:{"m3-loading-indicator":!0,"m3-loading-indicator_contained":e.contained},style:{"--m3-loading-indicator-size":`${u(O)(e.size)}px`},role:`progressbar`}),[(r(),n(`svg`,j,[c(`g`,{ref_key:`motion`,ref:l},[c(`path`,{ref_key:`shape`,ref:s,d:u(f).path},null,8,M)],512)]))],16))}})})))()}var F;function I(){return(I=e((()=>{P(),F=N,N.__docgenInfo=Object.assign({displayName:N.name??N.__name},{exportName:`default`,displayName:`M3LoadingIndicator`,description:``,tags:{},props:[{name:`size`,type:{name:`number`},defaultValue:{func:!1,value:`48`}},{name:`contained`,type:{name:`boolean`},defaultValue:{func:!1,value:`false`}}],sourceFiles:[`/home/runner/work/m3-web/m3-web/m3-vue/src/components/loading-indicator/M3LoadingIndicator.vue`]})})))()}function L(){return(L=e((()=>{I()})))()}var R=t({Contained:()=>V,Default:()=>B,InButton:()=>U,Sizes:()=>H,__namedExportsOrder:()=>W,default:()=>z}),z,B,V,H,U,W;function G(){return(G=e((()=>{f(),_(),L(),l(),z={title:`Components/M3LoadingIndicator`,component:F,argTypes:{size:{control:{type:`range`,min:24,max:240,step:4}}},args:{contained:!1,size:48},render:(e,{globals:t})=>({components:{M3LoadingIndicator:F},setup(){return{args:e,label:s(t.locale,{"en-US":`Loading article`,"ru-RU":`Загрузка статьи`})}},template:`
        <M3LoadingIndicator v-bind="args" :aria-label="label" />
    `}),parameters:{layout:`centered`}},B={},V={args:{contained:!0}},H={render:(e,{globals:t})=>({components:{M3LoadingIndicator:F},setup(){return{sizes:[24,48,96,160],label:s(t.locale,{"en-US":`Loading article`,"ru-RU":`Загрузка статьи`})}},template:`
        <div class="d-flex gap-8 align-items-center">
            <M3LoadingIndicator
                v-for="size in sizes"
                :key="size"
                :size="size"
                :aria-label="label + ' (' + size + 'px)'"
            />
        </div>
    `})},U={render:(e,{globals:t})=>({components:{M3Button:g,M3LoadingIndicator:F},setup(){let e=d(!1),n;return i(()=>window.clearTimeout(n)),{loading:e,start:()=>{e.value||(e.value=!0,n=window.setTimeout(()=>{e.value=!1},2400))},buttonLabel:s(t.locale,{"en-US":`Save changes`,"ru-RU":`Сохранить изменения`}),busyLabel:s(t.locale,{"en-US":`Saving changes`,"ru-RU":`Сохранение изменений`})}},template:`
        <M3Button
            appearance="tonal"
            style="min-inline-size: 200px;"
            :aria-busy="loading"
            :aria-disabled="loading"
            :aria-label="loading ? busyLabel : undefined"
            @click="start"
        >
            <M3LoadingIndicator
                v-if="loading"
                :size="24"
                style="color: currentColor;"
                aria-hidden="true"
            />
            <template v-else>{{ buttonLabel }}</template>
        </M3Button>
    `})},W=[`Default`,`Contained`,`Sizes`,`InButton`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    contained: true
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: (_args, {
    globals
  }) => ({
    components: {
      M3LoadingIndicator
    },
    setup() {
      return {
        sizes: [24, 48, 96, 160],
        label: localize(globals.locale, {
          'en-US': 'Loading article',
          'ru-RU': 'Загрузка статьи'
        })
      };
    },
    template: \`
        <div class="d-flex gap-8 align-items-center">
            <M3LoadingIndicator
                v-for="size in sizes"
                :key="size"
                :size="size"
                :aria-label="label + ' (' + size + 'px)'"
            />
        </div>
    \`
  })
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: (_args, {
    globals
  }) => ({
    components: {
      M3Button,
      M3LoadingIndicator
    },
    setup() {
      const loading = ref(false);
      let timer: number | undefined;
      const start = () => {
        if (loading.value) return;
        loading.value = true;
        timer = window.setTimeout(() => {
          loading.value = false;
        }, 2400);
      };
      onBeforeUnmount(() => window.clearTimeout(timer));
      return {
        loading,
        start,
        buttonLabel: localize(globals.locale, {
          'en-US': 'Save changes',
          'ru-RU': 'Сохранить изменения'
        }),
        busyLabel: localize(globals.locale, {
          'en-US': 'Saving changes',
          'ru-RU': 'Сохранение изменений'
        })
      };
    },
    template: \`
        <M3Button
            appearance="tonal"
            style="min-inline-size: 200px;"
            :aria-busy="loading"
            :aria-disabled="loading"
            :aria-label="loading ? busyLabel : undefined"
            @click="start"
        >
            <M3LoadingIndicator
                v-if="loading"
                :size="24"
                style="color: currentColor;"
                aria-hidden="true"
            />
            <template v-else>{{ buttonLabel }}</template>
        </M3Button>
    \`
  })
}`,...U.parameters?.docs?.source}}}})))()}export{H as a,R as i,B as n,G as o,U as r,V as t};