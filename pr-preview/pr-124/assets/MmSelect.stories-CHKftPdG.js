import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ht as t,Vt as n}from"./iframe-BwE0omHs.js";import{n as r,t as i}from"./MmSelect-lTGB67UH.js";var a,o,s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),r(),t(),{useArgs:a}=__STORYBOOK_MODULE_PREVIEW_API__,o={title:`Atoms/Select`,component:i,tags:[`autodocs`],argTypes:{modelValue:{control:`text`,description:`Currently selected option value.`},label:{control:`text`,description:`Visible and accessible label.`},options:{control:`object`,description:`Available options containing labels and values.`},placeholder:{control:`text`,description:`Optional placeholder shown before a selection is made.`},hint:{control:`text`,description:`Optional helper text.`},error:{control:`text`,description:`Validation error message.`},disabled:{control:`boolean`,description:`Prevents interaction.`},loading:{control:`boolean`,description:`Disables the select while options are loading.`},required:{control:`boolean`,description:`Marks the field as required.`},name:{control:`text`,description:`Native form field name.`}},args:{modelValue:``,label:`Priority`,options:[{label:`Low`,value:`low`},{label:`Medium`,value:`medium`},{label:`High`,value:`high`}],placeholder:`Select a priority`,hint:``,error:``,disabled:!1,loading:!1,required:!1,name:`priority`},render:e=>{let[,t]=a();return{components:{MmSelect:i},setup(){function n(e){t({modelValue:e})}return{args:e,updateValue:n}},template:`
      <div style="width: 320px; max-width: 100%;">
        <mm-select
          v-bind="args"
          @update:model-value="updateValue"
        />
      </div>
    `}}},s={},c={},l={args:{modelValue:`medium`}},u={args:{required:!0}},d={args:{options:[{label:`Low`,value:`low`},{label:`Medium`,value:`medium`,disabled:!0},{label:`High`,value:`high`}]}},f={args:{loading:!0,options:[]}},p={args:{disabled:!0,modelValue:`medium`}},m={args:{error:`Please select a priority.`,required:!0}},h={args:{hint:`Choose how important this item is.`}},g=[`Playground`,`Default`,`Selected`,`Required`,`DisabledOption`,`Loading`,`Disabled`,`WithError`,`WithHint`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{}`,...s.parameters?.docs?.source},description:{story:`Interactive playground for select properties.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source},description:{story:`Default select without a selected value.`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 'medium',
  },
}`,...l.parameters?.docs?.source},description:{story:`Select with an existing value.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    required: true,
  },
}`,...u.parameters?.docs?.source},description:{story:`Required selection with a visual indicator.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    options: [
      { label: 'Low', value: 'low' },
      { label: 'Medium', value: 'medium', disabled: true },
      { label: 'High', value: 'high' },
    ],
  },
}`,...d.parameters?.docs?.source},description:{story:`Select containing an unavailable option.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true,
    options: [],
  },
}`,...f.parameters?.docs?.source},description:{story:`Select while options are loading.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    modelValue: 'medium',
  },
}`,...p.parameters?.docs?.source},description:{story:`Disabled select with an existing value.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    error: 'Please select a priority.',
    required: true,
  },
}`,...m.parameters?.docs?.source},description:{story:`Select displaying a validation error.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    hint: 'Choose how important this item is.',
  },
}`,...h.parameters?.docs?.source},description:{story:`Select with additional guidance.`,...h.parameters?.docs?.description}}}})))()}_();export{c as Default,p as Disabled,d as DisabledOption,f as Loading,s as Playground,u as Required,l as Selected,m as WithError,h as WithHint,g as __namedExportsOrder,o as default};