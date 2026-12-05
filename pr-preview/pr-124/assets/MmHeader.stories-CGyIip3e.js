import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ht as t,Vt as n}from"./iframe-tnsFUTjn.js";import{n as r,t as i}from"./MmHeader-DogEFALi.js";import{n as a,t as o}from"./MmButton-3Ejdt5a8.js";var s,c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),r(),a(),t(),{fn:s}=__STORYBOOK_MODULE_TEST__,c=`data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2228%22%20height%3D%2228%22%20viewBox%3D%220%200%2028%2028%22%3E%3Crect%20width%3D%2228%22%20height%3D%2228%22%20rx%3D%226%22%20fill%3D%22%232563eb%22%2F%3E%3Ccircle%20cx%3D%2214%22%20cy%3D%2214%22%20r%3D%227%22%20fill%3D%22%23ffffff%22%2F%3E%3C%2Fsvg%3E`,l=s(),u={title:`Atoms/Header`,component:i,tags:[`autodocs`],args:{title:`Example App`,logo:null},argTypes:{title:{control:`text`,description:`Heading displayed in the header.`},logo:{control:`text`,description:`Optional logo image URL.`}},parameters:{layout:`centered`},decorators:[()=>({template:`
        <div style="width: 380px; max-width: 100%;">
          <story />
        </div>
      `})]},d={},f={args:{title:`Dashboard`}},p={args:{title:`Example App`,logo:c}},m={args:{title:`Dashboard`},render:e=>({components:{MmHeader:i,MmButton:o},setup(){return{args:e,onAction:l}},template:`
      <MmHeader v-bind="args">
        <template #actions>
          <MmButton
            variant="secondary"
            size="small"
            icon="settings"
            icon-only
            aria-label="Open preferences"
            title="Open preferences"
            @click="onAction('preferences')"
          />
        </template>
      </MmHeader>
    `})},h={args:{title:`Dashboard`,logo:c},render:e=>({components:{MmHeader:i,MmButton:o},setup(){return{args:e,onAction:l}},template:`
      <MmHeader v-bind="args">
        <template #actions>
          <MmButton
            variant="secondary"
            size="small"
            icon="search"
            icon-only
            aria-label="Search"
            title="Search"
            @click="onAction('search')"
          />
          <MmButton
            variant="secondary"
            size="small"
            icon="settings"
            icon-only
            aria-label="Open preferences"
            title="Open preferences"
            @click="onAction('preferences')"
          />
        </template>
      </MmHeader>
    `})},g={args:{title:`A Very Long Application Title That Needs to Wrap Within a Narrow Header`,logo:c}},_={args:{title:`Preferences`,logo:null}},v=[`Playground`,`Default`,`WithLogo`,`WithActions`,`MultipleActions`,`LongTitle`,`WithoutLogo`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Dashboard',
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Example App',
    logo: exampleLogo,
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Dashboard',
  },
  render: (args) => ({
    components: { MmHeader, MmButton },
    setup() {
      return { args, onAction }
    },
    template: \`
      <MmHeader v-bind="args">
        <template #actions>
          <MmButton
            variant="secondary"
            size="small"
            icon="settings"
            icon-only
            aria-label="Open preferences"
            title="Open preferences"
            @click="onAction('preferences')"
          />
        </template>
      </MmHeader>
    \`,
  }),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Dashboard',
    logo: exampleLogo,
  },
  render: (args) => ({
    components: { MmHeader, MmButton },
    setup() {
      return { args, onAction }
    },
    template: \`
      <MmHeader v-bind="args">
        <template #actions>
          <MmButton
            variant="secondary"
            size="small"
            icon="search"
            icon-only
            aria-label="Search"
            title="Search"
            @click="onAction('search')"
          />
          <MmButton
            variant="secondary"
            size="small"
            icon="settings"
            icon-only
            aria-label="Open preferences"
            title="Open preferences"
            @click="onAction('preferences')"
          />
        </template>
      </MmHeader>
    \`,
  }),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'A Very Long Application Title That Needs to Wrap Within a Narrow Header',
    logo: exampleLogo,
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Preferences',
    logo: null,
  },
}`,..._.parameters?.docs?.source}}}})))()}y();export{f as Default,g as LongTitle,h as MultipleActions,d as Playground,m as WithActions,p as WithLogo,_ as WithoutLogo,v as __namedExportsOrder,u as default};