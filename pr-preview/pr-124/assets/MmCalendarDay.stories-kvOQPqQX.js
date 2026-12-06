import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ht as t,Vt as n}from"./iframe-Bdp_rVXY.js";import{n as r,t as i}from"./MmCalendarDay-CqglDIHW.js";var a,o,s,c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),r(),t(),{fn:a}=__STORYBOOK_MODULE_TEST__,o={id:`episode-101`,source:`sonarr`,type:`tv`,title:`Example Series`,subtitle:`S01E01 · Pilot`,date:`2026-11-05`,releaseType:`air`,posterUrl:null},s={id:`movie-201`,source:`radarr`,type:`movie`,title:`Example Movie`,subtitle:`2026`,date:`2026-11-05`,releaseType:`digital`,posterUrl:null},c={title:`Molecules/CalendarDay`,component:i,tags:[`autodocs`],args:{date:`2026-11-05`,day:5,items:[],isToday:!1,isSelected:!1,isOutsideMonth:!1,tooltipId:void 0,onSelect:a(),onPreview:a()},argTypes:{date:{control:`text`,description:`Calendar date in YYYY-MM-DD format.`},day:{control:{type:`number`,min:1,max:31}},items:{control:`object`,description:`Releases scheduled for this date.`},isToday:{control:`boolean`},isSelected:{control:`boolean`},isOutsideMonth:{control:`boolean`},tooltipId:{control:`text`,description:`ID of an associated tooltip, when present.`}},parameters:{layout:`centered`},decorators:[()=>({template:`<div style="width: 60px"><story /></div>`})]},l={},u={args:{isToday:!0}},d={args:{isSelected:!0}},f={args:{items:[o]}},p={args:{items:[s]}},m={args:{items:[o,s]}},h={args:{isSelected:!0,items:[o,s]}},g={args:{day:30,date:`2026-10-30`,isOutsideMonth:!0}},_={args:{isToday:!0,items:[o]}},v=[`Default`,`Today`,`Selected`,`TvRelease`,`MovieRelease`,`MixedReleases`,`SelectedWithReleases`,`OutsideMonth`,`TodayWithReleases`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    isToday: true,
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    isSelected: true,
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    items: [tvItem],
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    items: [movieItem],
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    items: [tvItem, movieItem],
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    isSelected: true,
    items: [tvItem, movieItem],
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    day: 30,
    date: '2026-10-30',
    isOutsideMonth: true,
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    isToday: true,
    items: [tvItem],
  },
}`,..._.parameters?.docs?.source}}}})))()}y();export{l as Default,m as MixedReleases,p as MovieRelease,g as OutsideMonth,d as Selected,h as SelectedWithReleases,u as Today,_ as TodayWithReleases,f as TvRelease,v as __namedExportsOrder,c as default};