import 'virtual:svg-icons-register'

import { useStore } from '@/composables/store'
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
const initUmoEditor = (element: HTMLElement, options: UmoEditorOptions) => {
  const { setOptions } = useStore()
  setOptions(options)

  const app = createApp(ProposalEditor, options, {
    onGenerateProposal: options.onGenerateProposal,
  })
  app.mount(element)

  return {
    destroy: () => {
      app.unmount()
    },

    onGenerateProposal: async (props: any) => {
      const instance = app._instance
      if (instance) {
        await instance.exposed?.handleGenerateProposal(props)
      }
    },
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
