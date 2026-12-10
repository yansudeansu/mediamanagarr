import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ht as t,Vt as n}from"./iframe-quXxRJ3Y.js";import{n as r,t as i}from"./MmCalendarHeader-DKRi_Axw.js";var a,o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),t(),{fn:a}=__STORYBOOK_MODULE_TEST__,o={title:`Molecules/CalendarHeader`,component:i,tags:[`autodocs`],decorators:[()=>({template:`<div style="width: 340px"><story /></div>`})],args:{month:`2026-11-01`,onPrevious:a(),onNext:a()}},s={},c={args:{month:`2027-01-01`}},l={args:{month:`invalid`}},u=[`Default`,`DifferentMonth`,`InvalidMonth`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{}`,...s.parameters?.docs?.source},description:{story:`Month navigation with the title centered between the arrows.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    month: '2027-01-01',
  },
}`,...c.parameters?.docs?.source},description:{story:`Month navigation showing a different year.`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    month: 'invalid',
  },
}`,...l.parameters?.docs?.source},description:{story:`Gracefully handles an invalid month value.`,...l.parameters?.docs?.description}}}})))()}d();export{s as Default,c as DifferentMonth,l as InvalidMonth,u as __namedExportsOrder,o as default};