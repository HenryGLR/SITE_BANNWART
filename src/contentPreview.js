export const showContentPreview = import.meta.env.DEV
  || (import.meta.env.VITE_CONTENT_PREVIEW === 'true' && !__HAS_PUBLIC_SITE_URL__)
