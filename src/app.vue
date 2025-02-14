<template>
  <div class="box">
    <umo-editor ref="editorRef" v-bind="options" />
  </div>
</template>

<script setup lang="ts">
import { shortId } from '@/utils/short-id'

// import { UmoEditor } from '../dist/umo-editor'

const editorRef = $ref(null)
const templates = [
  {
    title: 'Task Assignment',
    description: 'Task Assignment Template',
    content:
      '<h1>Task Assignment</h1><h3>Task Name:</h3><p>[Brief description of the task]</p><h3>Responsible Party:</h3><p>[Name of the individual executing the task]</p><h3>Due Date:</h3><p>[Date the task needs to be completed by]</p><h3>Task Details:</h3><ol><li>[Step 1 of the task]</li><li>[Step 2 of the task]</li><li>[Step 3 of the task]...</li></ol><h3>Objective:</h3><p>[Specific goal or outcome the task aims to achieve]</p><h3>Notes:</h3><p>[Any additional information or notes]</p>',
  },
  {
    title: 'Weekly Work Report',
    description: 'Weekly Work Report Template',
    content:
      "<h1>Weekly Work Report</h1><h2>Summary of This Week's Work</h2><hr /><h3>Completed Tasks:</h3><ul><li>[Task 1 Name]: [Briefly describe the task and completion status]</li><li>[Task 2 Name]: [Briefly describe the task and completion status]</li><li>...</li></ul><h3>Ongoing Tasks:</h3><ul><li>[Task 1 Name]: [Briefly describe the current progress and next steps]</li><li>[Task 2 Name]: [Briefly describe the current progress and next steps]</li><li>...</li></ul><h3>Challenges & Issues:</h3><ul><li>[Issue 1]: [Describe the issue and current solution or needed support]</li><li>[Issue 2]: [Describe the issue and current solution or needed support]</li><li>...</li></ul><hr /><h2>Next Week's Work Plan</h2><h3>Scheduled Tasks:</h3><ul><li>[Task 1 Name]: [Briefly describe the task content planned for next week]</li><li>[Task 2 Name]: [Briefly describe the task content planned for next week]</li><li>...</li></ul><h3>Needed Support & Resources:</h3><ul><li>[Resource 1]: [Describe the required resource or support]</li><li>[Resource 2]: [Describe the required resource or support]</li><li>...</li></ul>",
  },
  {
    title: 'Proposal Document',
    description: 'Template for proposal documents',
    content: '<h1>Proposal Document</h1>',
  },
]
const options = $ref({
  toolbar: {
    // defaultMode: 'classic',
    // menus: ['base'],
    enableSourceEditor: true,
  },
  document: {
    content: localStorage.getItem('document:html') ?? '',
    // enableComment: false
  },
  templates,
  cdnUrl: 'https://cdn.umodoc.com',
  shareUrl: 'https://umodoc.com',
  file: {
    // allowedMimeTypes: [
    //   'application/pdf',
    //   'image/svg+xml',
    //   'video/mp4',
    //   'audio/*',
    // ],
  },
  user: {
    userId: 'umoeditor',
    nickName: 'Umo Editor',
    avatarUrl: 'https://tdesign.gtimg.com/site/avatar.jpg',
  },
  async onSave(content: string, page: number, document: { content: string }) {
    localStorage.setItem('document:html', document.content)
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const success = true
        if (success) {
          console.log('onSave', { content, page, document })
          resolve('操作成功')
        } else {
          reject(new Error('操作失败'))
        }
      }, 2000)
    })
  },
  async onFileUpload(file: File & { url?: string }) {
    if (!file) {
      throw new Error('没有找到要上传的文件')
    }
    console.log('onUpload', file)
    await new Promise((resolve) => setTimeout(resolve, 3000))
    return {
      id: shortId(),
      url: file.url ?? URL.createObjectURL(file),
      name: file.name,
      type: file.type,
      size: file.size,
    }
  },
  onFileDelete(id: string, url: string) {
    console.log(id, url)
  },
  async onAssistant() {
    return await Promise.resolve('<p>AI助手测试</p>')
  },
  async onCustomImportWordMethod() {
    return await Promise.resolve({
      value: '<p>测试导入word</p>',
    })
  },
})
</script>

<style>
.box {
  margin: 20px;
  height: calc(100vh - 40px);
  border: solid 1px #ddd;
  box-sizing: border-box;
  position: relative;
}

html,
body {
  height: 100vh;
  overflow: hidden;
}
</style>
