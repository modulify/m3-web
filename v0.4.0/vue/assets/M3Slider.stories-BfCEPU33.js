import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{C as n,F as r,G as i,H as a,L as o,O as s,P as c,S as l,W as ee,Z as u,a as d,b as f,ct as p,dt as te,g as ne,i as m,m as re,nt as ie,p as ae,rt as h,s as g,ut as _,y as v,z as oe}from"./iframe-snjZrOQZ.js";import{n as se,t as y}from"./animation-3aq7uhgG.js";import{n as ce,t as b}from"./observer-CkZiGa8w.js";import{n as x,t as S}from"./icon-BT4O070x.js";var le,ue,de,fe,pe,me,he,ge,_e,ve,ye,be,C;function w(){return(w=e((()=>{g(),y(),b(),le={key:0,class:`m3-slider__scale`},ue=[`aria-label`],de=[`aria-label`,`onClick`],fe=[`aria-label`],pe=[`aria-valuemin`,`aria-valuemax`,`aria-valuenow`,`aria-orientation`,`aria-disabled`],me={key:0,class:`m3-slider__indicator`,"aria-hidden":`true`},he=[`title`],ge=[`aria-valuemin`,`aria-valuemax`,`aria-valuenow`,`aria-orientation`,`aria-disabled`],_e={key:0,class:`m3-slider__indicator`,"aria-hidden":`true`},ve=[`title`],ye={key:0,class:`m3-slider__icon`,"aria-hidden":`true`},be={key:0,class:`m3-slider__icon`,"aria-hidden":`true`},C=s({__name:`M3Slider`,props:{type:{type:String,default:`single`},value:{type:null,default:null},min:{type:Number,default:0},max:{type:Number,default:100},step:{type:Number,validator:e=>e>=0,default:0},disabled:{type:Boolean,default:!1},orientation:{type:String,default:`horizontal`},size:{type:String,default:`xs`},ariaHandle:{type:Object,default:()=>({})},ariaHandleMin:{type:Object,default:()=>({})},ariaHandleMax:{type:Object,default:()=>({})},valueIndicator:{type:Boolean,default:!1},stopIndicators:{type:String,default:`ends`}},emits:[`update:value`],setup(e,{expose:t,emit:s}){let d=e,m=s,g=e=>({...e.label?{"aria-label":e.label}:{},...e.labelledBy?{"aria-labelledby":e.labelledBy}:{}}),y=(e,[t,n])=>Math.max(Math.min(n,e),t),b=v(()=>Array.isArray(d.value)?d.value:d.value===null?[d.min,d.type===`centered`?y(0,[d.min,d.max]):d.max]:[d.value,d.value]),x=ie({min:null,max:null}),S=h(null),C=e=>{let t=d.max-d.min;return t===0?0:100*(y(e,[d.min,d.max])-d.min)/t},w=v(()=>{let[e,t]=b.value;return{min:x.min??C(e),max:x.max??C(t)}}),T=v(()=>C(0)),E=v(()=>d.type===`range`?w.value.min:d.type===`centered`?Math.min(T.value,w.value.max):0),D=v(()=>d.type===`centered`?Math.max(T.value,w.value.max):w.value.max),O=h(0),k=v(()=>{let e=O.value||320,t=(d.size===`xl`?32:24)+20;return(D.value-E.value)*e/100+2>=t?`active`:(100-D.value)*e/100+2>=t?`inactive`:null}),A=(e,t)=>({"--start":`${e}%`,"--percentage":`${t}%`}),j=h(null),M=h(null);t({get el(){return j.value}});let N=h(null),P=h(null),F=h(null),I=h(null),L=h(null),R=h([]),z={space:!1},B=(e,t)=>{R.value[e]=t instanceof HTMLElement?t:null},V=v(()=>{let e=[];if(d.step>0){let t=d.min+d.step;for(;t<d.max;)e.push(t),t+=d.step}return e}),H=(e,t)=>Math.abs(e-t),xe=(e,[t,n])=>H(e,t)<H(e,n)||t===n&&e<t,Se=e=>{if(d.step>0){let t=d.min;for(;t+d.step<e;)t+=d.step;let n=t+d.step;return H(e,t)<H(e,n)?t:n}return e},Ce=()=>{d.disabled||(d.type===`range`?m(`update:value`,[b.value[0],d.max]):m(`update:value`,d.max))},we=()=>{d.disabled||(d.type===`range`?m(`update:value`,[d.min,b.value[1]]):m(`update:value`,d.min))},Te=(e,t)=>{if(R.value[t]?.classList.contains(`m3-slider__notch_hidden`)||d.disabled)return;if(d.type!==`range`){m(`update:value`,e);return}let[n,r]=b.value,i=xe(e,[n,r])?[e,r]:[n,e];m(`update:value`,i)},Ee=e=>{let t=`touches`in e?e.touches[0]:null;return d.orientation===`vertical`?`clientY`in e?e.clientY:t?.clientY??null:`clientX`in e?e.clientX:t?.clientX??null},De=e=>{let t=M.value;if(!t)return null;let n=t.getBoundingClientRect(),r=d.orientation===`vertical`,i=r?t.offsetHeight:t.offsetWidth,a=Ee(e);if(i<=0||a===null)return null;let o=r||getComputedStyle(t).direction===`rtl`?((r?n.bottom:n.right)-a)/i:(a-n.left)/i;return y(o,[0,1])},U=e=>{let t=De(e);return t===null?null:Se(d.min+(d.max-d.min)*t)},Oe=e=>{if(d.disabled||e.target.closest(`.m3-slider__handle, .m3-slider__notch`))return;let t=U(e);if(t===null)return;if(d.type!==`range`){m(`update:value`,t);return}let[n,r]=b.value;m(`update:value`,xe(t,[n,r])?[t,r]:[n,t])},W=e=>{let t=H(d.min,d.max)/100;return d.step>0?d.step:e?10*t:t},G=(e,t)=>{let n=typeof t==`boolean`?W(t):t,r=e+n;return H(r,d.max)<n?d.max:r},ke=(e,t)=>{let n=y(e,[d.min,d.max]);if(t>0){let e=d.min;for(;e+t<n;)e+=t;return[e,G(e,t)]}return[n,n]},K=e=>{if(d.type===`range`){let[t]=b.value;m(`update:value`,[t,Math.max(t,e)])}else m(`update:value`,e)},q=e=>{let[,t]=b.value;m(`update:value`,[Math.min(e,t),t])},Ae=e=>{if(d.disabled)return;let[,t]=b.value,[n,r]=ke(t,W(z.space)),i=J(e);i<0?K(n):i>0?K(r===t?G(r,z.space):r):e.code===`End`?K(d.max):e.code===`Home`&&K(d.min),(i!==0||e.code===`Home`||e.code===`End`)&&e.preventDefault()},J=e=>{if(d.orientation===`vertical`)return e.code===`ArrowDown`?-1:+(e.code===`ArrowUp`);let t=getComputedStyle(e.currentTarget).direction===`rtl`;return e.code===`ArrowLeft`?t?1:-1:e.code===`ArrowRight`?t?-1:1:0},je=e=>{let t=U(e);if(t===null)return;let[n]=b.value;d.type===`range`&&t<n?(S.value=`min`,x.min=C(t),x.max=null,m(`update:value`,[t,n]),r(()=>x.min=null)):(x.max=C(t),K(t),r(()=>x.max=null))},Me=e=>{if(d.disabled)return;let[t]=b.value,[n,r]=ke(t,W(z.space)),i=J(e);i<0?q(n):i>0?q(r===t?G(r,z.space):r):e.code===`End`?q(d.max):e.code===`Home`&&q(d.min),(i!==0||e.code===`Home`||e.code===`End`)&&e.preventDefault()},Ne=e=>{if(d.type!==`range`)return;let t=U(e);if(t===null)return;let[,n]=b.value;t>n?(S.value=`max`,x.max=C(t),x.min=null,m(`update:value`,[n,t]),r(()=>x.max=null)):(x.min=C(t),q(t),r(()=>x.min=null))},Y=e=>{S.value===`min`?Ne(e):je(e)},X=()=>{S.value=null,window.removeEventListener(`mousemove`,Y),window.removeEventListener(`mouseup`,X),window.removeEventListener(`touchmove`,Y),window.removeEventListener(`touchend`,X),window.removeEventListener(`touchcancel`,X)},Z=e=>{d.disabled||(S.value=e,window.addEventListener(`mousemove`,Y),window.addEventListener(`mouseup`,X),window.addEventListener(`touchmove`,Y),window.addEventListener(`touchend`,X),window.addEventListener(`touchcancel`,X))},Pe=(e,[t,n])=>t<=e&&e<=n,Fe=e=>d.orientation===`vertical`?[e.top,e.bottom]:[e.left,e.right],Q=()=>{let e=N.value?.getBoundingClientRect(),t=I.value?.getBoundingClientRect(),n=L.value?.getBoundingClientRect(),r=e=>{let[t,n]=Fe(e);return n>t?(t+n)/2:null};R.value.forEach(i=>{if(!i)return;let a=i.firstElementChild?.getBoundingClientRect();if(!a)return;let o=d.orientation===`vertical`?(a.top+a.bottom)/2:(a.left+a.right)/2,s=t&&r(t),c=n&&r(n),l=s!=null&&H(o,s)<10||c!=null&&H(o,c)<10;i.classList.toggle(`m3-slider__notch_active`,e&&Pe(o,Fe(e))),i.classList.toggle(`m3-slider__notch_hidden`,l),i.setAttribute(`aria-hidden`,l?`true`:`false`)})},Ie=se(),$=ce([M,N,I,L],()=>{Ie.request(()=>{M.value&&(O.value=d.orientation===`vertical`?M.value.offsetHeight:M.value.offsetWidth),Q()})});return u([V,()=>d.stopIndicators],()=>{r(Q)}),u([w,E,D],Q,{flush:`post`}),u(()=>d.disabled,e=>{e&&X()}),u(L,()=>{$.unobserve(),$.observe()},{flush:`post`}),oe(()=>{Q(),$.observe()}),o(()=>{X()}),(t,r)=>(a(),n(`div`,c({ref_key:`root`,ref:j,class:{"m3-slider":!0,"m3-slider_range":e.type===`range`,"m3-slider_centered":e.type===`centered`,"m3-slider_negative":e.type===`centered`&&w.value.max<T.value,"m3-slider_vertical":e.orientation===`vertical`,"m3-slider_sm":e.size===`sm`,"m3-slider_md":e.size===`md`,"m3-slider_lg":e.size===`lg`,"m3-slider_xl":e.size===`xl`,"m3-slider_stepped":e.step>0,"m3-slider_disabled":e.disabled},role:`group`},t.$attrs,{onKeydown:r[4]||=ae(e=>z.space=!0,[`space`]),onKeyup:r[5]||=ae(e=>z.space=!1,[`space`])}),[f(`div`,{ref_key:`track`,ref:M,class:`m3-slider__track`,onClick:Oe},[e.stopIndicators===`none`?l(``,!0):(a(),n(`div`,le,[f(`div`,{ref:e=>B(0,e),"aria-label":String(e.min),role:`button`,style:{"--percentage":`0%`},class:`m3-slider__notch`,onClick:we},[...r[6]||=[f(`div`,{class:`m3-slider__notch-control`},null,-1)]],8,ue),(a(!0),n(ne,null,ee(e.stopIndicators===`all`?V.value:[],(e,t)=>(a(),n(`div`,{key:e,ref_for:!0,ref:e=>B(t+1,e),"aria-label":String(e),style:_(`--percentage: ${C(e)}%;`),role:`button`,class:`m3-slider__notch`,onClick:n=>Te(e,t+1)},[...r[7]||=[f(`div`,{class:`m3-slider__notch-control`},null,-1)]],12,de))),128)),f(`div`,{ref:t=>B(e.stopIndicators===`all`?V.value.length+1:1,t),"aria-label":String(e.max),role:`button`,style:{"--percentage":`100%`},class:`m3-slider__notch`,onClick:Ce},[...r[8]||=[f(`div`,{class:`m3-slider__notch-control`},null,-1)]],8,fe)])),e.type===`range`?(a(),n(`div`,{key:1,class:p({"m3-slider__value":!0,"m3-slider__value_min":!0,"m3-slider__value_pressed":S.value===`min`&&!e.disabled}),style:_({"--percentage":`${w.value.min}%`}),onTransitionend:Q},[f(`div`,c({ref_key:`handleMin`,ref:L,"aria-valuemin":e.min,"aria-valuemax":b.value[1],"aria-valuenow":b.value[0],"aria-orientation":e.orientation,"aria-disabled":e.disabled?`true`:`false`,role:`slider`,tabindex:`0`,class:`m3-slider__handle`},g(e.ariaHandleMin),{onKeydown:Me,onMousedown:r[0]||=re(e=>Z(`min`),[`left`]),onTouchstart:r[1]||=e=>Z(`min`)}),null,16,pe),e.valueIndicator&&S.value===`min`&&!e.disabled?(a(),n(`span`,me,[f(`span`,{title:String(b.value[0]),class:`m3-slider__indicator-text`},te(b.value[0]),9,he)])):l(``,!0)],38)):l(``,!0),f(`div`,{style:_({"--percentage":`${w.value.max}%`}),class:p({"m3-slider__value":!0,"m3-slider__value_max":!0,"m3-slider__value_pressed":S.value===`max`&&!e.disabled}),onTransitionend:Q},[f(`div`,c({ref_key:`handleMax`,ref:I,"aria-valuemin":e.type===`range`?b.value[0]:e.min,"aria-valuemax":e.max,"aria-valuenow":b.value[1],"aria-orientation":e.orientation,"aria-disabled":e.disabled?`true`:`false`,role:`slider`,tabindex:`0`,class:`m3-slider__handle`},g({...e.ariaHandle,...e.ariaHandleMax}),{onKeydown:Ae,onMousedown:r[2]||=re(e=>Z(`max`),[`left`]),onTouchstart:r[3]||=e=>Z(`max`)}),null,16,ge),e.valueIndicator&&S.value===`max`&&!e.disabled?(a(),n(`span`,_e,[f(`span`,{title:String(b.value[1]),class:`m3-slider__indicator-text`},te(b.value[1]),9,ve)])):l(``,!0)],38),e.type===`single`?l(``,!0):(a(),n(`div`,{key:2,ref_key:`fillerMin`,ref:F,style:_(A(0,E.value)),class:p({"m3-slider__filler":!0,"m3-slider__filler_min":!0,"m3-slider__filler_empty":E.value===0})},null,6)),f(`div`,{ref_key:`fillerActive`,ref:N,style:_(A(E.value,D.value-E.value)),class:p({"m3-slider__filler":!0,"m3-slider__filler_active":!0,"m3-slider__filler_empty":E.value===D.value})},[t.$slots.icon&&e.type===`single`&&k.value===`active`&&e.size!==`xs`&&e.size!==`sm`?(a(),n(`span`,ye,[i(t.$slots,`icon`)])):l(``,!0)],6),f(`div`,{ref_key:`fillerMax`,ref:P,style:_(A(D.value,100-D.value)),class:p({"m3-slider__filler":!0,"m3-slider__filler_max":!0,"m3-slider__filler_empty":D.value===100})},[t.$slots.icon&&e.type===`single`&&k.value===`inactive`&&e.size!==`xs`&&e.size!==`sm`?(a(),n(`span`,be,[i(t.$slots,`icon`)])):l(``,!0)],6)],512)],16))}})})))()}var T;function E(){return(E=e((()=>{w(),T=C,C.__docgenInfo=Object.assign({displayName:C.name??C.__name},{exportName:`default`,displayName:`M3Slider`,description:``,tags:{},props:[{name:`type`,values:[`single`,`centered`,`range`],type:{name:`string`},defaultValue:{func:!1,value:`'single'`}},{name:`value`,type:{name:`number | [number, number] | null`},defaultValue:{func:!1,value:`null`}},{name:`min`,type:{name:`number`},defaultValue:{func:!1,value:`0`}},{name:`max`,type:{name:`number`},defaultValue:{func:!1,value:`100`}},{name:`step`,type:{name:`number`},defaultValue:{func:!1,value:`0`}},{name:`disabled`,type:{name:`boolean`},defaultValue:{func:!1,value:`false`}},{name:`orientation`,values:[`horizontal`,`vertical`],type:{name:`string`},defaultValue:{func:!1,value:`'horizontal'`}},{name:`size`,values:[`xs`,`sm`,`md`,`lg`,`xl`],type:{name:`string`},defaultValue:{func:!1,value:`'xs'`}},{name:`ariaHandle`,type:{name:`AriaOptions`},defaultValue:{func:!0,value:`() => ({})`}},{name:`ariaHandleMin`,type:{name:`AriaOptions`},defaultValue:{func:!0,value:`() => ({})`}},{name:`ariaHandleMax`,type:{name:`AriaOptions`},defaultValue:{func:!0,value:`() => ({})`}},{name:`valueIndicator`,type:{name:`boolean`},defaultValue:{func:!1,value:`false`}},{name:`stopIndicators`,values:[`all`,`ends`,`none`],type:{name:`string`},defaultValue:{func:!1,value:`'ends'`}}],events:[{name:`update:value`}],slots:[{name:`icon`}],sourceFiles:[`/home/runner/work/m3-web/m3-web/m3-vue/src/components/slider/M3Slider.vue`]})})))()}function D(){return(D=e((()=>{E()})))()}var O=t({Centered:()=>N,DisabledRange:()=>B,DiscreteSingle:()=>z,InsetIcon:()=>I,Range:()=>M,Single:()=>j,Sizes:()=>F,ValueIndicator:()=>L,Vertical:()=>P,WithoutStops:()=>R,__namedExportsOrder:()=>V,default:()=>A}),k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{g(),S(),D(),m(),k={"en-US":{maximum:`Maximum`,minimum:`Minimum`,value:`Value`,volume:`Volume`,balance:`Balance`,level:`Level`},"ru-RU":{maximum:`Максимум`,minimum:`Минимум`,value:`Значение`,volume:`Громкость`,balance:`Баланс`,level:`Уровень`}},A={title:`Components/M3Slider`,component:T,argTypes:{type:{control:!1},value:{control:!1},step:{control:`number`}},args:{type:`single`,step:0},render:(e,{globals:t})=>({name:`M3SliderStory`,components:{M3Icon:x,M3Slider:T},setup(){let n=v(()=>{let{value:n,insetIcon:r,...i}=e,a=d(t.locale,k),o=i.ariaHandle?.label,s={Balance:a.balance,Level:a.level,Value:a.value,Volume:a.volume};return{...i,ariaHandle:o?{label:s[o]??o}:i.ariaHandle,ariaHandleMax:i.type===`range`?{label:a.maximum}:i.ariaHandleMax,ariaHandleMin:i.type===`range`?{label:a.minimum}:i.ariaHandleMin}});return{value:h(n.value.type===`range`?[25,75]:n.value.type===`centered`?-25:50),bindings:n,insetIcon:v(()=>e.insetIcon),style:v(()=>e.orientation===`vertical`?{height:`240px`}:{width:`320px`})}},template:`
      <M3Slider
          v-model:value="value"
          v-bind="bindings"
          :style="style"
      >
          <template v-if="insetIcon" #icon><M3Icon name="volume_up" /></template>
      </M3Slider>
    `}),parameters:{layout:`centered`}},j={args:{type:`single`,ariaHandle:{label:`Value`}}},M={args:{type:`range`}},N={args:{type:`centered`,min:-50,max:50,ariaHandle:{label:`Balance`}}},P={args:{type:`single`,orientation:`vertical`,ariaHandle:{label:`Level`}}},F={render:e=>({components:{M3Slider:T},setup(){return{args:e,sizes:[`xs`,`sm`,`md`,`lg`,`xl`],values:h([50,50,50,50,50])}},template:`
      <div style="display: grid; gap: 24px;">
          <M3Slider
              v-for="(size, index) in sizes"
              :key="size"
              v-model:value="values[index]"
              v-bind="args"
              :size="size"
              :aria-handle="{ label: size }"
              style="width: 320px;"
          />
      </div>
    `})},I={args:{size:`md`,insetIcon:!0,ariaHandle:{label:`Volume`}}},L={args:{type:`range`,valueIndicator:!0}},R={args:{stopIndicators:`none`,ariaHandle:{label:`Volume`}}},z={args:{type:`single`,step:10,stopIndicators:`all`,ariaHandle:{label:`Volume`}}},B={args:{type:`range`,disabled:!0}},V=[`Single`,`Range`,`Centered`,`Vertical`,`Sizes`,`InsetIcon`,`ValueIndicator`,`WithoutStops`,`DiscreteSingle`,`DisabledRange`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'single',
    ariaHandle: {
      label: 'Value'
    }
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'range'
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'centered',
    min: -50,
    max: 50,
    ariaHandle: {
      label: 'Balance'
    }
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'single',
    orientation: 'vertical',
    ariaHandle: {
      label: 'Level'
    }
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      M3Slider
    },
    setup() {
      return {
        args,
        sizes: ['xs', 'sm', 'md', 'lg', 'xl'],
        values: ref([50, 50, 50, 50, 50])
      };
    },
    template: \`
      <div style="display: grid; gap: 24px;">
          <M3Slider
              v-for="(size, index) in sizes"
              :key="size"
              v-model:value="values[index]"
              v-bind="args"
              :size="size"
              :aria-handle="{ label: size }"
              style="width: 320px;"
          />
      </div>
    \`
  })
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'md',
    insetIcon: true,
    ariaHandle: {
      label: 'Volume'
    }
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'range',
    valueIndicator: true
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    stopIndicators: 'none',
    ariaHandle: {
      label: 'Volume'
    }
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'single',
    step: 10,
    stopIndicators: 'all',
    ariaHandle: {
      label: 'Volume'
    }
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'range',
    disabled: true
  }
}`,...B.parameters?.docs?.source}}}})))()}export{j as a,M as i,z as n,F as o,O as r,H as s,N as t};