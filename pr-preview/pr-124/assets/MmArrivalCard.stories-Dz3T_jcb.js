import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ht as t,Vt as n}from"./iframe-CdbWZtUH.js";import{n as r,t as i}from"./MmArrivalCard-BVbz6pQa.js";var a,o,s,c,l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),r(),t(),{fn:a}=__STORYBOOK_MODULE_TEST__,o={id:`movie-1`,type:`Movie`,title:`Movie 1`,subtitle:`2026`,dateAdded:`2026-10-20T12:00:00.000Z`,imageId:`movie-1`,imageTag:null,unread:!1},s={title:`Molecules/ArrivalCard`,component:i,tags:[`autodocs`],args:{arrival:o,image:null,busy:!1,mediaUrl:null,onToggleUnread:a()}},c={},l={args:{arrival:{...o,unread:!0}}},u={args:{arrival:{...o,id:`episode-1`,type:`Episode`,title:`Episode 1`,subtitle:`TV Show 1 · S01E01`,imageId:`tv-show-1`,unread:!1}}},d={args:{arrival:{...o,id:`episode-2`,type:`Episode`,title:`Episode 2`,subtitle:`TV Show 1 · S01E02`,imageId:`tv-show-1`,unread:!0}}},f={args:{arrival:{...o,title:`Movie 1 — Extended Edition With Additional Bonus Content and an Extremely Long Title for Layout Testing`,subtitle:`2026 · Extended Edition With an Extremely Long Subtitle for Layout Testing`}}},p={args:{image:null}},m={args:{arrival:{...o,title:`Movie 2`},image:`data:image/svg+xml;charset=utf-8,`+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="180" viewBox="0 0 120 180"><rect width="120" height="180" fill="#153326"/><circle cx="60" cy="64" r="28" fill="#22c55e"/><text x="60" y="123" text-anchor="middle" font-size="13" fill="white">MOVIE</text></svg>`)}},h={args:{arrival:{...o,unread:!0},busy:!0}},g={args:{arrival:{...o,dateAdded:`invalid-date`}}},_={args:{arrival:{...o,id:`0123456789abcdef0123456789abcdef`},mediaUrl:`https://media.example.com/jellyfin/web/#/details?id=0123456789abcdef0123456789abcdef`}},v={args:{arrival:{...o,id:`abcdef0123456789abcdef0123456789`,type:`Episode`,title:`Episode 1`,subtitle:`TV Show 1 · S01E01`,imageId:`tv-show-1`},mediaUrl:`https://media.example.com/jellyfin/web/#/details?id=abcdef0123456789abcdef0123456789`}},y=[`Movie`,`NewMovie`,`Episode`,`NewEpisode`,`LongTitle`,`MissingArtwork`,`WithArtwork`,`Busy`,`InvalidDate`,`LinkedMovie`,`LinkedEpisode`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    arrival: {
      ...baseArrival,
      unread: true,
    },
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    arrival: {
      ...baseArrival,
      id: 'episode-1',
      type: 'Episode',
      title: 'Episode 1',
      subtitle: 'TV Show 1 · S01E01',
      imageId: 'tv-show-1',
      unread: false,
    },
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    arrival: {
      ...baseArrival,
      id: 'episode-2',
      type: 'Episode',
      title: 'Episode 2',
      subtitle: 'TV Show 1 · S01E02',
      imageId: 'tv-show-1',
      unread: true,
    },
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    arrival: {
      ...baseArrival,
      title:
        'Movie 1 — Extended Edition With Additional Bonus Content and an Extremely Long Title for Layout Testing',
      subtitle: '2026 · Extended Edition With an Extremely Long Subtitle for Layout Testing',
    },
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    image: null,
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    arrival: {
      ...baseArrival,
      title: 'Movie 2',
    },
    image:
      'data:image/svg+xml;charset=utf-8,' +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="180" viewBox="0 0 120 180"><rect width="120" height="180" fill="#153326"/><circle cx="60" cy="64" r="28" fill="#22c55e"/><text x="60" y="123" text-anchor="middle" font-size="13" fill="white">MOVIE</text></svg>',
      ),
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    arrival: {
      ...baseArrival,
      unread: true,
    },
    busy: true,
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    arrival: {
      ...baseArrival,
      dateAdded: 'invalid-date',
    },
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    arrival: {
      ...baseArrival,
      id: '0123456789abcdef0123456789abcdef',
    },
    mediaUrl:
      'https://media.example.com/jellyfin/web/#/details?id=0123456789abcdef0123456789abcdef',
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    arrival: {
      ...baseArrival,
      id: 'abcdef0123456789abcdef0123456789',
      type: 'Episode',
      title: 'Episode 1',
      subtitle: 'TV Show 1 · S01E01',
      imageId: 'tv-show-1',
    },
    mediaUrl:
      'https://media.example.com/jellyfin/web/#/details?id=abcdef0123456789abcdef0123456789',
  },
}`,...v.parameters?.docs?.source}}}})))()}b();export{h as Busy,u as Episode,g as InvalidDate,v as LinkedEpisode,_ as LinkedMovie,f as LongTitle,p as MissingArtwork,c as Movie,d as NewEpisode,l as NewMovie,m as WithArtwork,y as __namedExportsOrder,s as default};