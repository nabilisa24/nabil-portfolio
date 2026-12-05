import { useEffect, useState } from 'react'
import { sectionIds, type SectionId } from '../data/content'

export function useReadingProgress() {
  const [activeId, setActiveId] = useState<SectionId>(sectionIds[0])
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0

      const marker = window.innerHeight * 0.35
      let current = sectionIds[0]

      for (const id of sectionIds) {
        const element = document.getElementById(id)
        if (element && element.getBoundingClientRect().top <= marker) {
          current = id
        }
      }

      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight
      const atBottom = scrollable > 0 && window.scrollY >= scrollable - 2
      if (atBottom) current = sectionIds[sectionIds.length - 1]

      setActiveId(current)
      setProgress(
        scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0,
      )
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return { activeId, progress }
}
