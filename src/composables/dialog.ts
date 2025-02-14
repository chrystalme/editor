import type { DialogOptions, MessageOptions } from 'tdesign-vue-next'
import { DialogPlugin, MessagePlugin } from 'tdesign-vue-next'
const { container } = useStore()

export const useAlert = (
  params: Omit<DialogOptions, 'attach' | 'placement' | 'cancelBtn'>,
) => {
  return DialogPlugin.alert({
    attach: container,
    placement: 'center',
    ...params,
  })
}
export const useConfirm = (params: DialogOptions) => {
  return DialogPlugin.confirm({
    attach: container,
    placement: 'center',
    preventScrollThrough: false,
    cancelBtn: t('dialog.cancel'),
    ...params,
  })
}
export const useMessage = (type: string, params: string | MessageOptions) => {
  const options = typeof params === 'string' ? { content: params } : params
  return (
    MessagePlugin[type as keyof typeof MessagePlugin] as
      | CallableFunction
      | undefined
  )?.({
    attach: container,
    ...options,
  })
}
