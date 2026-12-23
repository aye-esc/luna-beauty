export function useDebounce<T>(source: Ref<T>, delay = 250) {
  const value = ref(source.value) as Ref<T>
  let timer: ReturnType<typeof setTimeout> | undefined
  watch(source, (next) => { if (timer) clearTimeout(timer); timer = setTimeout(() => { value.value = next }, delay) })
  onScopeDispose(() => { if (timer) clearTimeout(timer) })
  return readonly(value)
}
