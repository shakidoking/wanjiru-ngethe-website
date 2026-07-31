import { useEffect } from 'react'

export default function SEO({
  title,
  description,
  path = '/',
  image = '/og-image.jpg',
}) {
  useEffect(() => {
    const fullTitle = `${title} | Wanjiru Ng'ethe & Co. Advocates`
    document.title = fullTitle

    const setMeta = (name, content, attr = 'name') => {
      let el = document.querySelector(`meta[${attr}="${name}"]`)
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute(attr, name)
        document.head.appendChild(el)
      }
      el.setAttribute('content', content)
    }

    setMeta('description', description)
    setMeta('og:title', fullTitle, 'property')
    setMeta('og:description', description, 'property')
    setMeta('og:type', 'website', 'property')
    setMeta('og:image', image, 'property')
    setMeta('og:url', `https://wanjirungethe.co.ke${path}`, 'property')
    setMeta('twitter:card', 'summary_large_image')

    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', `https://wanjirungethe.co.ke${path}`)
  }, [title, description, path, image])

  return null
}