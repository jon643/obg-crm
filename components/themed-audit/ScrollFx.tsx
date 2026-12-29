'use client'

import { useEffect } from 'react'

/**
 * Scroll effects for the themed landing pages, with no animation library:
 * - sections marked data-rv fade up once as they enter the viewport
 * - numbers marked data-count count up once
 * - a thin progress bar tracks scroll depth
 * - on phones, a sticky audit button shows while the booking card is off screen
 * Hidden states are applied only after this runs, so the page reads fully
 * without JavaScript. Everything is skipped under prefers-reduced-motion.
 */
export default function ScrollFx() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.tl')
    if (!root) return
    const cleanups: (() => void)[] = []

    // Sticky audit button: visible whenever neither the booking card nor the first button is on screen.
    const stick = root.querySelector<HTMLElement>('.stick')
    const apply = root.querySelector<HTMLElement>('#apply')
    if (stick && apply) {
      const inView = new Set<Element>()
      const io = new IntersectionObserver(entries => {
        for (const e of entries) {
          if (e.isIntersecting) inView.add(e.target)
          else inView.delete(e.target)
        }
        stick.classList.toggle('on', inView.size === 0)
      })
      io.observe(apply)
      const heroButton = root.querySelector('.h-cta')
      if (heroButton) io.observe(heroButton)
      cleanups.push(() => io.disconnect())
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return () => cleanups.forEach(fn => fn())
    }

    // Reveal on scroll. Anything already on screen is shown at once.
    root.classList.add('fx')
    const reveal = new IntersectionObserver(
      entries => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          e.target.classList.add('in')
          reveal.unobserve(e.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    root.querySelectorAll('[data-rv]').forEach(el => reveal.observe(el))
    cleanups.push(() => reveal.disconnect())

    // Count-up for stat numbers such as "$450M+" or "25+ years".
    const counter = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        counter.unobserve(e.target)
        const el = e.target as HTMLElement
        const full = el.textContent ?? ''
        const m = full.match(/\d+/)
        if (!m) continue
        const target = Number(m[0])
        const start = performance.now()
        const tick = (now: number) => {
          const t = Math.min(1, Math.max(0, (now - start) / 900))
          const eased = 1 - Math.pow(1 - t, 3)
          el.textContent = full.replace(m[0], String(Math.round(target * eased)))
          if (t < 1) requestAnimationFrame(tick)
          else el.textContent = full
        }
        requestAnimationFrame(tick)
      }
    })
    root.querySelectorAll('[data-count]').forEach(el => counter.observe(el))
    cleanups.push(() => counter.disconnect())

    // Scroll progress bar.
    const bar = root.querySelector<HTMLElement>('.prog')
    if (bar) {
      let queued = false
      const update = () => {
        queued = false
        const max = document.documentElement.scrollHeight - window.innerHeight
        bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
      }
      const onScroll = () => {
        if (queued) return
        queued = true
        requestAnimationFrame(update)
      }
      window.addEventListener('scroll', onScroll, { passive: true })
      update()
      cleanups.push(() => window.removeEventListener('scroll', onScroll))
    }

    return () => cleanups.forEach(fn => fn())
  }, [])

  return null
}
