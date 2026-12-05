import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ht as t,Vt as n}from"./iframe-tnsFUTjn.js";import{n as r,t as i}from"./MmInput-GzRDEXQ_.js";var a,o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),r(),t(),{useArgs:a}=__STORYBOOK_MODULE_PREVIEW_API__,o={title:`Atoms/Input`,component:i,tags:[`autodocs`],argTypes:{modelValue:{control:`text`,description:`Current input value.`},label:{control:`text`,description:`Visible and accessible label.`},type:{control:`select`,options:[`text`,`url`,`password`],description:`Native HTML input type.`},placeholder:{control:`text`,description:`Placeholder displayed when the input is empty.`},hint:{control:`text`,description:`Optional helper text below the input.`},error:{control:`text`,description:`Validation error displayed below the input.`},disabled:{control:`boolean`,description:`Prevents interaction.`},required:{control:`boolean`,description:`Marks the field as required.`},autocomplete:{control:`text`,description:`Native autocomplete attribute.`},name:{control:`text`,description:`Native input name.`}},args:{modelValue:``,label:`Name`,type:`text`,placeholder:`Enter your name`,hint:``,error:``,disabled:!1,required:!1,autocomplete:`off`,name:`name`},render:e=>{let[,t]=a();return{components:{MmInput:i},setup(){function n(e){t({modelValue:e})}return{args:e,updateValue:n}},template:`
      <div style="width: 320px; max-width: 100%;">
        <mm-input
          v-bind="args"
          @update:model-value="updateValue"
        />
      </div>
    `}}},s={},c={},l={args:{label:`Website`,type:`url`,placeholder:`https://example.com`,name:`website`}},u={args:{label:`Password`,type:`password`,placeholder:`Enter your password`,autocomplete:`new-password`,name:`password`}},d={args:{label:`Username`,placeholder:`Choose a username`,hint:`Use at least 3 characters.`,name:`username`}},f={args:{label:`Username`,modelValue:`ab`,placeholder:`Choose a username`,error:`Username must be at least 3 characters.`,name:`username`}},p={args:{label:`Full name`,placeholder:`Enter your full name`,required:!0,name:`fullName`}},m={args:{label:`Username`,modelValue:`example_user`,disabled:!0,name:`username`}},h=[`Playground`,`Default`,`Url`,`Password`,`WithHint`,`WithError`,`Required`,`Disabled`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{}`,...s.parameters?.docs?.source},description:{story:`Interactive playground for input properties.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source},description:{story:`Standard text input.`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Website',
    type: 'url',
    placeholder: 'https://example.com',
    name: 'website',
  },
}`,...l.parameters?.docs?.source},description:{story:`URL input with native URL validation.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Password',
    type: 'password',
    placeholder: 'Enter your password',
    autocomplete: 'new-password',
    name: 'password',
  },
}`,...u.parameters?.docs?.source},description:{story:`Password input with masked characters.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Username',
    placeholder: 'Choose a username',
    hint: 'Use at least 3 characters.',
    name: 'username',
  },
}`,...d.parameters?.docs?.source},description:{story:`Helper text provides additional guidance.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Username',
    modelValue: 'ab',
    placeholder: 'Choose a username',
    error: 'Username must be at least 3 characters.',
    name: 'username',
  },
}`,...f.parameters?.docs?.source},description:{story:`Validation errors are announced to assistive technology.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Full name',
    placeholder: 'Enter your full name',
    required: true,
    name: 'fullName',
  },
}`,...p.parameters?.docs?.source},description:{story:`Required fields display a visual indicator.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Username',
    modelValue: 'example_user',
    disabled: true,
    name: 'username',
  },
}`,...m.parameters?.docs?.source},description:{story:`Disabled inputs cannot be edited.`,...m.parameters?.docs?.description}}}})))()}g();export{c as Default,m as Disabled,u as Password,s as Playground,p as Required,l as Url,f as WithError,d as WithHint,h as __namedExportsOrder,o as default};