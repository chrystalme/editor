import 'virtual:svg-icons-register'

import { useStore } from '@/composables/store'
import { defaultOptions } from '@/options'
import type { UmoEditorOptions } from '@/types'

import UmoEditor from './index.vue'
import UmoMenuButton from './menus/button.vue'
import UmoDialog from './modal.vue'
import ProposalEditor from './toolbar/custom/proposal.vue'
import UmoTooltip from './tooltip.vue'

const useUmoEditor = {
  install: (app: any, options: UmoEditorOptions) => {
    // 组件配置
    const { setOptions } = useStore()
    setOptions(options)
    // 使用组件
    app.component(UmoEditor.name ?? 'UmoEditor instance', UmoEditor)
  },
}

// Add a direct initialization function for non-Vue usage
const initUmoEditor = (element: HTMLElement, customOptions: UmoEditorOptions = defaultOptions) => {
  const mergeOptions = {
    ...defaultOptions,
    ...customOptions,
  }
  const { setOptions } = useStore()
  setOptions(mergeOptions)

  const app = createApp(ProposalEditor, mergeOptions)
  app.mount(element)

  return {
    destroy: () => {
      app.unmount()
    },

    onGenerateProposal: mergeOptions.onGenerateProposal,
  }
}

export {
  UmoEditor as default,
  initUmoEditor,
  UmoDialog,
  UmoEditor,
  UmoMenuButton,
  UmoTooltip,
  useUmoEditor,
}
