<template>
  <umo-editor v-bind="editorOptions">
    <template #toolbar_base="slotProps">
      <umo-menu-button
        text="Generate Proposal"
        ico="file-line"
        huge
        :props="slotProps"
        @menu-click="handleGenerateProposal"
      />
    </template>
  </umo-editor>
</template>

<script setup lang="ts">
import { UmoEditor, UmoMenuButton } from '@/components'
import { useStore } from '@/composables/store'
import type { UmoEditorOptions } from '@/types'

// Pull store to merge editor options
const { options: storeOptions } = useStore()


// Actual method used by the menu-click
async function handleGenerateProposal() {
  try {
    // Access directly from the editor options
    if (editorOptions.value.onGenerateProposal) {
      await editorOptions.value.onGenerateProposal(editorOptions.value)
    } else {
      // Fallback if not defined (can use defaultOptions implementation)
      console.log('Default: Generating proposal...', editorOptions.value)
      await new Promise((resolve) => setTimeout(resolve, 1000))
    }
  } catch (error) {
    console.error('Error generating proposal:', error)
  }
}

// Use store options directly
const editorOptions = computed<UmoEditorOptions>(() => ({
  ...storeOptions.value,
}))
</script>
