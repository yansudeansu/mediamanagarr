import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ht as t,Vt as n}from"./iframe-BE4-6B8x.js";import{n as r,t as i}from"./MmTorrentCard-CHmSZSnC.js";var a,o,s,c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),r(),t(),{fn:a}=__STORYBOOK_MODULE_TEST__,o={id:`a`.repeat(40),name:`Example Download (2026) 1080p WEB-DL`,statusLabel:`Downloading`,statusVariant:`downloading`,progress:42.5,progressLabel:`42.5%`,sizeLabel:`3.2 GiB / 7.5 GiB`,downloadSpeedLabel:`2.4 MiB/s`,uploadSpeedLabel:`122 KiB/s`,etaLabel:`1h 0m`,primaryActionLabel:`Stop`},s={title:`Molecules/TorrentCard`,component:i,tags:[`autodocs`],args:{torrent:o,pendingAction:null,disabled:!1,onPrimaryAction:a(),onRemove:a()},argTypes:{torrent:{control:`object`,description:`Formatted display data for the transfer.`},pendingAction:{control:`select`,options:[null,`primary`,`remove`],description:`Action currently in progress.`},disabled:{control:`boolean`,description:`Disable both actions.`},onPrimaryAction:{action:`primaryAction`,description:`Emitted when the primary action is requested.`},onRemove:{action:`remove`,description:`Emitted when removal is requested.`}},decorators:[()=>({template:`<div style="width: 340px; max-width: 100%;"><story /></div>`})]},c={},l={args:{torrent:{...o,statusLabel:`Stalled`,statusVariant:`neutral`,downloadSpeedLabel:`0 B/s`,etaLabel:`Unknown`}}},u={args:{torrent:{...o,statusLabel:`Seeding`,statusVariant:`seeding`,progress:100,progressLabel:`100.0%`,sizeLabel:`7.5 GiB / 7.5 GiB`,downloadSpeedLabel:`0 B/s`,uploadSpeedLabel:`781 KiB/s`,etaLabel:`Complete`}}},d={args:{torrent:{...o,statusLabel:`Stopped`,statusVariant:`stopped`,downloadSpeedLabel:`0 B/s`,uploadSpeedLabel:`0 B/s`,etaLabel:`Unknown`,primaryActionLabel:`Start`}}},f={args:{torrent:{...o,progress:98.7,progressLabel:`98.7%`,sizeLabel:`7.4 GiB / 7.5 GiB`,etaLabel:`2m 0s`}}},p={args:{torrent:{...o,statusLabel:`Error`,statusVariant:`error`,downloadSpeedLabel:`0 B/s`,uploadSpeedLabel:`0 B/s`,etaLabel:`Unknown`}}},m={args:{torrent:{...o,name:`Example Download (2026) Extended Edition With Additional Bonus Content and an Extremely Long Filename for Layout Testing - 2160p HDR`}}},h={args:{pendingAction:`primary`}},g={args:{pendingAction:`remove`}},_={args:{disabled:!0}},v=[`Downloading`,`Stalled`,`Seeding`,`Stopped`,`NearlyComplete`,`Error`,`LongName`,`StopPending`,`RemovePending`,`Disabled`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    torrent: {
      ...baseTorrent,
      statusLabel: 'Stalled',
      statusVariant: 'neutral',
      downloadSpeedLabel: '0 B/s',
      etaLabel: 'Unknown',
    },
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    torrent: {
      ...baseTorrent,
      statusLabel: 'Seeding',
      statusVariant: 'seeding',
      progress: 100,
      progressLabel: '100.0%',
      sizeLabel: '7.5 GiB / 7.5 GiB',
      downloadSpeedLabel: '0 B/s',
      uploadSpeedLabel: '781 KiB/s',
      etaLabel: 'Complete',
    },
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    torrent: {
      ...baseTorrent,
      statusLabel: 'Stopped',
      statusVariant: 'stopped',
      downloadSpeedLabel: '0 B/s',
      uploadSpeedLabel: '0 B/s',
      etaLabel: 'Unknown',
      primaryActionLabel: 'Start',
    },
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    torrent: {
      ...baseTorrent,
      progress: 98.7,
      progressLabel: '98.7%',
      sizeLabel: '7.4 GiB / 7.5 GiB',
      etaLabel: '2m 0s',
    },
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    torrent: {
      ...baseTorrent,
      statusLabel: 'Error',
      statusVariant: 'error',
      downloadSpeedLabel: '0 B/s',
      uploadSpeedLabel: '0 B/s',
      etaLabel: 'Unknown',
    },
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    torrent: {
      ...baseTorrent,
      name: 'Example Download (2026) Extended Edition With Additional Bonus Content and an Extremely Long Filename for Layout Testing - 2160p HDR',
    },
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    pendingAction: 'primary',
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    pendingAction: 'remove',
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
  },
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as Disabled,c as Downloading,p as Error,m as LongName,f as NearlyComplete,g as RemovePending,u as Seeding,l as Stalled,h as StopPending,d as Stopped,v as __namedExportsOrder,s as default};