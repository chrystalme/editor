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
import { templates } from '@/utils/templates'

const handleGenerateProposal = () => {
  console.log('Local handler triggered')
  options.onGenerateProposal?.()
}

const editorRef = $ref(null)

const options = $ref({
  toolbar: {
    // defaultMode: 'classic',
    // menus: ['base'],
    enableSourceEditor: true,
  },
  document: {
    content: localStorage.getItem('document:html') ?? '',
    editorProps: {},
    parseOptions: {
      preserveWhitespace: true, // This was "full", changed - May be affection the table style
    },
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
      'image/jpg',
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
    const langs = ['en-US']
    // const messages = [
    //   {
    //     role: 'user',
    //     content: `${
    //       command === 'Generate Table'
    //         ? templates[5].content
    //         : `Perform the following operation: 【${command}】${input} strip any backticks and html`
    //     }`,
    //   },
    // ]
    const messages = [
      {
        role: 'system',
        content: `You are a document assistant. Based on the user's input text or HTML content, and the corresponding operation command, generate the required document content. Requirements are as follows:
          1. If the command does not require translation, respond in ${langs[0]};
          2. Return in ${output === 'rich-text' ? 'rich text, without the <html> and <body> tags as well as backticks with html telling me it is html' : 'plain text (stripping out HTML tags)'} format;
          3. If you do not understand the user's command, prepend "[ERROR]: " to the returned content;
          4. Do not return any other extraneous content beyond this.
          5. ${command === 'Generate Table' ? `${templates[5].content}, use exact styling as template, minify output html and strip any backticks` : `Perform the following operation: 【${command}】${input} strip any backticks and html`}`,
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

    try {
      // First, show a confirmation dialog
      if (
        !confirm(
          'Warning: This action will replace all content in the editor. Do you want to continue?',
        )
      ) {
        console.log('Proposal generation cancelled by user')
        return 'Operation cancelled'
      }

      const { content } = options.document

      const messages = [
        {
          role: 'system',
          content:
            "You are a proposal generation assistant. Based on the user's document content, generate a professional business proposal with appropriate formatting in HTML.",
        },
        {
          role: 'user',
          content: `Generate a proposal based on this content:\n${content}`,
        },
      ]

      const response = await fetch(
        'https://qumis-copilot-api-git-rapid-qumis.vercel.app/api/copilot',
        {
          method: 'POST',
          headers: {
            accept: '*/*',
            'accept-language': 'en-US,en;q=0.9',
            'content-type': 'application/json',
            origin: window.location.origin,
            referer: window.location.href,
          },
          body: JSON.stringify({
            messages,
            stream: true,
            temperature: 0.7,
          }),
        },
      )

      // Create status indicator
      const statusDiv = document.createElement('div')
      statusDiv.className = 'proposal-status'
      statusDiv.style.position = 'fixed'
      statusDiv.style.bottom = '20px'
      statusDiv.style.right = '20px'
      statusDiv.style.padding = '10px 15px'
      statusDiv.style.background = '#f8f9fa'
      statusDiv.style.border = '1px solid #ddd'
      statusDiv.style.borderRadius = '5px'
      statusDiv.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)'
      statusDiv.style.zIndex = '1000'
      statusDiv.innerHTML = 'Generating proposal...'
      document.body.appendChild(statusDiv)

      // Clear existing content
      options.document.content = ''

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()

      // Use ReadableStream like in onAssistant
      return new ReadableStream({
        async start(controller) {
          let generatedContent = ''

          // eslint-disable-next-line no-constant-condition
          while (true) {
            const result = await reader?.read()
            if (!result) {
              controller.close()
              break
            }

            const { done, value } = result
            if (done) {
              controller.close()
              break
            }

            const text = decoder.decode(value, { stream: true })

            // Parse and process the data
            const lines = text
              .split('\n')
              .filter((line) => line.trim().startsWith('data: '))

            for (const line of lines) {
              try {
                const jsonData = JSON.parse(line.replace('data: ', ''))
                const content = jsonData.choices?.[0]?.delta?.content ?? ''
                if (content?.trim()) {
                  // Update the document content directly
                  generatedContent += content
                  options.document.content = generatedContent
                  controller.enqueue(content)
                }
              } catch (e) {
                // Ignore parsing errors for [DONE] message
                continue
              }
            }
          }

          // Clean up
          document.body.removeChild(statusDiv)
          // Show completion notification
          const completionNotice = document.createElement('div')
          completionNotice.className = 'completion-notice'
          completionNotice.style.position = 'fixed'
          completionNotice.style.bottom = '20px'
          completionNotice.style.right = '20px'
          completionNotice.style.padding = '10px 15px'
          completionNotice.style.background = '#e6f7e6'
          completionNotice.style.border = '1px solid #b8dab8'
          completionNotice.style.borderRadius = '5px'
          completionNotice.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)'
          completionNotice.style.zIndex = '1000'
          completionNotice.innerHTML = 'Proposal generation complete!'

          // Auto-dismiss after 3 seconds
          document.body.appendChild(completionNotice)
          setTimeout(() => {
            document.body.removeChild(completionNotice)
          }, 3000)
        },
      })
    } catch (error) {
      console.error('Proposal generation failed:', error)
      throw new Error(
        `Failed to generate proposal: ${(error as Error).message}`,
      )
    }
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
