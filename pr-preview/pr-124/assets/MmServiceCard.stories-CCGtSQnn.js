import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ht as t,N as n,Vt as r,lt as i}from"./iframe-clGc_039.js";import{n as a,t as o}from"./MmServiceCard-CWkfRaEZ.js";var s,c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{r(),n(),a(),t(),{fn:s}=__STORYBOOK_MODULE_TEST__,c={title:`Molecules/Service Card`,component:o,tags:[`autodocs`],parameters:{docs:{description:{component:`A selectable service row with a connection status badge. The parent controls selection and supplies the display name.`}}},argTypes:{name:{control:`text`,description:`Service display name.`},status:{control:`select`,options:[`not-configured`,`configured`,`connected`,`failed`],description:`Current connection status.`},selected:{control:`boolean`,description:`Whether this service row is selected.`},disabled:{control:`boolean`,description:`Whether this service row is disabled.`}},args:{name:`Example Service`,status:`not-configured`,selected:!1,disabled:!1,onSelect:s()},decorators:[()=>({template:`
        <div
          style="
            width: 320px;
            overflow: hidden;
            border: 1px solid var(--border);
            border-radius: var(--radius-md);
            background: var(--background);
          "
        >
          <story />
        </div>
      `})]},l={},u={args:{status:`connected`}},d={args:{status:`configured`}},f={args:{status:`not-configured`}},p={args:{status:`failed`}},m={args:{selected:!0,status:`connected`}},h={args:{disabled:!0}},g={args:{name:`Example Service With an Extremely Long Display Name for Layout Testing`,status:`connected`}},_={render:e=>({components:{MmServiceCard:o},setup(){let t=i(`one`),n=[{id:`one`,name:`Example Service One`,status:`connected`},{id:`two`,name:`Example Service Two`,status:`configured`},{id:`three`,name:`Example Service Three`,status:`failed`}];function r(n){t.value=n,e.onSelect?.()}return{selectedId:t,services:n,selectService:r}},template:`
      <div style="display: flex; flex-direction: column;">
        <mm-service-card
          v-for="service in services"
          :key="service.id"
          :name="service.name"
          :status="service.status"
          :selected="selectedId === service.id"
          @select="selectService(service.id)"
        />
      </div>
    `})},v=[`Playground`,`Connected`,`Configured`,`NotConfigured`,`Failed`,`Selected`,`Disabled`,`LongName`,`InteractiveSelection`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'connected',
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'configured',
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'not-configured',
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'failed',
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    selected: true,
    status: 'connected',
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Example Service With an Extremely Long Display Name for Layout Testing',
    status: 'connected',
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: (args) => ({
    components: { MmServiceCard },

    setup() {
      const selectedId = ref('one')

      const services: Array<{
        id: string
        name: string
        status: ServiceState
      }> = [
        {
          id: 'one',
          name: 'Example Service One',
          status: 'connected',
        },
        {
          id: 'two',
          name: 'Example Service Two',
          status: 'configured',
        },
        {
          id: 'three',
          name: 'Example Service Three',
          status: 'failed',
        },
      ]

      function selectService(id: string): void {
        selectedId.value = id
        args.onSelect?.()
      }

      return {
        selectedId,
        services,
        selectService,
      }
    },

    template: \`
      <div style="display: flex; flex-direction: column;">
        <mm-service-card
          v-for="service in services"
          :key="service.id"
          :name="service.name"
          :status="service.status"
          :selected="selectedId === service.id"
          @select="selectService(service.id)"
        />
      </div>
    \`,
  }),
}`,..._.parameters?.docs?.source}}}})))()}y();export{d as Configured,u as Connected,h as Disabled,p as Failed,_ as InteractiveSelection,g as LongName,f as NotConfigured,l as Playground,m as Selected,v as __namedExportsOrder,c as default};