// import { createPinia } from 'pinia';
import { isString } from '@tool-belt/type-predicates'
import { createApp, defineCustomElement } from 'vue'
import { createI18n } from 'vue-i18n'

import App from '@/app.vue'
import { useUmoEditor } from '@/components'
import { i18n } from '@/i18n'

interface UmoEditorProps {
  locale: string
  content?: string
  readOnly?: boolean
  placeholder?: string
  theme?: 'light' | 'dark'
}
const umoDocCreate = (options: UmoEditorProps) => {
  const app = createApp(App)
  app.use(useUmoEditor, options)
  return app
}

const UmoEditor = defineCustomElement({
  name: 'UmoEditor',
  props: {
    locale: {
      type: String,
      default: 'en-US',
      validator: (value: unknown) => isString(value),
    },
    content: {
      type: String,
      default: '',
    },
    readOnly: {
      type: Boolean,
      default: false,
    },
    placeholder: {
      type: String,
      default: '',
    },
    theme: {
      type: String,
      default: 'light',
      validator: (value: unknown) =>
        isString(value) && ['light', 'dark'].includes(value),
    },
  },
  emits: ['update:content', 'ready', 'error'],
  setup(
    props: UmoEditorProps,
    { emit }: { emit: (event: string, ...args: any[]) => void },
    { expose }: { expose: (instance: any) => void },
  ) {
    const editorContent = ref(props.content)
    const editorReady = ref(false)

    const i18nInstance = createI18n({
      legacy: false,
      locale: props.locale,
      messages: i18n.global.messages,
    })

    // Provide i18n instance
    provide('i18n', i18nInstance)

    // Watch for locale changes
    watch(
      () => props.locale,
      (newLocale: any) => {
        i18nInstance.global.locale.value = newLocale
      },
    )

    // Watch for content changes from parent
    watch(
      () => props.content,
      (newContent: any) => {
        editorContent.value = newContent
      },
    )

    // Computed theme class
    const themeClass = computed(() => `umo-editor--theme-${props.theme}`)

    onMounted(() => {
      editorReady.value = true
      emit('ready')
    })

    const handleContentUpdate = (newContent: string) => {
      editorContent.value = newContent
      emit('update:content', newContent)
    }

    const handleError = (error: Error) => {
      emit('error', error)
    }

    const app = umoDocCreate(props)
    expose({ app })

    return h(App, {
      props: {
        content: editorContent.value,
        readOnly: props.readOnly,
        placeholder: props.placeholder,
        theme: props.theme,
      },
      class: themeClass.value,
      on: {
        update: handleContentUpdate,
        error: handleError,
      },
    })
  },
})

// Register the web component
customElements.define('umo-editor', UmoEditor)

// Export for manual registration if needed
export { UmoEditor }
export type { UmoEditorProps }

/**
 * Here I am following the Instruction to recreate the web component
 */

// import { createPinia } from 'pinia'
// import { defineCustomElement } from 'vue'

// import Editor from '@/components/index.vue'
// import type { UmoEditorOptions } from '@/types'

// // Create a proper Vue Custom Element wrapper
// const EditorElement = defineCustomElement({
//   props: {
//     // Define all the props from your UmoEditorOptions type
//     editorKey: String,
//     locale: String,
//     theme: String,
//     height: String,
//     content: String,
//     readOnly: Boolean,
//     // ... define other props you need
//   },

//   setup(props: UmoEditorOptions) {
//     // Create a new app instance for proper Vue context
//     const app = createApp({})
//     const pinia = createPinia()
//     app.use(pinia)

//     return () =>
//       h(Editor, {
//         ...props,
//         // Add any event handlers if needed
//         onReady: (evt: CustomEvent) => {
//           const event = new CustomEvent('ready', { detail: evt.detail })
//           window.dispatchEvent(event)
//         },
//         onError: (evt: CustomEvent) => {
//           const event = new CustomEvent('error', { detail: evt.detail })
//           window.dispatchEvent(event)
//         },
//       })
//   },
// })

// // Register the custom element
// customElements.define('umo-editor', EditorElement)

// export { EditorElement as UmoEditor }
