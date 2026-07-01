import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    name: 'Daily Meals',
    desc: 'Fresh meals cooked every morning. Order by 9AM for same-day lunch delivery across Lagos.',
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="#5C6B4E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="32" cy="30" r="14" />
        <path d="M20 48h24M24 48v4M40 48v4" />
        <path d="M28 20h8M32 16v8" />
      </svg>
    ),
  },
  {
    name: 'Home Delivery',
    desc: 'Hot meals delivered to your door in insulated packaging. Delivery available within Lekki, Victoria Island, and Yaba.',
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="#5C6B4E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="8" y="24" width="28" height="18" rx="2" />
        <circle cx="16" cy="48" r="4" />
        <circle cx="40" cy="48" r="4" />
        <path d="M36 30h8l6 8v6" />
        <circle cx="50" cy="48" r="4" />
      </svg>
    ),
  },
  {
    name: 'Small Event Catering',
    desc: 'Birthdays, office meetings, family gatherings. We handle the cooking so you can enjoy your event.',
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="#5C6B4E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 48h32M20 48V32a12 12 0 0124 0v16" />
        <path d="M14 20h36M18 20v-4a4 4 0 014-4h20a4 4 0 014 4v4" />
      </svg>
    ),
  },
  {
    name: 'Family Meal Packs',
    desc: 'Feed the whole family with our generous meal packs. Serves 4–6 people. Available for pickup or delivery.',
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="#5C6B4E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="20" cy="18" r="6" />
        <circle cx="44" cy="18" r="6" />
        <circle cx="32" cy="14" r="6" />
        <path d="M12 48c0-8 4-14 10-14s10 6 10 14M32 48c0-8 4-14 10-14s10 6 10 14" />
      </svg>
    ),
  },
]

export default function Services() {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const labelRef = useRef<HTMLParagraphElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!labelRef.current) return
    const text = labelRef.current.textContent || ''
    labelRef.current.innerHTML = ''
    const chars: HTMLSpanElement[] = []
    for (let i = 0; i < text.length; i++) {
      const span = document.createElement('span')
      span.textContent = text[i] === ' ' ? '\u00A0' : text[i]
      span.style.display = 'inline-block'
      span.style.opacity = '0'
      span.style.transform = 'translateY(40px)'
      labelRef.current.appendChild(span)
      chars.push(span)
    }
    const tween = gsap.to(chars, {
      opacity: 1, y: 0, duration: 0.6, stagger: 0.02, ease: 'power3.out',
      scrollTrigger: { trigger: labelRef.current, start: 'top 80%', once: true },
    })
    return () => { tween.kill() }
  }, [])

  useEffect(() => {
    if (!headingRef.current) return
    const text = headingRef.current.textContent || ''
    headingRef.current.innerHTML = ''
    const chars: HTMLSpanElement[] = []
    for (let i = 0; i < text.length; i++) {
      const span = document.createElement('span')
      span.textContent = text[i] === ' ' ? '\u00A0' : text[i]
      span.style.display = 'inline-block'
      span.style.opacity = '0'
      span.style.transform = 'translateY(40px)'
      headingRef.current.appendChild(span)
      chars.push(span)
    }
    const tween = gsap.to(chars, {
      opacity: 1, y: 0, duration: 0.6, stagger: 0.02, ease: 'power3.out',
      scrollTrigger: { trigger: headingRef.current, start: 'top 80%', once: true },
    })
    return () => { tween.kill() }
  }, [])

  useEffect(() => {
    if (!gridRef.current) return
    const children = gridRef.current.children
    gsap.set(children, { opacity: 0, y: 30 })
    const tween = gsap.to(children, {
      opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: 'power3.out',
      scrollTrigger: { trigger: gridRef.current, start: 'top 80%', once: true },
    })
    return () => { tween.kill() }
  }, [])

  return (
    <section id="services" className="bg-white py-20 md:py-[120px]">
      <div className="container-main max-w-[960px]">
        <div className="text-center">
          <p ref={labelRef} className="label-style">WHAT WE DO</p>
          <h2 ref={headingRef} className="font-serif text-3xl md:text-[40px] leading-[1.1] text-charcoal mt-4 tracking-tight">
            Daily Meals, Delivered Fresh
          </h2>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
          {services.map((service) => (
            <div key={service.name} className="text-center p-8">
              <div className="flex justify-center mb-5 group">
                <div className="transition-transform duration-300 group-hover:scale-105">
                  {service.icon}
                </div>
              </div>
              <h3 className="font-serif text-2xl text-charcoal">{service.name}</h3>
              <p className="font-sans text-[15px] text-charcoal/65 mt-3 leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
