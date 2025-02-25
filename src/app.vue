<template>
  <umo-editor ref="editorRef" v-bind="options">
    <template #toolbar_base="props">
      <menus-button
        text="Generate Proposal"
        ico="file-line"
        huge
        :props="props"
        @menu-click="handleGenerateProposal"
      />
    </template>
  </umo-editor>
</template>

<script setup lang="ts">
import { shortId } from '@/utils/short-id'
// import { UmoEditor } from '../dist/umo-editor'
const handleGenerateProposal = () => {
  console.log('Local handler triggered')
  options.onGenerateProposal?.()
}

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
    content: `
  <!-- Cover Page -->
  <section class="cover-page">
    <div class="cover-content">
      <h1>Marine Insurance Proposal</h1>
      <p>Your Trusted Partner in Marine Safety</p>
      <p><em>Powered by [Your Marine Agency Name]</em></p>
    </div>
  </section>

  <!-- Main Content -->
  <section class="main-content">
    <h2>Proposal Details</h2>
    
    <div class="section">
      <h3>About Our Insurance</h3>
      <p>
        We offer comprehensive marine insurance coverage to protect your assets at sea.
        Our policies are designed to provide maximum security and peace of mind for
        shipping companies, private vessel owners, and marine operators.
      </p>
    </div>
    
    <div class="section">
      <h3>Coverage Highlights</h3>
      <ul>
        <li>Comprehensive hull and machinery coverage</li>
        <li>Protection against natural disasters</li>
        <li>Liability and third-party coverage</li>
        <li>Crew and personal accident coverage</li>
      </ul>
    </div>
    
    <div class="section">
      <h3>Contact Us</h3>
      <p>
        If you have any questions or need more information, please contact us at
        <a href="mailto:info@marineinsurance.com">info@marineinsurance.com</a>.
      </p>
      <p>
        We look forward to serving your marine insurance needs with a commitment to
        quality and reliability.
      </p>
    </div>
  </section>

  <!-- Footer -->
  <footer class="footer">
    <p>&copy; 2025 [Your Marine Agency Name]. All Rights Reserved.</p>
  </footer>
`,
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
    allowedMimeTypes: [
      'application/pdf',
      'image/svg+xml',
      'image/png',
      'image/jpeg',
      'image/gif',
      'image/webp',
      'video/mp4',
      'audio/*',
    ],
  },
  height: '100vh',
  user: {
    userId: 'umoeditor',
    nickName: 'Umo Editor',
    avatarUrl: 'https://tdesign.gtimg.com/site/avatar.jpg',
  },
  async onSave(content: string, page: number, document: { content: string }) {
    // localStorage.setItem('document:html', document.content)
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const success = true
        if (success) {
          // console.log('onSave', { content, page, document })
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
  async onAssistant(payload: { command: string; input: string }) {
    const { command, input } = payload
    const output = 'rich-text'
    const langs = ['en-US', 'zh-CN']
    // const messages = [
    //   {
    //     role: 'user',
    //     content: `Perform the following operation: 【${command}】.\n${input}`,
    //   },
    // ]
    const messages = [
      {
        role: 'system',
        content: `You are a document assistant. Based on the user's input text or HTML content, and the corresponding operation command, generate the required document content. Requirements are as follows:
          1. If the command does not require translation, respond in ${langs[0]};
          2. Return in ${output === 'rich-text' ? 'rich text (HTML)' : 'plain text (stripping out HTML tags)'} format;
          3. If you do not understand the user's command, prepend "[ERROR]: " to the returned content;
          4. Do not return any other extraneous content beyond this.`,
      },
      {
        role: 'user',
        content: `Perform the following operation: 【${command}】.\n${input}`,
      },
    ]
    try {
      // await new Promise((resolve) => setTimeout(resolve, 3000)) // Delete this line after testing
      const response = await fetch(
        'https://qumis-copilot-api-git-rapid-qumis.vercel.app/api/copilot',
        {
          method: 'POST',
          headers: {
            accept: '*/*',
            'accept-language': 'en-US,en;q=0.9',
            'content-type': 'application/json',
            origin: 'http://localhost:5173',
            referer: 'http://localhost:5173/',
            'sec-ch-ua':
              '"Not A(Brand";v="99", "Google Chrome";v="121", "Chromium";v="121"',
            'sec-ch-ua-mobile': '?0',
            'sec-ch-ua-platform': '"macOS"',
          },
          body: JSON.stringify({
            messages,
            stream: true,
            temperature: 0.5,
          }),
        },
      )
      const reader = response.body?.getReader()
      const decoder = new TextDecoder()
      return new ReadableStream({
        async start(controller) {
          // eslint-disable-next-line no-constant-condition
          while (true) {
            const result = await reader?.read()
            if (!result?.value) {
              controller.close()
              break
            }
            const { done, value } = result
            if (done) {
              controller.close()
              break
            }
            const text = decoder.decode(value, { stream: true })

            // Parse and clean the data
            const lines = text
              .split('\n')
              .filter((line) => line.trim().startsWith('data: '))
            for (const line of lines) {
              try {
                const jsonData = JSON.parse(line.replace('data: ', ''))
                const content = jsonData.choices?.[0]?.delta?.content ?? ''
                if (content?.trim()) {
                  controller.enqueue(content)
                }
              } catch (e) {
                // Ignore parsing errors for [DONE] message
                continue
              }
            }
          }
        },
      })
    } catch (error) {
      console.error('Assistant error:', error)
      throw new Error(`Assistant failed: ${(error as Error).message}`)
    }
  },
  async onGenerateProposal() {
    console.log('Proposal generation started')
    // Return a promise like your other methods
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const success = true
        if (success) {
          resolve('Proposal is generated...')
        } else {
          reject(new Error('Operation failed'))
        }
      }, 2000)
    })
  },
  async onCustomImportWordMethod() {
    return await Promise.resolve({
      value: '<p>测试导入word</p>',
    })
  },
})
</script>
<style>
html,
body {
  height: 100vh;
  width: 100%;
}
</style>
