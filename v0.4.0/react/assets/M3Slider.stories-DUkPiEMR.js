import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-BGJ90fIb.js";import{a as r,i}from"./iframe-Bi7qnuE_.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{B as o,N as s,V as c,l,t as u,z as ee}from"./hooks-Bw5-EmDM.js";import{n as d,t as te}from"./styling-gIgWpKuq.js";import{r as ne,t as re}from"./icon-LW6yb8Dz.js";import{n as f,t as ie}from"./events-CfIvXU-W.js";var p,m,ae,h,g,_,oe,se,v,y,ce,le,b;function x(){return(x=e((()=>{p=n(),f(),c(),te(),u(),m=a(),ae=e=>({...e.label?{"aria-label":e.label}:{},...e.labelledBy?{"aria-labelledby":e.labelledBy}:{}}),h=(e,[t,n])=>Math.max(Math.min(n,e),t),g=(e,t)=>Math.abs(e-t),_=(e,[t,n])=>g(e,t)<g(e,n)||t===n&&e<t,oe=(e,[t,n])=>t<=e&&e<=n,se=(e,t)=>t===`vertical`?[e.top,e.bottom]:[e.left,e.right],v=e=>({"--percentage":`${e}%`}),y=(e,t)=>({"--start":`${e}%`,"--percentage":`${t}%`}),ce=(e,t)=>{let n=`touches`in e?e.touches[0]:null;return t===`vertical`?`clientY`in e?e.clientY:n?.clientY??null:`clientX`in e?e.clientX:n?.clientX??null},le=(e,t,n)=>t===`vertical`?e===`ArrowDown`?-1:+(e===`ArrowUp`):e===`ArrowLeft`?n?1:-1:e===`ArrowRight`?n?-1:1:0,b=o(function({ref:e,type:t=`single`,value:n=null,min:r=0,max:i=100,step:a=0,disabled:o=!1,orientation:c=`horizontal`,size:u=`xs`,ariaHandle:te={},ariaHandleMin:ne={},ariaHandleMax:re={},insetIcon:f,valueIndicator:b=!1,stopIndicators:x=`ends`,className:S=``,onKeyDown:ue=()=>{},onKeyUp:C=()=>{},onUpdate:w=e=>{},...T},{expose:de}){let E=(0,p.useRef)(null);de(s(E));let[D,O]=(0,p.useState)({min:null,max:null}),[k,A]=(0,p.useState)(null),[j,M]=(0,p.useState)(0),N=(0,p.useRef)({space:!1}),P=(0,p.useRef)(null),F=(0,p.useRef)(null),I=(0,p.useRef)(null),L=(0,p.useRef)(null),fe=(0,p.useRef)([]),pe=ee(),me=ee(),he=ee(),R=Math.max(a,0),z=(0,p.useMemo)(()=>{if(Array.isArray(n))return n;let e=t===`centered`?h(0,[r,i]):i;return n===null?[r,e]:[n,n]},[i,r,n,t]),B=(0,p.useCallback)(e=>{let t=i-r;return t===0?0:100*(h(e,[r,i])-r)/t},[i,r]),V=(0,p.useMemo)(()=>{let[e,t]=z;return{min:D.min??B(e),max:D.max??B(t)}},[z,D.max,D.min,B]),ge=B(0),H=t===`range`?V.min:t===`centered`?Math.min(ge,V.max):0,U=t===`centered`?Math.max(ge,V.max):V.max,_e=(0,p.useMemo)(()=>{let e=j||320,t=(u===`xl`?32:24)+20;return(U-H)*e/100+2>=t?`active`:(100-U)*e/100+2>=t?`inactive`:null},[U,H,u,j]),W=(0,p.useMemo)(()=>{let e=[];if(R>0){let t=r+R;for(;t<i;)e.push(t),t+=R}return e},[i,r,R]),ve=(0,p.useCallback)(e=>{if(R>0){let t=r;for(;t+R<e;)t+=R;let n=t+R;return g(e,t)<g(e,n)?t:n}return e},[r,R]),ye=(0,p.useCallback)(e=>{let t=P.current;if(!t)return null;let n=t.getBoundingClientRect(),r=c===`vertical`,i=r?t.offsetHeight:t.offsetWidth,a=ce(e,c);if(i<=0||a===null)return null;let o=r||getComputedStyle(t).direction===`rtl`?((r?n.bottom:n.right)-a)/i:(a-n.left)/i;return h(o,[0,1])},[c]),G=(0,p.useCallback)(e=>{let t=ye(e);return t===null?null:ve(r+(i-r)*t)},[ye,i,r,ve]),K=(0,p.useCallback)(e=>{let t=g(r,i)/100;return R>0?R:e?10*t:t},[i,r,R]),q=(0,p.useCallback)((e,t)=>{let n=typeof t==`boolean`?K(t):t,r=e+n;return g(r,i)<n?i:r},[i,K]),J=(0,p.useCallback)((e,t)=>{let n=h(e,[r,i]);if(t>0){let e=r;for(;e+t<n;)e+=t;return[e,q(e,t)]}return[n,n]},[i,r,q]),Y=(0,p.useCallback)(e=>{pe.request(()=>{O(t=>({...t,[e]:null}))})},[pe]),X=(0,p.useCallback)(e=>{if(t===`range`){let[t]=z;w([t,Math.max(t,e)])}else w(e)},[z,w,t]),Z=(0,p.useCallback)(e=>{let[,t]=z;w([Math.min(e,t),t])},[z,w]),be=(0,p.useCallback)(()=>{o||w(t===`range`?[z[0],i]:i)},[z,t,i,o,w]),xe=(0,p.useCallback)(()=>{o||w(t===`range`?[r,z[1]]:r)},[z,t,r,o,w]),Se=(0,p.useCallback)((e,n)=>{if(o||fe.current[n]?.classList.contains(`m3-slider__notch_hidden`))return;if(t!==`range`){w(e);return}let[r,i]=z;w(_(e,[r,i])?[e,i]:[r,e])},[z,o,w,t]),Ce=(0,p.useCallback)(e=>{if(o||e.target.closest(`.m3-slider__handle, .m3-slider__notch`))return;let n=G(e.nativeEvent);if(n===null)return;if(t!==`range`){w(n);return}let[r,i]=z;w(_(n,[r,i])?[n,i]:[r,n])},[z,o,G,w,t]),we=(0,p.useCallback)(e=>{if(o)return;let[,t]=z,[n,a]=J(t,K(N.current.space)),s=getComputedStyle(e.currentTarget).direction===`rtl`,l=le(e.code,c,s);l<0?X(n):l>0?X(a===t?q(a,N.current.space):a):e.code===`End`?X(i):e.code===`Home`&&X(r),(l!==0||e.code===`Home`||e.code===`End`)&&e.preventDefault()},[z,o,i,r,c,q,J,X,K]),Te=(0,p.useCallback)(e=>{if(o)return;let[t]=z,[n,a]=J(t,K(N.current.space)),s=getComputedStyle(e.currentTarget).direction===`rtl`,l=le(e.code,c,s);l<0?Z(n):l>0?Z(a===t?q(a,N.current.space):a):e.code===`End`?Z(i):e.code===`Home`&&Z(r),(l!==0||e.code===`Home`||e.code===`End`)&&e.preventDefault()},[z,o,i,r,c,q,J,Z,K]),Ee=(0,p.useCallback)(e=>{let n=G(e),[r]=z;n!==null&&(t===`range`&&n<r?(A(`min`),O({min:B(n),max:null}),w([n,r]),Y(`min`)):(O(e=>({...e,max:B(n)})),X(n),Y(`max`)))},[z,t,G,B,Y,X,w]),De=(0,p.useCallback)(e=>{if(t!==`range`)return;let n=G(e),[,r]=z;n!==null&&(n>r?(A(`max`),O({min:null,max:B(n)}),w([r,n]),Y(`max`)):(O(e=>({...e,min:B(n)})),Z(n),Y(`min`)))},[z,t,G,B,Y,Z,w]),Q=(0,p.useCallback)(()=>{let e=F.current?.getBoundingClientRect(),t=I.current?.getBoundingClientRect(),n=L.current?.getBoundingClientRect(),r=e=>{let[t,n]=se(e,c);return n>t?(t+n)/2:null};fe.current.forEach(i=>{if(!i)return;let a=i.firstElementChild?.getBoundingClientRect();if(!a)return;let o=c===`vertical`?(a.top+a.bottom)/2:(a.left+a.right)/2,s=t&&r(t),l=n&&r(n),u=s!=null&&g(o,s)<10||l!=null&&g(o,l)<10;i.classList.toggle(`m3-slider__notch_active`,!!e&&oe(o,se(e,c))),i.classList.toggle(`m3-slider__notch_hidden`,!!u),i.setAttribute(`aria-hidden`,u?`true`:`false`)})},[c]),Oe=(0,p.useCallback)(()=>{me.request(()=>{let e=P.current;e&&M(c===`vertical`?e.offsetHeight:e.offsetWidth),Q()})},[c,me,Q]);l([P,F,I,L],Oe);let $=(0,p.useCallback)((e,t)=>{fe.current[e]=t},[]);return(0,p.useEffect)(()=>{if(!k||o)return;let e=e=>{k===`max`?Ee(e):De(e)},t=()=>A(null);return window.addEventListener(`mousemove`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`touchmove`,e),window.addEventListener(`touchcancel`,t),window.addEventListener(`touchend`,t),()=>{window.removeEventListener(`mousemove`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`touchmove`,e),window.removeEventListener(`touchcancel`,t),window.removeEventListener(`touchend`,t)}},[o,k,Ee,De]),(0,p.useEffect)(()=>{o&&A(null)},[o]),(0,p.useEffect)(()=>(he.request(Q),he.cancel),[z,D.max,D.min,he,x,W,Q]),(0,m.jsx)(`div`,{ref:E,className:d([S,{"m3-slider":!0,"m3-slider_range":t===`range`,"m3-slider_centered":t===`centered`,"m3-slider_negative":t===`centered`&&V.max<ge,"m3-slider_vertical":c===`vertical`,"m3-slider_sm":u===`sm`,"m3-slider_md":u===`md`,"m3-slider_lg":u===`lg`,"m3-slider_xl":u===`xl`,"m3-slider_stepped":R>0,"m3-slider_disabled":o}]),role:`group`,...T,onKeyDown:ie(e=>{e.code===`Space`&&(N.current.space=!0)},ue),onKeyUp:ie(e=>{e.code===`Space`&&(N.current.space=!1)},C),children:(0,m.jsxs)(`div`,{ref:P,className:`m3-slider__track`,onClick:Ce,children:[x!==`none`&&(0,m.jsxs)(`div`,{className:`m3-slider__scale`,children:[(0,m.jsx)(`div`,{ref:e=>$(0,e),"aria-label":String(r),style:v(0),role:`button`,className:`m3-slider__notch`,onClick:xe,children:(0,m.jsx)(`div`,{className:`m3-slider__notch-control`})}),x===`all`&&W.map((e,t)=>(0,m.jsx)(`div`,{ref:e=>$(t+1,e),"aria-label":String(e),style:v(B(e)),role:`button`,className:`m3-slider__notch`,onClick:()=>Se(e,t+1),children:(0,m.jsx)(`div`,{className:`m3-slider__notch-control`})},e)),(0,m.jsx)(`div`,{ref:e=>$(x===`all`?W.length+1:1,e),"aria-label":String(i),style:v(100),role:`button`,className:`m3-slider__notch`,onClick:be,children:(0,m.jsx)(`div`,{className:`m3-slider__notch-control`})})]}),t===`range`?(0,m.jsxs)(`div`,{style:v(V.min),className:d({"m3-slider__value":!0,"m3-slider__value_min":!0,"m3-slider__value_pressed":k===`min`&&!o}),onTransitionEnd:Q,children:[(0,m.jsx)(`div`,{ref:L,"aria-valuemin":r,"aria-valuemax":z[1],"aria-valuenow":z[0],"aria-orientation":c,"aria-disabled":o?`true`:`false`,tabIndex:0,role:`slider`,className:`m3-slider__handle`,...ae(ne),onKeyDown:Te,onMouseDown:e=>{!o&&e.button===0&&A(`min`)},onTouchStart:()=>{o||A(`min`)}}),b&&k===`min`&&!o?(0,m.jsx)(`span`,{className:`m3-slider__indicator`,"aria-hidden":`true`,children:(0,m.jsx)(`span`,{className:`m3-slider__indicator-text`,title:String(z[0]),children:z[0]})}):null]}):null,(0,m.jsxs)(`div`,{style:v(V.max),className:d({"m3-slider__value":!0,"m3-slider__value_max":!0,"m3-slider__value_pressed":k===`max`&&!o}),onTransitionEnd:Q,children:[(0,m.jsx)(`div`,{ref:I,"aria-valuemin":t===`range`?z[0]:r,"aria-valuemax":i,"aria-valuenow":z[1],"aria-orientation":c,"aria-disabled":o?`true`:`false`,tabIndex:0,role:`slider`,className:`m3-slider__handle`,...ae({...te,...re}),onKeyDown:we,onMouseDown:e=>{!o&&e.button===0&&A(`max`)},onTouchStart:()=>{o||A(`max`)}}),b&&k===`max`&&!o?(0,m.jsx)(`span`,{className:`m3-slider__indicator`,"aria-hidden":`true`,children:(0,m.jsx)(`span`,{className:`m3-slider__indicator-text`,title:String(z[1]),children:z[1]})}):null]}),t===`single`?null:(0,m.jsx)(`div`,{style:y(0,H),className:d({"m3-slider__filler":!0,"m3-slider__filler_min":!0,"m3-slider__filler_empty":H===0})}),(0,m.jsx)(`div`,{ref:F,style:y(H,U-H),className:d({"m3-slider__filler":!0,"m3-slider__filler_active":!0,"m3-slider__filler_empty":H===U}),children:f&&t===`single`&&_e===`active`&&u!==`xs`&&u!==`sm`?(0,m.jsx)(`span`,{className:`m3-slider__icon`,"aria-hidden":`true`,children:f}):null}),(0,m.jsx)(`div`,{style:y(U,100-U),className:d({"m3-slider__filler":!0,"m3-slider__filler_max":!0,"m3-slider__filler_empty":U===100}),children:f&&t===`single`&&_e===`inactive`&&u!==`xs`&&u!==`sm`?(0,m.jsx)(`span`,{className:`m3-slider__icon`,"aria-hidden":`true`,children:f}):null})]})})})})))()}function S(){return(S=e((()=>{x()})))()}var ue=t({Centered:()=>O,DisabledRange:()=>F,DiscreteSingle:()=>P,InsetIcon:()=>j,Range:()=>D,Single:()=>E,Sizes:()=>A,ValueIndicator:()=>M,Vertical:()=>k,WithoutStops:()=>N,__namedExportsOrder:()=>I,default:()=>de}),C,w,T,de,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{C=n(),re(),S(),i(),w=a(),T=({value:e,style:t,onUpdate:n,...r})=>{let[i,a]=(0,C.useState)(r.type===`range`?[25,75]:r.type===`centered`?-25:50);return(0,C.useEffect)(()=>{a(r.type===`range`?[25,75]:r.type===`centered`?-25:50)},[r.type]),(0,w.jsx)(b,{value:i,style:r.orientation===`vertical`?{height:240}:{width:320},...r,onUpdate:e=>a(e)})},de={title:`Components/M3Slider`,component:b,argTypes:{type:{control:!1},value:{control:!1},step:{control:`number`},onUpdate:{control:!1}},args:{type:`single`,step:0},render:(e,{globals:t})=>{let n=r(t.locale,{"en-US":{maximum:`Maximum`,minimum:`Minimum`},"ru-RU":{maximum:`Максимум`,minimum:`Минимум`}}),i={...e,ariaHandleMax:e.type===`range`?{label:n.maximum}:e.ariaHandleMax,ariaHandleMin:e.type===`range`?{label:n.minimum}:e.ariaHandleMin};return(0,w.jsx)(T,{...i})},parameters:{layout:`centered`}},E={args:{type:`single`,ariaHandle:{label:`Value`}}},E.render=(e,{globals:t})=>{let n=r(t.locale,{"en-US":`Value`,"ru-RU":`Значение`});return(0,w.jsx)(T,{...e,ariaHandle:{label:n}})},D={args:{type:`range`}},O={args:{type:`centered`,min:-50,max:50,ariaHandle:{label:`Balance`}}},k={args:{type:`single`,orientation:`vertical`,ariaHandle:{label:`Level`}}},A={render:e=>(0,w.jsx)(`div`,{style:{display:`grid`,gap:24},children:[`xs`,`sm`,`md`,`lg`,`xl`].map(t=>(0,w.jsx)(T,{...e,size:t,ariaHandle:{label:t}},t))})},j={render:e=>(0,w.jsx)(T,{...e,size:`md`,insetIcon:(0,w.jsx)(ne,{name:`volume_up`}),ariaHandle:{label:`Volume`}})},M={args:{type:`range`,valueIndicator:!0}},N={args:{stopIndicators:`none`,ariaHandle:{label:`Volume`}}},P={args:{type:`single`,step:10,stopIndicators:`all`,ariaHandle:{label:`Volume`}}},P.render=(e,{globals:t})=>{let n=r(t.locale,{"en-US":`Volume`,"ru-RU":`Громкость`});return(0,w.jsx)(T,{...e,ariaHandle:{label:n}})},F={args:{type:`range`,disabled:!0}},I=[`Single`,`Range`,`Centered`,`Vertical`,`Sizes`,`InsetIcon`,`ValueIndicator`,`WithoutStops`,`DiscreteSingle`,`DisabledRange`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'single',
    ariaHandle: {
      label: 'Value'
    }
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'range'
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'centered',
    min: -50,
    max: 50,
    ariaHandle: {
      label: 'Balance'
    }
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'single',
    orientation: 'vertical',
    ariaHandle: {
      label: 'Level'
    }
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'grid',
    gap: 24
  }}>
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map(size => <M3SliderStory key={size} {...{
      ...args,
      size,
      ariaHandle: {
        label: size
      }
    }} />)}
    </div>
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: args => <M3SliderStory {...{
    ...args,
    size: 'md',
    insetIcon: <M3Icon name="volume_up" />,
    ariaHandle: {
      label: 'Volume'
    }
  }} />
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'range',
    valueIndicator: true
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    stopIndicators: 'none',
    ariaHandle: {
      label: 'Volume'
    }
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'single',
    step: 10,
    stopIndicators: 'all',
    ariaHandle: {
      label: 'Volume'
    }
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'range',
    disabled: true
  }
}`,...F.parameters?.docs?.source}}}})))()}export{E as a,D as i,P as n,A as o,ue as r,L as s,O as t};