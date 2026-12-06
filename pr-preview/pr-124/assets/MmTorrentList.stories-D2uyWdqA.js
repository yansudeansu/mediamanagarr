import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ht as t,Vt as n}from"./iframe-Bdp_rVXY.js";import{n as r,t as i}from"./MmTorrentList-XaMltHeC.js";function a(e){let t=[`downloading`,`neutral`,`seeding`,`stopped`],n=[`Downloading`,`Stalled`,`Seeding`,`Stopped`],r=(e-1)%t.length,i=t[r],a=n[r],o=e%2!=0,s=Math.ceil(e/2),c=o?`Movie ${s} (2026) 1080p WEB-DL`:`TV Show ${s} S01E01 1080p WEB-DL`,l=Math.min(1,e/20),u=i===`stopped`;return{id:e.toString(16).padStart(40,`0`),name:c,statusLabel:a,statusVariant:i,progress:l*100,progressLabel:`${(l*100).toFixed(1)}%`,sizeLabel:`${(l*1024).toFixed(0)} MiB / 1.0 GiB`,downloadSpeedLabel:e%4==0?`0 B/s`:`${e}.0 MiB/s`,uploadSpeedLabel:e%3==0?`512 KiB/s`:`0 B/s`,etaLabel:`${e*10}m`,primaryActionLabel:u?`Start`:`Stop`}}function o(e){return Array.from({length:e},(e,t)=>a(t+1))}var s,c,l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),r(),t(),{useArgs:s}=__STORYBOOK_MODULE_PREVIEW_API__,{fn:c}=__STORYBOOK_MODULE_TEST__,l={title:`Organisms/TorrentList`,component:i,tags:[`autodocs`],args:{torrents:o(5),page:1,pageSize:10,pendingAction:null,disabled:!1,onPrimaryAction:c(),onRemove:c(),"onUpdate:page":c()},argTypes:{torrents:{control:`object`,description:`Display-ready torrent card data supplied by the parent.`},page:{control:`number`,description:`Current page number (1-based).`},pageSize:{control:`number`,description:`Maximum number of torrents per page.`},pendingAction:{control:`object`,description:`Currently pending action, identified by torrent ID and action type.`},disabled:{control:`boolean`,description:`Disable all torrent actions.`},onPrimaryAction:{description:`Emitted when a torrent primary action is requested. The parent decides what that action does.`},onRemove:{description:`Emitted when a torrent removal is requested.`},"onUpdate:page":{description:`Emitted when the selected page changes.`}},decorators:[()=>({template:`<div style="width: 380px; max-width: 100%;"><story /></div>`})]},u={},d={args:{torrents:[]}},f={args:{torrents:o(1)}},p={args:{torrents:o(10)}},m={args:{torrents:o(23)},render:e=>{let[,t]=s();return{components:{MmTorrentList:i},setup(){function n(e){t({page:e})}return{args:e,handlePageChange:n}},template:`
        <mm-torrent-list
          v-bind="args"
          @update:page="handlePageChange"
        />
      `}}},h={args:{torrents:o(15),page:2}},g={args:{torrents:o(3),pendingAction:{id:a(1).id,action:`primary`}}},_={args:{torrents:o(3),disabled:!0}},v={args:{torrents:o(8),pageSize:3}},y=[`Default`,`Empty`,`SingleTorrent`,`FullPage`,`MultiplePages`,`SecondPage`,`PendingAction`,`Disabled`,`CustomPageSize`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    torrents: [],
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    torrents: createTorrents(1),
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    torrents: createTorrents(10),
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    torrents: createTorrents(23),
  },
  render: (args) => {
    const [, updateArgs] = useArgs()

    return {
      components: { MmTorrentList },
      setup() {
        function handlePageChange(page: number): void {
          updateArgs({ page })
        }

        return {
          args,
          handlePageChange,
        }
      },
      template: \`
        <mm-torrent-list
          v-bind="args"
          @update:page="handlePageChange"
        />
      \`,
    }
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    torrents: createTorrents(15),
    page: 2,
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    torrents: createTorrents(3),
    pendingAction: {
      id: createTorrent(1).id,
      action: 'primary',
    },
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    torrents: createTorrents(3),
    disabled: true,
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    torrents: createTorrents(8),
    pageSize: 3,
  },
}`,...v.parameters?.docs?.source}}}})))()}b();export{v as CustomPageSize,u as Default,_ as Disabled,d as Empty,p as FullPage,m as MultiplePages,g as PendingAction,h as SecondPage,f as SingleTorrent,y as __namedExportsOrder,l as default};