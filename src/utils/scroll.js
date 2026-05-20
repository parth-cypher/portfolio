export function scrollToSection(href) {
  if (!href?.startsWith('#')) {
    return
  }

  const target = document.querySelector(href)

  if (!target) {
    return
  }

  target.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  })
}
