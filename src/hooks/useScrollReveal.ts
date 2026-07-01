import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useTextReveal() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return

    const el = ref.current
    const text = el.textContent || ''
    el.innerHTML = ''

    const chars: HTMLSpanElement[] = []
    for (let i = 0; i < text.length; i++) {
      const span = document.createElement('span')
      span.textContent = text[i] === ' ' ? '\u00A0' : text[i]
      span.style.display = 'inline-block'
      span.style.opacity = '0'
      span.style.transform = 'translateY(40px)'
      el.appendChild(span)
      chars.push(span)
    }

    const tween = gsap.to(chars, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.02,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 80%',
        once: true,
      },
    })

    return () => {
      tween.kill()
    }
  }, [])

  return ref
}

export function useImageFadeIn() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return

    const tween = gsap.fromTo(
      ref.current,
      { opacity: 0, scale: 0.97 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          once: true,
        },
      }
    )

    return () => {
      tween.kill()
    }
  }, [])

  return ref
}

export function useStaggerReveal(staggerDelay = 0.1) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return

    const children = ref.current.children
    if (!children.length) return

    gsap.set(children, { opacity: 0, y: 40 })

    const tween = gsap.to(children, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: staggerDelay,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 80%',
        once: true,
      },
    })

    return () => {
      tween.kill()
    }
  }, [staggerDelay])

  return ref
}
