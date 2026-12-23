export function usePageSeo(title: string, description: string) {
  useSeoMeta({
    title: `${title} | Luna Beauty`,
    description,
    ogTitle: `${title} | Luna Beauty`,
    ogDescription: description,
    ogType: 'website'
  })
}
