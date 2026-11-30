const configuredSiteUrl = import.meta.env.VITE_SITE_URL as string | undefined

export const siteOrigin = (configuredSiteUrl || 'https://dev-hub-nu-nine.vercel.app').replace(/\/+$/, '')
