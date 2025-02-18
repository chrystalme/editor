<template>
  <umo-editor v-bind="editorOptions">
    <template #toolbar_export="props">
      <umo-menu-button
        text="Generate Proposal"
        ico="file-line"
        huge
        :props="props"
        @menu-click="handleGenerateProposal(props)"
      />
    </template>
  </umo-editor>
</template>

<script setup lang="ts">
import { UmoEditor, UmoMenuButton } from '@/components'
import type { UmoEditorOptions } from '@/types'

const props = defineProps<{
  onGenerateProposal?: (props: UmoEditorOptions) => Promise<void>
}>()

// Default implementation
const defaultGenerateProposal = (props: any) => {
  console.log('Generating proposal...', props)
}

const handleGenerateProposal = async (props: any) => {
  try {
    await (props.onGenerateProposal || defaultGenerateProposal)(props)
  } catch (error) {
    console.error('Error generating proposal:', error)
  }
}

// Combine props with default options
const editorOptions = computed(() => ({
  ...props,
  onGenerateProposal: props.onGenerateProposal ?? defaultGenerateProposal,
}))
</script>
