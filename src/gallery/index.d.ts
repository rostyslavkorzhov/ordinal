/** What scripts/index-plugin.ts reads from the files of the samples and the components. */
declare module "virtual:index" {
  export const samples: { page: string; name: string; id: string; title: string; text: string; file: string }[]
  export const components: Record<string, { base: boolean; parts: string[] }>
}
