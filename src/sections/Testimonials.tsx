import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    name: 'Amara O.',
    location: 'Lekki, Lagos',
    quote:
      'La-Class Kitchen has been our family favourite for Sunday dinners. The jollof rice tastes just like homemade, and every meal arrives fresh and warm.',
  },
  {
    name: 'Tunde B.',
    location: 'Yaba, Lagos',
    quote:
      'Their egusi soup and pounded yam are consistently delicious. I order lunch almost every week and the quality never drops.',
  },
  {
    name: 'Ngozi M.',
    location: 'Victoria Island',
    quote:
      "They catered my daughter's birthday and everything was excellent. The food arrived on time and our guests couldn't stop asking where it came from.",
  },
  
]

function animateText(
  element: HTMLElement | null,
  trigger: HTMLElement | null
) {
  if (!element || !trigger) return

  const text = element.textContent || ''

  element.innerHTML = ''

  const chars: HTMLSpanElement[] = []

  for (let i = 0; i < text.length; i++) {
    const span = document.createElement('span')

    span.textContent =
      text[i] === ' ' ? '\u00A0' : text[i]

    span.style.display = 'inline-block'
    span.style.opacity = '0'
    span.style.transform = 'translateY(30px)'

    element.appendChild(span)

    chars.push(span)
  }

  gsap.to(chars, {
    opacity: 1,
    y: 0,
    duration: 0.55,
    stagger: 0.018,
    ease: 'power3.out',
    scrollTrigger: {
      trigger,
      start: 'top 82%',
      once: true,
    },
  })
}

export default function Testimonials() {
  const labelRef = useRef<HTMLParagraphElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    animateText(labelRef.current, labelRef.current)
    animateText(headingRef.current, headingRef.current)

    if (!gridRef.current) return

    const cards = Array.from(gridRef.current.children)

    gsap.set(cards, {
      opacity: 0,
      y: 40,
    })

    const tween = gsap.to(cards, {
      opacity: 1,
      y: 0,
      duration: 0.75,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: gridRef.current,
        start: 'top 82%',
        once: true,
      },
    })

    return () => {
      tween.kill()
    }
  }, [])

  return (
    <section className="bg-sand py-20 md:py-28">
      <div className="container-main">

        <div className="text-center max-w-2xl mx-auto">
          <p
            ref={labelRef}
            className="label-style"
          >
            WHAT PEOPLE SAY
          </p>

          <h2
            ref={headingRef}
            className="font-serif text-3xl md:text-[44px] leading-tight text-charcoal mt-4"
          >
            Loved by Families Across Lagos
          </h2>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mt-16"
        >
          {testimonials.map((item) => (
            <article
              key={item.name}
              className="
                group
                relative
                bg-white
                rounded-2xl
                border
                border-charcoal/10
                p-8
                transition-all
                duration-300
                hover:-translate-y-2
                hover:shadow-[0_18px_45px_rgba(0,0,0,0.08)]
              "
            >
              <div className="flex gap-1 mb-5 text-gold text-sm">
                ★★★★★
              </div>

              <p className="font-sans text-[16px] leading-8 text-charcoal/75">
                "{item.quote}"
              </p>

              <div className="mt-8 pt-6 border-t border-charcoal/10 flex items-center gap-4">

                <div className="w-12 h-12 rounded-full bg-[#EFE7CF] flex items-center justify-center font-serif text-lg text-charcoal">
                  {item.name.charAt(0)}
                </div>

                <div>
                  <h3 className="font-serif text-lg text-charcoal">
                    {item.name}
                  </h3>

                  <p className="font-sans text-sm text-charcoal/55">
                    {item.location}
                  </p>
                </div>

              </div>

              <div className="absolute left-0 bottom-0 h-[2px] w-0 bg-gold transition-all duration-500 group-hover:w-full"></div>

            </article>
          ))}
        </div>

      </div>
    </section>
  )
}