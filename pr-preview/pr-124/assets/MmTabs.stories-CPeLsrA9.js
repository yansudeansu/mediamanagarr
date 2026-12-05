import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ht as t,Vt as n}from"./iframe-Diauld_s.js";import{n as r,t as i}from"./MmTabs-BjgGP4dm.js";function a(e,t=`400px`){let[,n]=o();return{components:{MmTabs:i},setup(){function r(e){n({modelValue:e})}return{args:e,width:t,updateSelection:r}},template:`
      <div :style="{ width, maxWidth: '90vw' }">
        <nav
          v-if="args.variant === 'navigation'"
          :aria-label="args.label"
        >
          <mm-tabs
            :model-value="args.modelValue"
            :items="args.items"
            variant="navigation"
            @update:model-value="updateSelection"
          />
        </nav>

        <mm-tabs
          v-else
          :model-value="args.modelValue"
          :items="args.items"
          variant="tabs"
          :label="args.label"
          @update:model-value="updateSelection"
        />

        <div style="padding: 16px;">
          <p>Selected: {{ args.modelValue }}</p>
        </div>
      </div>
    `}}var o,s,c,l,u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),r(),t(),{useArgs:o}=__STORYBOOK_MODULE_PREVIEW_API__,s=[{id:`overview`,label:`Overview`},{id:`details`,label:`Details`},{id:`history`,label:`History`}],c=[{id:`home`,label:`Home`},{id:`explore`,label:`Explore`},{id:`favorites`,label:`Favorites`},{id:`activity`,label:`Activity`}],l=[...c,{id:`collections`,label:`Collections`},{id:`notifications`,label:`Notifications`},{id:`preferences`,label:`Preferences`},{id:`help`,label:`Help`}],u=[{id:`overview`,label:`Overview`},{id:`details`,label:`Details`},{id:`history`,label:`History`,disabled:!0}],d={title:`Molecules/Tabs`,component:i,tags:[`autodocs`],args:{modelValue:`overview`,items:s,variant:`tabs`,label:`Content sections`},argTypes:{variant:{control:`select`,options:[`tabs`,`navigation`],description:`Tab-list or navigation presentation.`},modelValue:{control:`text`,description:`ID of the selected item.`},items:{control:`object`,description:`Items with IDs, labels, and optional disabled states.`},label:{control:`text`,description:`Accessible label for the tab list or surrounding navigation.`}},parameters:{layout:`centered`,docs:{description:{component:`Reusable tabs and horizontally scrollable navigation. Selection is controlled by modelValue. Parents own tab-panel content or navigation behavior.`}}}},f={render:e=>a(e)},p={args:{modelValue:`home`,items:c,variant:`navigation`,label:`Primary navigation`},render:e=>a(e)},m={args:{modelValue:`overview`,items:u,variant:`tabs`,label:`Content sections`},render:e=>a(e)},h={args:{modelValue:`home`,items:c,variant:`navigation`,label:`Primary navigation`},render:e=>a(e,`240px`)},g={args:{modelValue:`home`,items:l,variant:`navigation`,label:`Primary navigation`},render:e=>a(e,`360px`)},_={args:{modelValue:`help`,items:l,variant:`navigation`,label:`Primary navigation`},render:e=>a(e,`360px`)},v={args:{modelValue:`missing`,items:s,variant:`tabs`,label:`Content sections`},render:e=>a(e)},y={args:{modelValue:`overview`,items:s.map(e=>({...e,disabled:!0})),variant:`tabs`,label:`Unavailable sections`},render:e=>a(e)},b=[`Default`,`Navigation`,`DisabledTabs`,`NarrowNavigation`,`OverflowingNavigation`,`ActiveItemAtEnd`,`InvalidSelection`,`AllDisabled`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: (args) => renderTabs(args),
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 'home',
    items: navigationItems,
    variant: 'navigation',
    label: 'Primary navigation',
  },
  render: (args) => renderTabs(args),
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 'overview',
    items: disabledItems,
    variant: 'tabs',
    label: 'Content sections',
  },
  render: (args) => renderTabs(args),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 'home',
    items: navigationItems,
    variant: 'navigation',
    label: 'Primary navigation',
  },
  render: (args) => renderTabs(args, '240px'),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 'home',
    items: extendedNavigationItems,
    variant: 'navigation',
    label: 'Primary navigation',
  },
  render: (args) => renderTabs(args, '360px'),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 'help',
    items: extendedNavigationItems,
    variant: 'navigation',
    label: 'Primary navigation',
  },
  render: (args) => renderTabs(args, '360px'),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 'missing',
    items: tabItems,
    variant: 'tabs',
    label: 'Content sections',
  },
  render: (args) => renderTabs(args),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 'overview',
    items: tabItems.map((item) => ({ ...item, disabled: true })),
    variant: 'tabs',
    label: 'Unavailable sections',
  },
  render: (args) => renderTabs(args),
}`,...y.parameters?.docs?.source}}}})))()}x();export{_ as ActiveItemAtEnd,y as AllDisabled,f as Default,m as DisabledTabs,v as InvalidSelection,h as NarrowNavigation,p as Navigation,g as OverflowingNavigation,b as __namedExportsOrder,d as default};