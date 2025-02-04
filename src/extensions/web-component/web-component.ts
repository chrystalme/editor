// import { createPinia } from 'pinia';
import { defineCustomElement } from 'vue'
import { createI18n } from 'vue-i18n'

import App from '@/app.vue'
import { i18n } from '@/i18n'

const UmoEditor = defineCustomElement({
  props: {
    locale: {
      type: String,
      default: 'en-US',
    },
    // Add other props your editor needs
  },
  setup(props: { locale: string }) {
    // Create a new pinia instance for each component instance
    // const pinia = createPinia()

    // Setup i18n for the web component
    const i18nInstance = createI18n({
      legacy: false,
      locale: props.locale,
      messages: i18n.global.messages,
    })
    i18nInstance.global.locale.value = props.locale

    // Provide the instances to the component
    provide('i18n', i18nInstance)
    // provide('pinia', pinia)

    return () => h(App)
  },
})

// Register the web component
customElements.define('umo-editor', UmoEditor)

// Export for manual registration if needed
export { UmoEditor }
