import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as u,R as i,lt as r}from"./iframe-DHIdqbMg.js";import{n,t}from"./MmButton-C7Ffq4-d.js";import{n as f,t as p}from"./MmFilterGroup-BpjNXf2V.js";import{n as c,t as l}from"./MmCalendarTemplate-ODtJBMl3.js";import{a,n as d,o,s,t as m}from"./calendar-date-LfRbfrxz.js";import{n as h,t as g}from"./MmCalendarHeader-DCsZTkDc.js";import{n as _,t as v}from"./MmCalendarGrid-DKG0FrQ-.js";import{n as y,t as b}from"./MmCalendarDetails-BiRocRWg.js";function x(e={}){return()=>({components:{MmCalendarTemplate:l,MmCalendarHeader:g,MmCalendarGrid:v,MmCalendarDetails:b,MmFilterGroup:p,MmButton:t},setup(){let u=`2026-11-05`,n=r(`2026-11-01`),t=r(`2026-11-05`),f=r(`all`),p=r(e.loading??!1),c=r(e.items??S),l=i(()=>f.value===`all`?c.value:c.value.filter(e=>e.type===f.value)),h=i(()=>l.value.filter(e=>d(e.date)===t.value)),g=i(()=>{let e=n.value.slice(0,7);return l.value.filter(u=>d(u.date)?.startsWith(e)).length}),_=i(()=>g.value===1?`1 release this month`:`${g.value} releases this month`);return{today:u,month:n,selectedDate:t,activeFilter:f,loading:p,filters:C,filteredItems:l,selectedItems:h,description:_,selectFilter:function(e){(e===`all`||e===`tv`||e===`movie`)&&(f.value=e)},selectDate:function(e){t.value=e;let u=`${e.slice(0,7)}-01`;u!==n.value&&(n.value=u)},previousMonth:function(){let e=o(n.value);e&&(n.value=m(s(e)),t.value=n.value)},nextMonth:function(){let e=o(n.value);e&&(n.value=m(a(e)),t.value=n.value)},goToToday:function(){n.value=`${u.slice(0,7)}-01`,t.value=u},refresh:function(){p.value||(p.value=!0,window.setTimeout(()=>{p.value=!1},600))}}},template:`
      <div style="width: 340px">
        <mm-calendar-template>
          <template #description>
            {{ description }}
          </template>

          <template #filters>
            <mm-filter-group
              :model-value="activeFilter"
              :options="filters"
              aria-label="Calendar filters"
              :disabled="loading"
              @update:model-value="selectFilter"
            />
          </template>

          <template #actions>
            <mm-button
              variant="secondary"
              size="small"
              @click="goToToday"
            >
              Today
            </mm-button>

            <mm-button
              variant="secondary"
              size="small"
              icon="refresh"
              icon-only
              aria-label="Refresh calendar"
              title="Refresh calendar"
              :disabled="loading"
              @click="refresh"
            />
          </template>

          <template #navigation>
            <mm-calendar-header
              :month="month"
              @previous="previousMonth"
              @next="nextMonth"
            />
          </template>

          <template v-if="loading" #status>
            <p role="status">Loading calendar releases…</p>
          </template>

          <mm-calendar-grid
            :month="month"
            :selected-date="selectedDate"
            :today="today"
            :items="filteredItems"
            @select="selectDate"
          />

          <template #details>
            <mm-calendar-details
              :date="selectedDate"
              :items="selectedItems"
              :loading="loading"
            />
          </template>
        </mm-calendar-template>
      </div>
    `})}var S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{u(),c(),h(),_(),y(),f(),n(),S=[{id:`sonarr-101`,source:`sonarr`,type:`tv`,title:`TV Show 1`,subtitle:`S02E03 · Episode 3`,date:`2026-11-05`,releaseType:`air`,posterUrl:null},{id:`radarr-201`,source:`radarr`,type:`movie`,title:`Movie 1`,subtitle:`2026`,date:`2026-11-05`,releaseType:`digital`,posterUrl:null},{id:`sonarr-102`,source:`sonarr`,type:`tv`,title:`TV Show 2`,subtitle:`S01E01 · Episode 1`,date:`2026-11-12`,releaseType:`air`,posterUrl:null},{id:`radarr-202`,source:`radarr`,type:`movie`,title:`Movie 2`,subtitle:`2026`,date:`2026-11-20`,releaseType:`physical`,posterUrl:null}],C=[{label:`All`,value:`all`},{label:`TV`,value:`tv`},{label:`Movies`,value:`movie`}],w={title:`Templates/Calendar`,component:l,tags:[`autodocs`]},T={render:x()},E={render:x({items:[]})},D={render:x({loading:!0})},O={render:x({items:S.filter(e=>e.type===`tv`)})},k={render:x({items:S.filter(e=>e.type===`movie`)})},A=[`Playground`,`Empty`,`Loading`,`TvReleases`,`MovieReleases`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: createStory(),
}`,...T.parameters?.docs?.source},description:{story:`Interactive calendar with TV episodes and movie releases.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: createStory({
    items: [],
  }),
}`,...E.parameters?.docs?.source},description:{story:`Calendar without scheduled releases.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: createStory({
    loading: true,
  }),
}`,...D.parameters?.docs?.source},description:{story:`Calendar displaying its loading state.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: createStory({
    items: items.filter((item) => item.type === 'tv'),
  }),
}`,...O.parameters?.docs?.source},description:{story:`Calendar containing only TV releases.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: createStory({
    items: items.filter((item) => item.type === 'movie'),
  }),
}`,...k.parameters?.docs?.source},description:{story:`Calendar containing only movie releases.`,...k.parameters?.docs?.description}}}})))()}j();export{E as Empty,D as Loading,k as MovieReleases,T as Playground,O as TvReleases,A as __namedExportsOrder,w as default};