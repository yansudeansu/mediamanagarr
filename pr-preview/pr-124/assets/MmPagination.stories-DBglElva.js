import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ht as t,Vt as n}from"./iframe-BwE0omHs.js";import{n as r,t as i}from"./MmPagination-Bcr1hYNH.js";function a(){return e=>{let[,t]=o();return{components:{MmPagination:i},setup(){function n(e){t({page:e})}return{args:e,handlePageChange:n}},template:`
        <div style="width: 340px;">
          <MmPagination
            :page="args.page"
            :total-pages="args.totalPages"
            @update:page="handlePageChange"
          />
        </div>
      `}}}var o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),r(),t(),{useArgs:o}=__STORYBOOK_MODULE_PREVIEW_API__,s={title:`Molecules/Pagination`,component:i,tags:[`autodocs`],args:{page:1,totalPages:10},argTypes:{page:{control:{type:`number`,min:1}},totalPages:{control:{type:`number`,min:0}}}},c={render:a()},l={args:{page:1,totalPages:10},render:a()},u={args:{page:5,totalPages:10},render:a()},d={args:{page:10,totalPages:10},render:a()},f={args:{page:1,totalPages:1},render:a()},p={args:{page:25,totalPages:50},render:a()},m=[`Default`,`FirstPage`,`MiddlePage`,`LastPage`,`SinglePage`,`ManyPages`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: interactiveStory(),
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    page: 1,
    totalPages: 10,
  },
  render: interactiveStory(),
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    page: 5,
    totalPages: 10,
  },
  render: interactiveStory(),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    page: 10,
    totalPages: 10,
  },
  render: interactiveStory(),
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    page: 1,
    totalPages: 1,
  },
  render: interactiveStory(),
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    page: 25,
    totalPages: 50,
  },
  render: interactiveStory(),
}`,...p.parameters?.docs?.source}}}})))()}h();export{c as Default,l as FirstPage,d as LastPage,p as ManyPages,u as MiddlePage,f as SinglePage,m as __namedExportsOrder,s as default};