import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ht as t,Vt as n}from"./iframe-tnsFUTjn.js";import{n as r,t as i}from"./MmFilterGroup-CwtPH8Px.js";var a,o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),r(),t(),{useArgs:a}=__STORYBOOK_MODULE_PREVIEW_API__,o=e=>{let[,t]=a();return{components:{MmFilterGroup:i},setup(){return{args:e,onUpdateModelValue:e=>{t({modelValue:e})}}},template:`
      <MmFilterGroup
        v-bind="args"
        @update:model-value="onUpdateModelValue"
      />
    `}},s={title:`Molecules/FilterGroup`,component:i,tags:[`autodocs`],args:{modelValue:`all`,ariaLabel:`Filters`,disabled:!1,options:[{label:`All`,value:`all`},{label:`Active`,value:`active`},{label:`Completed`,value:`completed`}]},argTypes:{modelValue:{control:`text`,description:`Currently selected filter value.`},options:{control:`object`,description:`Available filter options.`},ariaLabel:{control:`text`,description:`Accessible label for the filter group.`},disabled:{control:`boolean`,description:`Disable every filter option.`}},parameters:{layout:`centered`},render:o},c={},l={args:{options:[{label:`All`,value:`all`},{label:`New`,value:`new`,indicator:!0},{label:`Archived`,value:`archived`}]}},u={args:{disabled:!0}},d={args:{options:[{label:`All`,value:`all`},{label:`Active`,value:`active`,disabled:!0},{label:`Completed`,value:`completed`}]}},f={args:{options:[{label:`All`,value:`all`},{label:`Draft`,value:`draft`},{label:`Pending`,value:`pending`},{label:`Active`,value:`active`},{label:`Paused`,value:`paused`},{label:`Completed`,value:`completed`},{label:`Archived`,value:`archived`}]}},p=[`Default`,`WithIndicators`,`Disabled`,`IndividualDisabled`,`ManyOptions`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    options: [
      { label: 'All', value: 'all' },
      { label: 'New', value: 'new', indicator: true },
      { label: 'Archived', value: 'archived' },
    ],
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    options: [
      { label: 'All', value: 'all' },
      { label: 'Active', value: 'active', disabled: true },
      { label: 'Completed', value: 'completed' },
    ],
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    options: [
      { label: 'All', value: 'all' },
      { label: 'Draft', value: 'draft' },
      { label: 'Pending', value: 'pending' },
      { label: 'Active', value: 'active' },
      { label: 'Paused', value: 'paused' },
      { label: 'Completed', value: 'completed' },
      { label: 'Archived', value: 'archived' },
    ],
  },
}`,...f.parameters?.docs?.source}}}})))()}m();export{c as Default,u as Disabled,d as IndividualDisabled,f as ManyOptions,l as WithIndicators,p as __namedExportsOrder,s as default};