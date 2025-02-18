import { loader } from '@guolao/vue-monaco-editor'

import type { UmoEditorOptions } from '@/types'

// import App from './app.vue'
import { useUmoEditor } from './components'
import ProposalEditor from './components/toolbar/custom/proposal.vue'
const app = createApp(ProposalEditor)

const options = {}

app.use(useUmoEditor, options as unknown as UmoEditorOptions)

// Configure Monaco loader
loader.config({
  paths: {
    vs: 'https://cdn.jsdelivr.net/npm/monaco-editor@0.43.0/min/vs',
  },
})

app.mount('#app')
