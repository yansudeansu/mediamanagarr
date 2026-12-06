import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ht as t,Vt as n}from"./iframe-BwE0omHs.js";import{n as r,t as i}from"./MmServiceSelector-DsVBJp_5.js";var a,o,s,c,l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),r(),t(),{useArgs:a}=__STORYBOOK_MODULE_PREVIEW_API__,o=[{id:`jellyfin`,name:`Jellyfin`,status:`not-configured`},{id:`seerr`,name:`Seerr`,status:`not-configured`},{id:`sonarr`,name:`Sonarr`,status:`not-configured`},{id:`radarr`,name:`Radarr`,status:`not-configured`},{id:`qbittorrent`,name:`qBittorrent`,status:`not-configured`}],s=[{id:`jellyfin`,name:`Jellyfin`,status:`configured`},{id:`seerr`,name:`Seerr`,status:`configured`},{id:`sonarr`,name:`Sonarr`,status:`not-configured`},{id:`radarr`,name:`Radarr`,status:`not-configured`},{id:`qbittorrent`,name:`qBittorrent`,status:`not-configured`}],c=[{id:`jellyfin`,name:`Jellyfin`,status:`connected`},{id:`seerr`,name:`Seerr`,status:`connected`},{id:`sonarr`,name:`Sonarr`,status:`connected`},{id:`radarr`,name:`Radarr`,status:`connected`},{id:`qbittorrent`,name:`qBittorrent`,status:`connected`}],l=[{id:`jellyfin`,name:`Jellyfin`,status:`connected`},{id:`seerr`,name:`Seerr`,status:`configured`},{id:`sonarr`,name:`Sonarr`,status:`connected`},{id:`radarr`,name:`Radarr`,status:`failed`},{id:`qbittorrent`,name:`qBittorrent`,status:`not-configured`}],u={title:`Organisms/Service Selector`,component:i,tags:[`autodocs`],argTypes:{modelValue:{control:`select`,options:[null,`jellyfin`,`seerr`,`sonarr`,`radarr`,`qbittorrent`],description:`ID of the currently selected service.`},services:{control:`object`,description:`Ordered list of services, including each service ID, display name, and connection status.`},disabled:{control:`boolean`,description:`Disables interaction with all services.`}},args:{modelValue:`jellyfin`,services:s.map(e=>({...e})),disabled:!1},render:e=>{let[,t]=a();return{components:{MmServiceSelector:i},setup(){function n(e){t({modelValue:e})}return{args:e,updateSelection:n}},template:`
        <div style="width: 320px">
          <mm-service-selector
            v-bind="args"
            @update:model-value="updateSelection"
          />
        </div>
      `}}},d={},f={args:{modelValue:null,services:o.map(e=>({...e}))}},p={args:{modelValue:`jellyfin`,services:s.map(e=>({...e}))}},m={args:{modelValue:`jellyfin`,services:c.map(e=>({...e}))}},h={args:{modelValue:`radarr`,services:l.map(e=>({...e}))}},g={args:{disabled:!0}},_={args:{modelValue:null,services:[]}},v={args:{modelValue:`alpha`,services:[{id:`alpha`,name:`Alpha Server`,status:`connected`},{id:`beta`,name:`Beta Server`,status:`configured`},{id:`gamma`,name:`Gamma Server`,status:`failed`}]}},y=[`Playground`,`FreshInstall`,`PartiallyConfigured`,`AllConnected`,`ConnectionFailed`,`Disabled`,`Empty`,`CustomServices`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{}`,...d.parameters?.docs?.source},description:{story:`Interactive service selection.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: null,
    services: notConfiguredServices.map((service) => ({
      ...service,
    })),
  },
}`,...f.parameters?.docs?.source},description:{story:`No services have been configured yet.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 'jellyfin',
    services: partiallyConfiguredServices.map((service) => ({
      ...service,
    })),
  },
}`,...p.parameters?.docs?.source},description:{story:`Some services have saved configuration.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 'jellyfin',
    services: connectedServices.map((service) => ({
      ...service,
    })),
  },
}`,...m.parameters?.docs?.source},description:{story:`All services are connected.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 'radarr',
    services: failedConnectionServices.map((service) => ({
      ...service,
    })),
  },
}`,...h.parameters?.docs?.source},description:{story:`A service has failed its connection test.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
  },
}`,...g.parameters?.docs?.source},description:{story:`All service rows are disabled.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: null,
    services: [],
  },
}`,..._.parameters?.docs?.source},description:{story:`The selector renders an empty group when no services are supplied.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 'alpha',
    services: [
      {
        id: 'alpha',
        name: 'Alpha Server',
        status: 'connected',
      },
      {
        id: 'beta',
        name: 'Beta Server',
        status: 'configured',
      },
      {
        id: 'gamma',
        name: 'Gamma Server',
        status: 'failed',
      },
    ],
  },
}`,...v.parameters?.docs?.source},description:{story:`The selector supports services outside MediaManagarr's registry.`,...v.parameters?.docs?.description}}}})))()}b();export{m as AllConnected,h as ConnectionFailed,v as CustomServices,g as Disabled,_ as Empty,f as FreshInstall,p as PartiallyConfigured,d as Playground,y as __namedExportsOrder,u as default};