import { Editor } from '@guolao/vue-monaco-editor/editor'
import { defineCustomElement } from 'vue'

const MonacoWrapper = defineCustomElement({
  props: {
    locale: String,
    content: String,
    readOnly: Boolean,
    placeholder: String,
    theme: String,
  },
  emits: ['update-content', 'ready', 'error'],
  setup(props, { emit }) {
    return () =>
      h(Editor, {
        ...props,
        onChange: (value) => emit('update-content', value),
        onMount: () => emit('ready'),
        onError: (error) => emit('error', error),
      })
  },
})

customElements.define('monaco-editor', MonacoWrapper)
