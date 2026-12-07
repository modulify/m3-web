import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{a as n,i as r,rt as i,s as a}from"./iframe-snjZrOQZ.js";import{n as o,t as s}from"./icon-BT4O070x.js";import{c,l,n as u,o as d,s as f,t as p}from"./button-BIIw4JNC.js";import{n as m,t as h}from"./IconButtonStory-C0zz1Loe.js";var g=t({AppearanceMatrix:()=>O,DisabledStates:()=>k,IconAppearanceMatrix:()=>F,IconOnly:()=>w,IconSizeMatrix:()=>M,IconSquare:()=>j,IconStandard:()=>A,IconToggleable:()=>P,IconWidthMatrix:()=>N,SizeMatrix:()=>D,Square:()=>T,Toggleable:()=>E,WithLeadingIcon:()=>C,WithTextOnly:()=>S,__namedExportsOrder:()=>I,default:()=>x}),_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{a(),p(),s(),f(),m(),r(),{expect:_}=__STORYBOOK_MODULE_TEST__,{userEvent:v,within:y}=__STORYBOOK_MODULE_TEST__,b={"en-US":{share:`Share`,favorite:`Favorite`,favoriteDisabled:`Favorite, disabled`},"ru-RU":{share:`Поделиться`,favorite:`Избранное`,favoriteDisabled:`Избранное, недоступно`}},x={title:`Components/M3Button`,component:u,argTypes:{appearance:{control:`select`,options:d},size:{control:`select`,options:l},rounding:{control:`select`,options:c},width:{control:`select`,options:[`auto`,`narrow`,`medium`,`wide`]},toggleable:{control:`boolean`},selected:{control:`boolean`},disabled:{control:`boolean`}},args:{appearance:`filled`,size:`sm`,rounding:`round`,width:`auto`,toggleable:!1,selected:!1,disabled:!1},render:(e,{globals:t})=>({components:{M3Button:u},setup(){return{args:e,label:n(t.locale,b).share}},template:`<M3Button v-bind="args">{{ label }}</M3Button>`}),parameters:{layout:`centered`}},S={},C={render:(e,{globals:t})=>({components:{M3Button:u,M3Icon:o},setup(){return{args:e,label:n(t.locale,b).share}},template:`
        <M3Button v-bind="args">
            <M3Icon name="share" />
            {{ label }}
        </M3Button>
    `})},w={args:{width:`medium`},render:(e,{globals:t})=>({components:{IconButtonStory:h},setup(){return{args:e,label:n(t.locale,b).share}},template:`
        <IconButtonStory v-bind="args" :label="label" icon="share" />
    `}),play:async({canvasElement:e,globals:t})=>{let r=n(t.locale,b).share;await v.hover(y(e).getByRole(`button`,{name:r})),await _(await y(document.body).findByRole(`tooltip`)).toHaveClass(`m3-popper_shown`)}},T={args:{rounding:`square`}},E={render:(e,{globals:t})=>({components:{M3Button:u,M3Icon:o},setup(){return{args:e,selected:i(!1),label:n(t.locale,{"en-US":`Favorite`,"ru-RU":`Избранное`})}},template:`<M3Button v-bind="args" appearance="tonal" toggleable :selected="selected" @click="selected = !selected"><M3Icon name="favorite" />{{ label }}</M3Button>`})},D={render:(e,{globals:t})=>({components:{M3Button:u,M3Icon:o},setup(){return{sizes:l,label:n(t.locale,b).share}},template:`<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 16px;"><M3Button v-for="size in sizes" :key="size" :size="size"><M3Icon name="share" />{{ label }}</M3Button></div>`})},O={render:(e,{globals:t})=>({components:{M3Button:u,M3Icon:o},setup(){return{appearances:d,label:n(t.locale,b).share}},template:`
        <div style="display: grid; gap: 16px;">
            <div style="display: flex; flex-wrap: wrap; gap: 16px;">
                <M3Button
                    v-for="appearance in appearances"
                    :key="'text-' + appearance"
                    :appearance="appearance"
                >
                    {{ label }}
                </M3Button>
            </div>

            <div style="display: flex; flex-wrap: wrap; gap: 16px;">
                <M3Button
                    v-for="appearance in appearances"
                    :key="'icon-' + appearance"
                    :appearance="appearance"
                >
                    <M3Icon name="share" />
                    {{ label }}
                </M3Button>
            </div>
        </div>
    `})},k={render:(e,{globals:t})=>({components:{M3Button:u},setup(){return{appearances:d,label:n(t.locale,b).share}},template:`
        <div style="display: flex; flex-wrap: wrap; gap: 16px;">
            <M3Button
                v-for="appearance in appearances"
                :key="appearance"
                :appearance="appearance"
                disabled
            >
                {{ label }}
            </M3Button>
        </div>
    `})},A={args:{width:`medium`,appearance:`standard`},render:(e,{globals:t})=>({components:{IconButtonStory:h},setup(){return{args:e,label:n(t.locale,b).favorite}},template:`
        <IconButtonStory v-bind="args" :label="label" icon="favorite" />
    `})},j={args:{width:`medium`,rounding:`square`},render:(e,{globals:t})=>({components:{IconButtonStory:h},setup(){return{args:e,label:n(t.locale,b).favorite}},template:`
        <IconButtonStory v-bind="args" :label="label" icon="favorite" />
    `})},M={render:(e,{globals:t})=>({components:{IconButtonStory:h},setup(){return{sizes:[`xs`,`sm`,`md`,`lg`,`xl`],label:n(t.locale,b).favorite}},template:`
        <div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: center;">
            <IconButtonStory
                v-for="size in sizes"
                :key="size"
                :size="size"
                :label="label"
                icon="favorite"
                appearance="tonal"
                width="medium"
            />
        </div>
    `})},N={render:(e,{globals:t})=>({components:{IconButtonStory:h},setup(){return{widths:[`narrow`,`medium`,`wide`],label:n(t.locale,b).favorite}},template:`
        <div style="display: flex; gap: 16px; align-items: center;">
            <IconButtonStory
                v-for="width in widths"
                :key="width"
                :width="width"
                :label="label"
                icon="favorite"
                appearance="tonal"
            />
        </div>
    `})},P={args:{width:`medium`},argTypes:{toggleable:{control:!1},selected:{control:!1}},render:(e,{globals:t})=>({components:{IconButtonStory:h},setup(){let r=i(!1);return{args:e,label:n(t.locale,b).favorite,selected:r}},template:`
        <IconButtonStory
            v-bind="args"
            :selected="selected"
            :label="label"
            icon="favorite"
            toggleable
            @click="selected = !selected"
        />
    `})},F={render:(e,{globals:t})=>({components:{IconButtonStory:h},setup(){return{appearances:[`standard`,`filled`,`tonal`,`outlined`],text:n(t.locale,b)}},template:`
        <div style="display: grid; gap: 16px;">
            <div style="display: flex; flex-wrap: wrap; gap: 16px;">
                <IconButtonStory
                    v-for="appearance in appearances"
                    :key="appearance"
                    :appearance="appearance"
                    :label="text.favorite"
                    icon="favorite"
                    width="medium"
                />
            </div>

            <div style="display: flex; flex-wrap: wrap; gap: 16px;">
                <IconButtonStory
                    v-for="appearance in appearances"
                    :key="appearance + '-disabled'"
                    :appearance="appearance"
                    :label="text.favoriteDisabled"
                    icon="favorite"
                    width="medium"
                    disabled
                />
            </div>
        </div>
    `})},I=[`WithTextOnly`,`WithLeadingIcon`,`IconOnly`,`Square`,`Toggleable`,`SizeMatrix`,`AppearanceMatrix`,`DisabledStates`,`IconStandard`,`IconSquare`,`IconSizeMatrix`,`IconWidthMatrix`,`IconToggleable`,`IconAppearanceMatrix`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: (args: unknown, {
    globals
  }) => ({
    components: {
      M3Button,
      M3Icon
    },
    setup() {
      return {
        args,
        label: localize(globals.locale, messages).share
      };
    },
    template: \`
        <M3Button v-bind="args">
            <M3Icon name="share" />
            {{ label }}
        </M3Button>
    \`
  })
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    width: 'medium'
  },
  render: (args: unknown, {
    globals
  }) => ({
    components: {
      IconButtonStory
    },
    setup() {
      return {
        args,
        label: localize(globals.locale, messages).share
      };
    },
    template: \`
        <IconButtonStory v-bind="args" :label="label" icon="share" />
    \`
  }),
  play: async ({
    canvasElement,
    globals
  }) => {
    const label = localize(globals.locale, messages).share;
    await userEvent.hover(within(canvasElement).getByRole('button', {
      name: label
    }));
    await expect(await within(document.body).findByRole('tooltip')).toHaveClass('m3-popper_shown');
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    rounding: 'square'
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: (args: unknown, {
    globals
  }) => ({
    components: {
      M3Button,
      M3Icon
    },
    setup() {
      const selected = ref(false);
      return {
        args,
        selected,
        label: localize(globals.locale, {
          'en-US': 'Favorite',
          'ru-RU': 'Избранное'
        })
      };
    },
    template: '<M3Button v-bind="args" appearance="tonal" toggleable :selected="selected" @click="selected = !selected"><M3Icon name="favorite" />{{ label }}</M3Button>'
  })
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: (_args, {
    globals
  }) => ({
    components: {
      M3Button,
      M3Icon
    },
    setup() {
      return {
        sizes: values.sizes,
        label: localize(globals.locale, messages).share
      };
    },
    template: '<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 16px;"><M3Button v-for="size in sizes" :key="size" :size="size"><M3Icon name="share" />{{ label }}</M3Button></div>'
  })
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: (_args, {
    globals
  }) => ({
    components: {
      M3Button,
      M3Icon
    },
    setup() {
      return {
        appearances: values.appearances,
        label: localize(globals.locale, messages).share
      };
    },
    template: \`
        <div style="display: grid; gap: 16px;">
            <div style="display: flex; flex-wrap: wrap; gap: 16px;">
                <M3Button
                    v-for="appearance in appearances"
                    :key="'text-' + appearance"
                    :appearance="appearance"
                >
                    {{ label }}
                </M3Button>
            </div>

            <div style="display: flex; flex-wrap: wrap; gap: 16px;">
                <M3Button
                    v-for="appearance in appearances"
                    :key="'icon-' + appearance"
                    :appearance="appearance"
                >
                    <M3Icon name="share" />
                    {{ label }}
                </M3Button>
            </div>
        </div>
    \`
  })
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: (_args, {
    globals
  }) => ({
    components: {
      M3Button
    },
    setup() {
      return {
        appearances: values.appearances,
        label: localize(globals.locale, messages).share
      };
    },
    template: \`
        <div style="display: flex; flex-wrap: wrap; gap: 16px;">
            <M3Button
                v-for="appearance in appearances"
                :key="appearance"
                :appearance="appearance"
                disabled
            >
                {{ label }}
            </M3Button>
        </div>
    \`
  })
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    width: 'medium',
    appearance: 'standard'
  },
  render: (args: unknown, {
    globals
  }) => ({
    components: {
      IconButtonStory
    },
    setup() {
      return {
        args,
        label: localize(globals.locale, messages).favorite
      };
    },
    template: \`
        <IconButtonStory v-bind="args" :label="label" icon="favorite" />
    \`
  })
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    width: 'medium',
    rounding: 'square'
  },
  render: (args: unknown, {
    globals
  }) => ({
    components: {
      IconButtonStory
    },
    setup() {
      return {
        args,
        label: localize(globals.locale, messages).favorite
      };
    },
    template: \`
        <IconButtonStory v-bind="args" :label="label" icon="favorite" />
    \`
  })
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: (_args, {
    globals
  }) => ({
    components: {
      IconButtonStory
    },
    setup() {
      return {
        sizes: ['xs', 'sm', 'md', 'lg', 'xl'],
        label: localize(globals.locale, messages).favorite
      };
    },
    template: \`
        <div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: center;">
            <IconButtonStory
                v-for="size in sizes"
                :key="size"
                :size="size"
                :label="label"
                icon="favorite"
                appearance="tonal"
                width="medium"
            />
        </div>
    \`
  })
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: (_args, {
    globals
  }) => ({
    components: {
      IconButtonStory
    },
    setup() {
      return {
        widths: ['narrow', 'medium', 'wide'],
        label: localize(globals.locale, messages).favorite
      };
    },
    template: \`
        <div style="display: flex; gap: 16px; align-items: center;">
            <IconButtonStory
                v-for="width in widths"
                :key="width"
                :width="width"
                :label="label"
                icon="favorite"
                appearance="tonal"
            />
        </div>
    \`
  })
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
  render: (args: unknown, {
    globals
  }) => ({
    components: {
      IconButtonStory
    },
    setup() {
      const selected = ref(false);
      return {
        args,
        label: localize(globals.locale, messages).favorite,
        selected
      };
    },
    template: \`
        <IconButtonStory
            v-bind="args"
            :selected="selected"
            :label="label"
            icon="favorite"
            toggleable
            @click="selected = !selected"
        />
    \`
  })
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: (_args, {
    globals
  }) => ({
    components: {
      IconButtonStory
    },
    setup() {
      return {
        appearances: ['standard', 'filled', 'tonal', 'outlined'],
        text: localize(globals.locale, messages)
      };
    },
    template: \`
        <div style="display: grid; gap: 16px;">
            <div style="display: flex; flex-wrap: wrap; gap: 16px;">
                <IconButtonStory
                    v-for="appearance in appearances"
                    :key="appearance"
                    :appearance="appearance"
                    :label="text.favorite"
                    icon="favorite"
                    width="medium"
                />
            </div>

            <div style="display: flex; flex-wrap: wrap; gap: 16px;">
                <IconButtonStory
                    v-for="appearance in appearances"
                    :key="appearance + '-disabled'"
                    :appearance="appearance"
                    :label="text.favoriteDisabled"
                    icon="favorite"
                    width="medium"
                    disabled
                />
            </div>
        </div>
    \`
  })
}`,...F.parameters?.docs?.source}}}})))()}export{L as n,g as t};