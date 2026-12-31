import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,lt as r}from"./iframe-Cl9T-f1J.js";import{n,t as i}from"./MmButton-Dxtk4-eS.js";import{n as a,t as o}from"./MmDownloadsTemplate-BBARxVbE.js";import{n as s,t as c}from"./MmTransferStats-BZNt0sdY.js";import{n as l,t as u}from"./MmTorrentConfirmation-BurLdx1Y.js";import{n as d,t as f}from"./MmTorrentList-CV2iWLAt.js";var p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{t(),a(),n(),s(),d(),l(),p=Array.from({length:12},(e,t)=>function(e){let t=[`downloading`,`neutral`,`seeding`,`stopped`],r=[`Downloading`,`Stalled`,`Seeding`,`Stopped`],n=(e-1)%t.length,i=t[n],a=r[n],o=e%2!=0,s=Math.ceil(e/2),c=o?`Movie ${s} (2026) 1080p WEB-DL`:`TV Show ${s} S01E01 1080p WEB-DL`,l=Math.min(1,e/20),u=i===`stopped`;return{id:e.toString(16).padStart(40,`0`),name:c,statusLabel:a,statusVariant:i,progress:l*100,progressLabel:`${(l*100).toFixed(1)}%`,sizeLabel:`${Math.round(l*1024)} MiB / 1.0 GiB`,downloadSpeedLabel:e%4==0?`0 B/s`:`${e}.0 MiB/s`,uploadSpeedLabel:e%3==0?`512 KiB/s`:`0 B/s`,etaLabel:`${e*10}m`,primaryActionLabel:u?`Start`:`Stop`}}(t+1)),m={title:`Templates/DownloadsTemplate`,component:o,tags:[`autodocs`],parameters:{layout:`centered`},decorators:[()=>({template:`<div style="width: 340px; max-width: 100%;"><story /></div>`})]},h={render:()=>({components:{MmDownloadsTemplate:o,MmButton:i,MmTransferStats:c,MmTorrentList:f,MmTorrentConfirmation:u},setup(){let e=r(1),t=r([...p]),n=r(null);return{page:e,torrents:t,selectedTorrent:n,selectTorrent:function(e){let r=t.value.find(t=>t.id===e);n.value=r?{id:r.id,name:r.name}:null},confirmRemoval:function(e){t.value=t.value.filter(t=>t.id!==e.id),n.value=null},handlePrimaryAction:function(e){t.value=t.value.map(t=>{if(t.id!==e)return t;let r=t.primaryActionLabel===`Start`;return{...t,statusLabel:r?`Downloading`:`Stopped`,statusVariant:r?`downloading`:`stopped`,primaryActionLabel:r?`Stop`:`Start`}})}}},template:`
      <MmDownloadsTemplate>
        <template #actions>
          <MmButton
            variant="secondary"
            size="small"
            icon="refresh"
          >
            Refresh
          </MmButton>
        </template>

        <template #stats>
          <MmTransferStats
            :download-speed="4 * 1024 * 1024"
            :upload-speed="512 * 1024"
          />
        </template>

        <template v-if="selectedTorrent" #confirmation>
          <MmTorrentConfirmation
            :item="selectedTorrent"
            title="Remove torrent?"
            description="Remove this torrent from the download client."
            delete-files-label="Also delete downloaded files"
            delete-files-hint="Permanently delete downloaded data."
            delete-files-warning="This cannot be undone."
            confirm-label="Remove torrent"
            @cancel="selectedTorrent = null"
            @confirm="confirmRemoval"
          />
        </template>

        <MmTorrentList
          v-model:page="page"
          :torrents="torrents"
          @primary-action="handlePrimaryAction"
          @remove="selectTorrent"
        />
      </MmDownloadsTemplate>
    `})},g={render:()=>({components:{MmDownloadsTemplate:o,MmTransferStats:c,MmTorrentList:f},setup(){return{page:r(1)}},template:`
      <MmDownloadsTemplate>
        <template #stats>
          <MmTransferStats
            :download-speed="0"
            :upload-speed="0"
          />
        </template>

        <MmTorrentList
          v-model:page="page"
          :torrents="[]"
        />
      </MmDownloadsTemplate>
    `})},_={render:()=>({components:{MmDownloadsTemplate:o},template:`
      <MmDownloadsTemplate>
        <p
          role="status"
          style="margin: 0; color: var(--muted); font-size: 12px;"
        >
          Loading downloads…
        </p>
      </MmDownloadsTemplate>
    `})},v={render:()=>({components:{MmDownloadsTemplate:o,MmButton:i},setup(){let e=r(!1);return{retrying:e,retry:function(){e.value=!0}}},template:`
      <MmDownloadsTemplate>
        <div role="alert">
          <p
            style="margin: 0 0 10px; color: var(--danger); font-size: 12px;"
          >
            Unable to load downloads from qBittorrent.
          </p>

          <MmButton
            variant="secondary"
            size="small"
            :loading="retrying"
            @click="retry"
          >
            Retry
          </MmButton>
        </div>
      </MmDownloadsTemplate>
    `})},y={render:()=>({components:{MmDownloadsTemplate:o,MmTransferStats:c,MmTorrentList:f,MmTorrentConfirmation:u},setup(){let e=r(1),t=r({id:p[0].id,name:p[0].name});return{page:e,mockTorrents:p,selectedTorrent:t,confirmRemoval:function(){t.value=null}}},template:`
      <MmDownloadsTemplate>
        <template #stats>
          <MmTransferStats
            :download-speed="4 * 1024 * 1024"
            :upload-speed="512 * 1024"
          />
        </template>

        <template v-if="selectedTorrent" #confirmation>
          <MmTorrentConfirmation
            :item="selectedTorrent"
            title="Remove torrent?"
            description="Remove this torrent from the download client."
            delete-files-label="Also delete downloaded files"
            delete-files-hint="Permanently delete downloaded data."
            delete-files-warning="This cannot be undone."
            confirm-label="Remove torrent"
            @cancel="selectedTorrent = null"
            @confirm="confirmRemoval"
          />
        </template>

        <MmTorrentList
          v-model:page="page"
          :torrents="mockTorrents"
        />
      </MmDownloadsTemplate>
    `})},b=[`Default`,`Empty`,`Loading`,`Error`,`RemovalConfirmation`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      MmDownloadsTemplate,
      MmButton,
      MmTransferStats,
      MmTorrentList,
      MmTorrentConfirmation
    },
    setup() {
      const page = ref(1);
      const torrents = ref<TorrentCardData[]>([...mockTorrents]);
      const selectedTorrent = ref<ConfirmationItem | null>(null);
      function selectTorrent(id: string): void {
        const torrent = torrents.value.find(item => item.id === id);
        selectedTorrent.value = torrent ? {
          id: torrent.id,
          name: torrent.name
        } : null;
      }
      function confirmRemoval(payload: {
        id: string;
        deleteFiles: boolean;
      }): void {
        torrents.value = torrents.value.filter(torrent => torrent.id !== payload.id);
        selectedTorrent.value = null;
      }
      function handlePrimaryAction(id: string): void {
        torrents.value = torrents.value.map(torrent => {
          if (torrent.id !== id) {
            return torrent;
          }
          const stopped = torrent.primaryActionLabel === 'Start';
          return {
            ...torrent,
            statusLabel: stopped ? 'Downloading' : 'Stopped',
            statusVariant: stopped ? 'downloading' as const : 'stopped' as const,
            primaryActionLabel: stopped ? 'Stop' : 'Start'
          };
        });
      }
      return {
        page,
        torrents,
        selectedTorrent,
        selectTorrent,
        confirmRemoval,
        handlePrimaryAction
      };
    },
    template: \`
      <MmDownloadsTemplate>
        <template #actions>
          <MmButton
            variant="secondary"
            size="small"
            icon="refresh"
          >
            Refresh
          </MmButton>
        </template>

        <template #stats>
          <MmTransferStats
            :download-speed="4 * 1024 * 1024"
            :upload-speed="512 * 1024"
          />
        </template>

        <template v-if="selectedTorrent" #confirmation>
          <MmTorrentConfirmation
            :item="selectedTorrent"
            title="Remove torrent?"
            description="Remove this torrent from the download client."
            delete-files-label="Also delete downloaded files"
            delete-files-hint="Permanently delete downloaded data."
            delete-files-warning="This cannot be undone."
            confirm-label="Remove torrent"
            @cancel="selectedTorrent = null"
            @confirm="confirmRemoval"
          />
        </template>

        <MmTorrentList
          v-model:page="page"
          :torrents="torrents"
          @primary-action="handlePrimaryAction"
          @remove="selectTorrent"
        />
      </MmDownloadsTemplate>
    \`
  })
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      MmDownloadsTemplate,
      MmTransferStats,
      MmTorrentList
    },
    setup() {
      const page = ref(1);
      return {
        page
      };
    },
    template: \`
      <MmDownloadsTemplate>
        <template #stats>
          <MmTransferStats
            :download-speed="0"
            :upload-speed="0"
          />
        </template>

        <MmTorrentList
          v-model:page="page"
          :torrents="[]"
        />
      </MmDownloadsTemplate>
    \`
  })
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      MmDownloadsTemplate
    },
    template: \`
      <MmDownloadsTemplate>
        <p
          role="status"
          style="margin: 0; color: var(--muted); font-size: 12px;"
        >
          Loading downloads…
        </p>
      </MmDownloadsTemplate>
    \`
  })
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      MmDownloadsTemplate,
      MmButton
    },
    setup() {
      const retrying = ref(false);
      function retry(): void {
        retrying.value = true;
      }
      return {
        retrying,
        retry
      };
    },
    template: \`
      <MmDownloadsTemplate>
        <div role="alert">
          <p
            style="margin: 0 0 10px; color: var(--danger); font-size: 12px;"
          >
            Unable to load downloads from qBittorrent.
          </p>

          <MmButton
            variant="secondary"
            size="small"
            :loading="retrying"
            @click="retry"
          >
            Retry
          </MmButton>
        </div>
      </MmDownloadsTemplate>
    \`
  })
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      MmDownloadsTemplate,
      MmTransferStats,
      MmTorrentList,
      MmTorrentConfirmation
    },
    setup() {
      const page = ref(1);
      const selectedTorrent = ref<ConfirmationItem | null>({
        id: mockTorrents[0]!.id,
        name: mockTorrents[0]!.name
      });
      function confirmRemoval(): void {
        selectedTorrent.value = null;
      }
      return {
        page,
        mockTorrents,
        selectedTorrent,
        confirmRemoval
      };
    },
    template: \`
      <MmDownloadsTemplate>
        <template #stats>
          <MmTransferStats
            :download-speed="4 * 1024 * 1024"
            :upload-speed="512 * 1024"
          />
        </template>

        <template v-if="selectedTorrent" #confirmation>
          <MmTorrentConfirmation
            :item="selectedTorrent"
            title="Remove torrent?"
            description="Remove this torrent from the download client."
            delete-files-label="Also delete downloaded files"
            delete-files-hint="Permanently delete downloaded data."
            delete-files-warning="This cannot be undone."
            confirm-label="Remove torrent"
            @cancel="selectedTorrent = null"
            @confirm="confirmRemoval"
          />
        </template>

        <MmTorrentList
          v-model:page="page"
          :torrents="mockTorrents"
        />
      </MmDownloadsTemplate>
    \`
  })
}`,...y.parameters?.docs?.source}}}})))()}x();export{h as Default,g as Empty,v as Error,_ as Loading,y as RemovalConfirmation,b as __namedExportsOrder,m as default};