export function useToast() {
  const ui = useUiStore()
  return { messages: computed(() => ui.toasts), success: (text: string) => ui.toast(text, 'success'), error: (text: string) => ui.toast(text, 'error'), info: (text: string) => ui.toast(text, 'info'), dismiss: ui.dismissToast }
}
