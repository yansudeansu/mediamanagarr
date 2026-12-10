import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ht as t,N as n,Vt as r,lt as i}from"./iframe-quXxRJ3Y.js";import{n as a,t as o}from"./MmTorrentConfirmation-DYab1Bav.js";var s,c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{r(),n(),a(),t(),{fn:s}=__STORYBOOK_MODULE_TEST__,c={id:`a`.repeat(40),name:`Example Download (2026) 1080p WEB-DL`},l={id:`b`.repeat(40),name:`Another Download S01E01 1080p WEB-DL`},u={title:`Molecules/TorrentConfirmation`,component:o,tags:[`autodocs`],args:{item:c,loading:!1,title:`Remove item?`,description:`This will remove the item. Its associated files will be kept unless you choose to delete them below.`,deleteFilesLabel:`Also delete associated files`,deleteFilesHint:`Permanently delete the associated files from disk.`,deleteFilesWarning:`Warning: Associated files will also be deleted. This cannot be undone.`,onConfirm:s(),onCancel:s()},argTypes:{item:{control:`object`,description:`The item selected for removal, or null to hide the confirmation.`},loading:{control:`boolean`,description:`Whether the removal operation is processing.`},title:{control:`text`,description:`Confirmation heading.`},description:{control:`text`,description:`Explanation of the removal operation.`},deleteFilesLabel:{control:`text`,description:`Label for the optional file-deletion checkbox.`},deleteFilesHint:{control:`text`,description:`Additional explanation of the file-deletion option.`},deleteFilesWarning:{control:`text`,description:`Warning displayed when file deletion is selected.`},onConfirm:{description:`Emitted with the item ID and deleteFiles choice.`},onCancel:{description:`Emitted when the user cancels removal.`}},decorators:[()=>({template:`<div style="width: 380px; max-width: 100%;"><story /></div>`})]},d={},f={args:{loading:!0}},p={args:{item:{...c,name:`Example Download (2026) Extended Edition With Additional Bonus Content and an Extremely Long Filename for Layout Testing 2160p HDR`}}},m={args:{item:null}},h={args:{title:`Remove download?`,description:`This download will be removed from the service. Downloaded files will be kept unless you select the option below.`,deleteFilesLabel:`Also delete downloaded files`,deleteFilesHint:`Permanently delete the downloaded data from disk.`,deleteFilesWarning:`Warning: Downloaded files will also be deleted. This cannot be undone.`}},g={render:e=>({components:{MmTorrentConfirmation:o},setup(){let t=i(c);function n(){t.value=null,e.onCancel?.()}function r(n){e.onConfirm?.(n),t.value=null}return{args:e,selectedItem:t,item:c,anotherItem:l,handleCancel:n,handleConfirm:r}},template:`
      <div style="display: flex; flex-direction: column; gap: 12px;">
        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
          <button
            type="button"
            @click="selectedItem = item"
          >
            Open first item
          </button>

          <button
            type="button"
            @click="selectedItem = anotherItem"
          >
            Open second item
          </button>
        </div>

        <mm-torrent-confirmation
          :item="selectedItem"
          :loading="args.loading"
          :title="args.title"
          :description="args.description"
          :delete-files-label="args.deleteFilesLabel"
          :delete-files-hint="args.deleteFilesHint"
          :delete-files-warning="args.deleteFilesWarning"
          @confirm="handleConfirm"
          @cancel="handleCancel"
        />
      </div>
    `})},_=[`Default`,`Loading`,`LongTorrentName`,`Hidden`,`CustomCopy`,`Interactive`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true,
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    item: {
      ...item,
      name: 'Example Download (2026) Extended Edition With Additional Bonus Content and an Extremely Long Filename for Layout Testing 2160p HDR',
    },
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    item: null,
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Remove download?',
    description:
      'This download will be removed from the service. Downloaded files will be kept unless you select the option below.',
    deleteFilesLabel: 'Also delete downloaded files',
    deleteFilesHint: 'Permanently delete the downloaded data from disk.',
    deleteFilesWarning: 'Warning: Downloaded files will also be deleted. This cannot be undone.',
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: (args) => ({
    components: { MmTorrentConfirmation },

    setup() {
      const selectedItem = ref<ConfirmationItem | null>(item)

      function handleCancel(): void {
        selectedItem.value = null
        args.onCancel?.()
      }

      function handleConfirm(payload: { id: string; deleteFiles: boolean }): void {
        args.onConfirm?.(payload)
        selectedItem.value = null
      }

      return {
        args,
        selectedItem,
        item,
        anotherItem,
        handleCancel,
        handleConfirm,
      }
    },

    template: \`
      <div style="display: flex; flex-direction: column; gap: 12px;">
        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
          <button
            type="button"
            @click="selectedItem = item"
          >
            Open first item
          </button>

          <button
            type="button"
            @click="selectedItem = anotherItem"
          >
            Open second item
          </button>
        </div>

        <mm-torrent-confirmation
          :item="selectedItem"
          :loading="args.loading"
          :title="args.title"
          :description="args.description"
          :delete-files-label="args.deleteFilesLabel"
          :delete-files-hint="args.deleteFilesHint"
          :delete-files-warning="args.deleteFilesWarning"
          @confirm="handleConfirm"
          @cancel="handleCancel"
        />
      </div>
    \`,
  }),
}`,...g.parameters?.docs?.source},description:{story:`Demonstrates opening, cancelling, and reopening the confirmation.

The delete-files checkbox must be unchecked every time the
confirmation is reopened or a different item is selected.`,...g.parameters?.docs?.description}}}})))()}v();export{h as CustomCopy,d as Default,m as Hidden,g as Interactive,f as Loading,p as LongTorrentName,_ as __namedExportsOrder,u as default};