export default defineEventHandler((event) => {
  const siteConfig = useSiteConfig(event)
  console.log(siteConfig.name)
})