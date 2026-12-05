import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ht as t,N as n,Vt as r,Z as i}from"./iframe-Diauld_s.js";import{n as a,t as o}from"./MmServiceForm-DYPYAcjW.js";var s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{r(),n(),a(),t(),{fn:s}=__STORYBOOK_MODULE_TEST__,c=[{label:`Test User 1`,value:`user-1`},{label:`Test User 2`,value:`user-2`},{label:`Test User 3`,value:`user-3`}],l=`https://jellyfin.example.com`,u=`https://sonarr.example.com`,d=`https://radarr.example.com`,f=`https://seerr.example.com`,p={userSelectionLabel:`Jellyfin User`,userSelectionHint:`Select the Jellyfin user whose library should be displayed.`,userOptions:c,selectedUserId:`user-1`,removalNote:`The selected Jellyfin user will also be cleared.`},m={title:`Organisms/Service Form`,component:o,tags:[`autodocs`],parameters:{layout:`centered`,docs:{description:{component:`Presentational configuration form. The parent supplies service metadata, saved-key reuse permission, connection health, and optional user selection. The parent also owns URL normalization, connection persistence, health checks, and removal.`}}},args:{name:`Jellyfin`,description:`Recently added movies and episodes`,url:``,configured:!1,loading:!1,testing:!1,removing:!1,error:``,success:``,healthStatus:`not-checked`,healthLastCheckedLabel:``,healthError:``,canReuseSavedKey:!1,userSelectionLabel:``,userSelectionHint:``,userOptions:[],selectedUserId:``,usersLoading:!1,userSaving:!1,usersError:``,userSuccess:``,removalNote:``,onConnect:s(),onTestConnection:s(),onRemove:s(),onSelectUser:s(),onEdit:s()},argTypes:{name:{control:`text`,description:`Display name of the configured service.`},description:{control:`text`,description:`Short description shown beneath the service name.`},url:{control:`text`,description:`Saved server URL.`},configured:{control:`boolean`,description:`Whether the service has a saved configuration.`},loading:{control:`boolean`,description:`Whether connection setup is in progress.`},testing:{control:`boolean`,description:`Whether the saved connection is being tested.`},removing:{control:`boolean`,description:`Whether server removal is in progress.`},error:{control:`text`,description:`Connection or removal error.`},success:{control:`text`,description:`Connection or removal success message.`},healthStatus:{control:`select`,options:[`connected`,`failed`,`not-checked`],description:`Presentation status of the saved connection.`},healthLastCheckedLabel:{control:`text`,description:`Already-formatted label for the last health check.`},healthError:{control:`text`,description:`Error from the most recent health check.`},canReuseSavedKey:{control:`boolean`,description:`Whether a blank API key may reuse saved credentials.`},userSelectionLabel:{control:`text`,description:`Optional user-selector label. Empty hides the selector.`},userSelectionHint:{control:`text`,description:`Optional explanatory text for user selection.`},userOptions:{control:`object`,description:`Generic user options with label and value fields.`},selectedUserId:{control:`text`,description:`Currently selected user ID.`},usersLoading:{control:`boolean`,description:`Whether user options are loading.`},userSaving:{control:`boolean`,description:`Whether the selected user is being saved.`},usersError:{control:`text`,description:`User loading or saving error.`},userSuccess:{control:`text`,description:`User selection success feedback.`},removalNote:{control:`text`,description:`Optional additional note in removal confirmation.`}},render:e=>({components:{MmServiceForm:o},setup(){return{args:e}},template:`
      <div style="width: min(420px, 90vw)">
        <mm-service-form v-bind="args" />
      </div>
    `})},h={},g={args:{name:`Jellyfin`,configured:!1}},_={args:{name:`Jellyfin`,url:l,configured:!0,canReuseSavedKey:!0,...p}},v={args:{name:`Sonarr`,description:`TV series management`,url:u,configured:!0,canReuseSavedKey:!0}},y={args:{name:`Jellyfin`,url:l,configured:!0,canReuseSavedKey:!0,healthStatus:`connected`,healthLastCheckedLabel:`October 31, 2026 at 12:00`,...p}},b={args:{name:`Sonarr`,description:`TV series management`,url:u,configured:!0,canReuseSavedKey:!0,healthStatus:`failed`,healthLastCheckedLabel:`October 31, 2026 at 12:00`,healthError:`Unable to reach the Sonarr server.`}},x={args:{name:`Radarr`,description:`Movie management`,url:d,configured:!0,canReuseSavedKey:!0,healthStatus:`not-checked`}},S={args:{name:`Jellyfin`,url:l,configured:!0,canReuseSavedKey:!0,loading:!0,...p}},C={args:{name:`Jellyfin`,url:l,configured:!0,canReuseSavedKey:!0,success:`Connected to Jellyfin successfully.`,...p}},w={args:{name:`Radarr`,description:`Movie management`,url:d,configured:!0,canReuseSavedKey:!0,error:`Could not reach the server.`}},T={args:{name:`Sonarr`,description:`TV series management`,url:u,configured:!0,canReuseSavedKey:!0}},E={args:{name:`Jellyfin`,url:l,configured:!0,canReuseSavedKey:!0,testing:!0,...p}},D={args:{name:`Sonarr`,description:`TV series management`,url:u,configured:!0,canReuseSavedKey:!0,success:`Connected to Sonarr successfully.`}},O={args:{name:`Radarr`,description:`Movie management`,url:d,configured:!0,canReuseSavedKey:!0,error:`The server is temporarily unavailable (HTTP 503). Please try again later.`}},k={args:{name:`Seerr`,description:`Media requests`,url:f,configured:!0,canReuseSavedKey:!0,error:`The service is receiving too many requests. Please try again later.`}},A={args:{name:`Jellyfin`,configured:!0,url:``,canReuseSavedKey:!1}},j={args:{name:`Jellyfin`,url:l,configured:!0,canReuseSavedKey:!0,...p},render:e=>({components:{MmServiceForm:o},setup(){async function t(e){e&&(await i(),Array.from(e.querySelectorAll(`button`)).find(e=>e.textContent?.trim()===`Remove server`)?.click())}return{args:e,openConfirmation:t}},template:`
      <div
        style="width: min(420px, 90vw)"
        :ref="openConfirmation"
      >
        <mm-service-form v-bind="args" />
      </div>
    `})},M={args:{name:`Jellyfin`,url:l,configured:!0,canReuseSavedKey:!0,removing:!0,...p}},N={args:{name:`Jellyfin`,configured:!1,success:`Jellyfin server removed successfully.`}},P={args:{name:`Sonarr`,description:`TV series management`,url:u,configured:!0,canReuseSavedKey:!0,error:`Unable to remove server.`}},F={args:{name:`Jellyfin`,url:l,configured:!0,canReuseSavedKey:!0,...p,selectedUserId:`user-2`}},I={args:{name:`Jellyfin`,url:l,configured:!0,canReuseSavedKey:!0,...p,userOptions:[],usersLoading:!0}},L={args:{name:`Jellyfin`,url:l,configured:!0,canReuseSavedKey:!0,...p,userOptions:[],usersError:`Unable to load Jellyfin users: HTTP 403.`}},R={args:{name:`Jellyfin`,url:l,configured:!0,canReuseSavedKey:!0,...p,userSaving:!0}},z={args:{name:`Jellyfin`,url:l,configured:!0,canReuseSavedKey:!0,...p,selectedUserId:`user-2`,userSuccess:`Jellyfin user saved successfully.`}},B={args:{name:`Jellyfin`,url:l,configured:!0,canReuseSavedKey:!0,...p,usersError:`Unable to save Jellyfin user.`}},V=`Playground.FreshInstall.Configured.Sonarr.HealthConnected.HealthFailed.HealthNotChecked.Loading.ConnectionSuccess.ConnectionError.ReadyToTest.TestingConnection.TestConnectionSuccess.TestConnectionFailed.TestConnectionRateLimited.TestConnectionUnavailable.RemovalConfirmation.Removing.RemovalSuccess.RemovalError.JellyfinUserSelected.JellyfinUsersLoading.JellyfinUsersError.JellyfinUserSaving.JellyfinUserSaved.JellyfinUserSaveError`.split(`.`),h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Jellyfin',
    configured: false,
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Jellyfin',
    url: jellyfinUrl,
    configured: true,
    canReuseSavedKey: true,
    ...jellyfinUserProps,
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Sonarr',
    description: 'TV series management',
    url: sonarrUrl,
    configured: true,
    canReuseSavedKey: true,
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Jellyfin',
    url: jellyfinUrl,
    configured: true,
    canReuseSavedKey: true,
    healthStatus: 'connected',
    healthLastCheckedLabel: 'October 31, 2026 at 12:00',
    ...jellyfinUserProps,
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Sonarr',
    description: 'TV series management',
    url: sonarrUrl,
    configured: true,
    canReuseSavedKey: true,
    healthStatus: 'failed',
    healthLastCheckedLabel: 'October 31, 2026 at 12:00',
    healthError: 'Unable to reach the Sonarr server.',
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Radarr',
    description: 'Movie management',
    url: radarrUrl,
    configured: true,
    canReuseSavedKey: true,
    healthStatus: 'not-checked',
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Jellyfin',
    url: jellyfinUrl,
    configured: true,
    canReuseSavedKey: true,
    loading: true,
    ...jellyfinUserProps,
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Jellyfin',
    url: jellyfinUrl,
    configured: true,
    canReuseSavedKey: true,
    success: 'Connected to Jellyfin successfully.',
    ...jellyfinUserProps,
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Radarr',
    description: 'Movie management',
    url: radarrUrl,
    configured: true,
    canReuseSavedKey: true,
    error: 'Could not reach the server.',
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Sonarr',
    description: 'TV series management',
    url: sonarrUrl,
    configured: true,
    canReuseSavedKey: true,
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Jellyfin',
    url: jellyfinUrl,
    configured: true,
    canReuseSavedKey: true,
    testing: true,
    ...jellyfinUserProps,
  },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Sonarr',
    description: 'TV series management',
    url: sonarrUrl,
    configured: true,
    canReuseSavedKey: true,
    success: 'Connected to Sonarr successfully.',
  },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Radarr',
    description: 'Movie management',
    url: radarrUrl,
    configured: true,
    canReuseSavedKey: true,
    error: 'The server is temporarily unavailable (HTTP 503). Please try again later.',
  },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Seerr',
    description: 'Media requests',
    url: seerrUrl,
    configured: true,
    canReuseSavedKey: true,
    error: 'The service is receiving too many requests. Please try again later.',
  },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Jellyfin',
    configured: true,
    url: '',
    canReuseSavedKey: false,
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Jellyfin',
    url: jellyfinUrl,
    configured: true,
    canReuseSavedKey: true,
    ...jellyfinUserProps,
  },

  render: (args) => ({
    components: { MmServiceForm },

    setup() {
      async function openConfirmation(element: Element | null): Promise<void> {
        if (!element) return

        await nextTick()

        const removeButton = Array.from(element.querySelectorAll('button')).find(
          (button) => button.textContent?.trim() === 'Remove server',
        )

        removeButton?.click()
      }

      return { args, openConfirmation }
    },

    template: \`
      <div
        style="width: min(420px, 90vw)"
        :ref="openConfirmation"
      >
        <mm-service-form v-bind="args" />
      </div>
    \`,
  }),
}`,...j.parameters?.docs?.source},description:{story:`Opens the removal confirmation so its appearance can be inspected directly.
Uses the public button interaction rather than component internals.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Jellyfin',
    url: jellyfinUrl,
    configured: true,
    canReuseSavedKey: true,
    removing: true,
    ...jellyfinUserProps,
  },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Jellyfin',
    configured: false,
    success: 'Jellyfin server removed successfully.',
  },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Sonarr',
    description: 'TV series management',
    url: sonarrUrl,
    configured: true,
    canReuseSavedKey: true,
    error: 'Unable to remove server.',
  },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Jellyfin',
    url: jellyfinUrl,
    configured: true,
    canReuseSavedKey: true,
    ...jellyfinUserProps,
    selectedUserId: 'user-2',
  },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Jellyfin',
    url: jellyfinUrl,
    configured: true,
    canReuseSavedKey: true,
    ...jellyfinUserProps,
    userOptions: [],
    usersLoading: true,
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Jellyfin',
    url: jellyfinUrl,
    configured: true,
    canReuseSavedKey: true,
    ...jellyfinUserProps,
    userOptions: [],
    usersError: 'Unable to load Jellyfin users: HTTP 403.',
  },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Jellyfin',
    url: jellyfinUrl,
    configured: true,
    canReuseSavedKey: true,
    ...jellyfinUserProps,
    userSaving: true,
  },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Jellyfin',
    url: jellyfinUrl,
    configured: true,
    canReuseSavedKey: true,
    ...jellyfinUserProps,
    selectedUserId: 'user-2',
    userSuccess: 'Jellyfin user saved successfully.',
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Jellyfin',
    url: jellyfinUrl,
    configured: true,
    canReuseSavedKey: true,
    ...jellyfinUserProps,
    usersError: 'Unable to save Jellyfin user.',
  },
}`,...B.parameters?.docs?.source}}}})))()}H();export{_ as Configured,w as ConnectionError,C as ConnectionSuccess,g as FreshInstall,y as HealthConnected,b as HealthFailed,x as HealthNotChecked,B as JellyfinUserSaveError,z as JellyfinUserSaved,R as JellyfinUserSaving,F as JellyfinUserSelected,L as JellyfinUsersError,I as JellyfinUsersLoading,S as Loading,h as Playground,T as ReadyToTest,j as RemovalConfirmation,P as RemovalError,N as RemovalSuccess,M as Removing,v as Sonarr,O as TestConnectionFailed,k as TestConnectionRateLimited,D as TestConnectionSuccess,A as TestConnectionUnavailable,E as TestingConnection,V as __namedExportsOrder,m as default};