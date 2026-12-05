import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ht as t,Vt as n}from"./iframe-BE4-6B8x.js";import{n as r,t as i}from"./MmQuickAccess-BMyDyD6-.js";var a,o,s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),r(),t(),{fn:a}=__STORYBOOK_MODULE_TEST__,o=[{id:`dashboard`,label:`Dashboard`,href:`https://example.com/dashboard`},{id:`reports`,label:`Reports`,href:`https://example.com/reports`},{id:`documentation`,label:`Documentation`,href:`https://docs.example.com`}],s=[...o,{id:`projects`,label:`Projects`,href:`https://example.com/projects`},{id:`analytics`,label:`Analytics`,href:`https://example.com/analytics`}],c={title:`Molecules/QuickAccess`,component:i,tags:[`autodocs`],parameters:{layout:`centered`,docs:{description:{component:`A compact dropdown menu providing quick access to external links and a Settings action. The parent supplies the links; the component handles menu interaction and accessibility.`}}},args:{items:o,onSettings:a()},argTypes:{items:{control:`object`,description:`Links displayed in the menu. Each item requires an id, label, and href.`},onSettings:{description:`Emitted when the Settings button is selected.`,table:{category:`events`}}},decorators:[()=>({template:`
        <div
          style="
            display: flex;
            justify-content: flex-end;
            align-items: flex-start;
            width: 320px;
            min-height: 320px;
            padding: 16px;
            border: 1px solid var(--border);
            border-radius: var(--radius-md);
            background: var(--surface);
          "
        >
          <story />
        </div>
      `})]},l={},u={},d={args:{items:[{id:`dashboard`,label:`Dashboard`,href:`https://example.com/dashboard`}]}},f={args:{items:s}},p={args:{items:[]}},m={args:{items:[{id:`design-system`,label:`Design System`,href:`https://example.com/design-system`},{id:`api-reference`,label:`API Reference`,href:`https://example.com/api`},{id:`support`,label:`Support Center`,href:`https://example.com/support`}]}},h={args:{items:[{id:`documentation`,label:`Comprehensive Documentation and Developer Resources`,href:`https://example.com/documentation`},{id:`settings-guide`,label:`Advanced Configuration and Administration Guide`,href:`https://example.com/settings-guide`}]}},g=[`Playground`,`Default`,`SingleLink`,`MultipleLinks`,`NoLinks`,`CustomLinks`,`LongLabels`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        href: 'https://example.com/dashboard',
      },
    ],
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    items: extendedItems,
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    items: [],
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    items: [
      {
        id: 'design-system',
        label: 'Design System',
        href: 'https://example.com/design-system',
      },
      {
        id: 'api-reference',
        label: 'API Reference',
        href: 'https://example.com/api',
      },
      {
        id: 'support',
        label: 'Support Center',
        href: 'https://example.com/support',
      },
    ],
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    items: [
      {
        id: 'documentation',
        label: 'Comprehensive Documentation and Developer Resources',
        href: 'https://example.com/documentation',
      },
      {
        id: 'settings-guide',
        label: 'Advanced Configuration and Administration Guide',
        href: 'https://example.com/settings-guide',
      },
    ],
  },
}`,...h.parameters?.docs?.source}}}})))()}_();export{m as CustomLinks,u as Default,h as LongLabels,f as MultipleLinks,p as NoLinks,l as Playground,d as SingleLink,g as __namedExportsOrder,c as default};