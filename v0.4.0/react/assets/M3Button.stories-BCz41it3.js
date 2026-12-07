import{a as e,n as t,r as n}from"./rolldown-runtime-sJBDdmOt.js";import{t as r}from"./react-BGJ90fIb.js";import{a as i,i as a}from"./iframe-Bi7qnuE_.js";import{t as o}from"./jsx-runtime-MKhVqBIO.js";import{r as s,t as c}from"./icon-LW6yb8Dz.js";import{n as l,t as u}from"./button-CKhrCSda.js";import{n as d,t as f}from"./IconButtonExample-BnwsI1Al.js";var p,m,h;function g(){return(g=t((()=>{p=[`elevated`,`filled`,`outlined`,`standard`,`text`,`tonal`],m=[`xs`,`sm`,`md`,`lg`,`xl`],h=[`round`,`square`]})))()}var _=n({AppearanceMatrix:()=>j,DisabledStates:()=>M,IconAppearanceMatrix:()=>R,IconOnly:()=>D,IconSizeMatrix:()=>F,IconSquare:()=>P,IconStandard:()=>N,IconToggleable:()=>L,IconWidthMatrix:()=>I,SizeMatrix:()=>A,Square:()=>O,Toggleable:()=>k,WithLeadingIcon:()=>E,WithTextOnly:()=>T,__namedExportsOrder:()=>z,default:()=>w}),v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=t((()=>{v=e(r(),1),u(),c(),g(),d(),a(),y=o(),{expect:b,userEvent:x,within:S}=__STORYBOOK_MODULE_TEST__,C={"en-US":{share:`Share`,favorite:`Favorite`,favoriteDisabled:`Favorite, disabled`},"ru-RU":{share:`Поделиться`,favorite:`Избранное`,favoriteDisabled:`Избранное, недоступно`}},w={title:`Components/M3Button`,component:l,argTypes:{appearance:{control:`select`,options:p},size:{control:`select`,options:m},rounding:{control:`select`,options:h},width:{control:`select`,options:[`auto`,`narrow`,`medium`,`wide`]},toggleable:{control:`boolean`},selected:{control:`boolean`},href:{control:`text`},disabled:{control:`boolean`}},args:{appearance:`filled`,size:`sm`,rounding:`round`,width:`auto`,toggleable:!1,selected:!1,disabled:!1},render:(e,{globals:t})=>(0,y.jsx)(l,{...e,children:i(t.locale,C).share}),parameters:{layout:`centered`}},T={},E={render:(e,{globals:t})=>(0,y.jsxs)(l,{...e,children:[(0,y.jsx)(s,{name:`share`}),` `,i(t.locale,C).share]})},D={args:{width:`medium`},render:(e,{globals:t})=>(0,y.jsx)(f,{icon:`share`,label:i(t.locale,C).share,...e}),play:async({canvasElement:e})=>{await x.hover(S(e).getByRole(`button`)),await b(await S(document.body).findByRole(`tooltip`)).toHaveClass(`m3-popper_shown`)}},O={args:{rounding:`square`}},k={render:(e,{globals:t})=>(0,y.jsx)(()=>{let[n,r]=(0,v.useState)(!1),a={...e,appearance:`tonal`,toggleable:!0,selected:n};return(0,y.jsxs)(l,{...a,onClick:()=>r(!n),children:[(0,y.jsx)(s,{name:`favorite`}),` `,i(t.locale,{"en-US":`Favorite`,"ru-RU":`Избранное`})]})},{})},A={render:(e,{globals:t})=>(0,y.jsx)(`div`,{className:`flex-row flex-wrap gap-4`,children:m.map(e=>(0,y.jsxs)(l,{size:e,children:[(0,y.jsx)(s,{name:`share`}),` `,i(t.locale,C).share]},e))})},j={render:(e,{globals:t})=>{let n=i(t.locale,C),r={display:`grid`,gap:`16px`},a={display:`flex`,flexWrap:`wrap`,gap:`16px`};return(0,y.jsxs)(`div`,{style:r,children:[(0,y.jsx)(`div`,{style:a,children:p.map(e=>(0,y.jsx)(l,{appearance:e,children:n.share},e))}),(0,y.jsx)(`div`,{style:a,children:p.map(e=>(0,y.jsxs)(l,{appearance:e,children:[(0,y.jsx)(s,{name:`share`}),` `,n.share]},e))})]})}},M={render:(e,{globals:t})=>{let n=i(t.locale,C);return(0,y.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`16px`},children:p.map(e=>(0,y.jsx)(l,{appearance:e,disabled:!0,children:n.share},e))})}},N={args:{width:`medium`,appearance:`standard`},render:(e,{globals:t})=>(0,y.jsx)(f,{icon:`favorite`,label:i(t.locale,C).favorite,...e})},P={args:{width:`medium`,rounding:`square`},render:(e,{globals:t})=>(0,y.jsx)(f,{icon:`favorite`,label:i(t.locale,C).favorite,...e})},F={render:(e,{globals:t})=>(0,y.jsx)(`div`,{className:`flex-row flex-wrap gap-4`,children:[`xs`,`sm`,`md`,`lg`,`xl`].map(e=>(0,y.jsx)(f,{size:e,appearance:`tonal`,width:`medium`,icon:`favorite`,label:i(t.locale,C).favorite},e))})},I={render:(e,{globals:t})=>(0,y.jsx)(`div`,{className:`flex-row gap-4`,children:[`narrow`,`medium`,`wide`].map(e=>(0,y.jsx)(f,{width:e,appearance:`tonal`,icon:`favorite`,label:i(t.locale,C).favorite},e))})},L={args:{width:`medium`},argTypes:{toggleable:{control:!1},selected:{control:!1}},render:({toggleable:e,selected:t,onClick:n,...r},{globals:a})=>(0,y.jsx)(()=>{let[e,t]=(0,v.useState)(!1),n={...r,toggleable:!0,selected:e};return(0,y.jsx)(f,{icon:`favorite`,label:i(a.locale,C).favorite,...n,onClick:()=>t(e=>!e)})},{})},R={render:(e,{globals:t})=>{let n=i(t.locale,C),r={display:`flex`,flexWrap:`wrap`,gap:`16px`},a={display:`grid`,gap:`16px`},o=[`standard`,`filled`,`tonal`,`outlined`];return(0,y.jsxs)(`div`,{style:a,children:[(0,y.jsx)(`div`,{style:r,children:o.map(e=>(0,y.jsx)(f,{appearance:e,width:`medium`,icon:`favorite`,label:n.favorite},e))}),(0,y.jsx)(`div`,{style:r,children:o.map(e=>(0,y.jsx)(f,{appearance:e,disabled:!0,width:`medium`,icon:`favorite`,label:n.favoriteDisabled},e))})]})}},z=[`WithTextOnly`,`WithLeadingIcon`,`IconOnly`,`Square`,`Toggleable`,`SizeMatrix`,`AppearanceMatrix`,`DisabledStates`,`IconStandard`,`IconSquare`,`IconSizeMatrix`,`IconWidthMatrix`,`IconToggleable`,`IconAppearanceMatrix`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: (args, {
    globals
  }) => <M3Button {...args}>
      <M3Icon name="share" /> {localize(globals.locale, messages).share}
    </M3Button>
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    width: 'medium'
  },
  render: (args, {
    globals
  }) => <IconButtonExample icon="share" label={localize(globals.locale, messages).share} {...args} />,
  play: async ({
    canvasElement
  }) => {
    await userEvent.hover(within(canvasElement).getByRole('button'));
    await expect(await within(document.body).findByRole('tooltip')).toHaveClass('m3-popper_shown');
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    rounding: 'square'
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: (args, {
    globals
  }) => {
    const Toggle = () => {
      const [selected, setSelected] = useState(false);
      const toggleArgs = {
        ...args,
        appearance: 'tonal' as const,
        toggleable: true,
        selected
      };
      return <M3Button {...toggleArgs} onClick={() => setSelected(!selected)}>
          <M3Icon name="favorite" /> {localize(globals.locale, {
          'en-US': 'Favorite',
          'ru-RU': 'Избранное'
        })}
        </M3Button>;
    };
    return <Toggle />;
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: (_args, {
    globals
  }) => <div className="flex-row flex-wrap gap-4">
      {values.sizes.map(size => <M3Button key={size} size={size}>
          <M3Icon name="share" /> {localize(globals.locale, messages).share}
        </M3Button>)}
    </div>
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: (_args, {
    globals
  }) => {
    const text = localize(globals.locale, messages);
    const stack = {
      display: 'grid',
      gap: '16px'
    } satisfies CSSProperties;
    const row = {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '16px'
    } satisfies CSSProperties;
    return <div style={stack}>
        <div style={row}>
          {values.appearances.map(appearance => <M3Button key={appearance} appearance={appearance}>
              {text.share}
            </M3Button>)}
        </div>

        <div style={row}>
          {values.appearances.map(appearance => <M3Button key={appearance} appearance={appearance}>
              <M3Icon name="share" /> {text.share}
            </M3Button>)}
        </div>
      </div>;
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: (_args, {
    globals
  }) => {
    const text = localize(globals.locale, messages);
    const row = {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '16px'
    } satisfies CSSProperties;
    return <div style={row}>
        {values.appearances.map(appearance => <M3Button key={appearance} appearance={appearance} disabled={true}>
            {text.share}
          </M3Button>)}
      </div>;
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    width: 'medium',
    appearance: 'standard'
  },
  render: (args, {
    globals
  }) => <IconButtonExample icon="favorite" label={localize(globals.locale, messages).favorite} {...args} />
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    width: 'medium',
    rounding: 'square'
  },
  render: (args, {
    globals
  }) => <IconButtonExample icon="favorite" label={localize(globals.locale, messages).favorite} {...args} />
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: (_args, {
    globals
  }) => <div className="flex-row flex-wrap gap-4">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map(size => <IconButtonExample key={size} size={size} appearance="tonal" width="medium" icon="favorite" label={localize(globals.locale, messages).favorite} />)}
    </div>
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: (_args, {
    globals
  }) => <div className="flex-row gap-4">
      {(['narrow', 'medium', 'wide'] as const).map(width => <IconButtonExample key={width} width={width} appearance="tonal" icon="favorite" label={localize(globals.locale, messages).favorite} />)}
    </div>
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    width: 'medium'
  },
  argTypes: {
    toggleable: {
      control: false
    },
    selected: {
      control: false
    }
  },
  render: ({
    toggleable: _toggleable,
    selected: _selected,
    onClick: _onClick,
    ...args
  }, {
    globals
  }) => {
    const IconButtonToggleable = () => {
      const [selected, setSelected] = useState(false);
      const buttonProps = {
        ...args,
        toggleable: true,
        selected
      };
      return <IconButtonExample icon="favorite" label={localize(globals.locale, messages).favorite} {...buttonProps} onClick={() => setSelected(current => !current)} />;
    };
    return <IconButtonToggleable />;
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: (_args, {
    globals
  }) => {
    const text = localize(globals.locale, messages);
    const row = {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '16px'
    } satisfies CSSProperties;
    const stack = {
      display: 'grid',
      gap: '16px'
    } satisfies CSSProperties;
    const appearances = ['standard', 'filled', 'tonal', 'outlined'] as const;
    return <div style={stack}>
        <div style={row}>
          {appearances.map(appearance => <IconButtonExample key={appearance} appearance={appearance} width="medium" icon="favorite" label={text.favorite} />)}
        </div>

        <div style={row}>
          {appearances.map(appearance => <IconButtonExample key={appearance} appearance={appearance} disabled={true} width="medium" icon="favorite" label={text.favoriteDisabled} />)}
        </div>
      </div>;
  }
}`,...R.parameters?.docs?.source}}}})))()}export{B as n,_ as t};