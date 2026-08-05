import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Phone } from 'lucide-react'

const heroImages = [
  '/images/hero-food-nigeria-2.png',
  '/images/Jollof Rice Meal-img.png',
  '/images/hero-food-nigeria-3.png',
  '/images/hero-food-nigeria-1.png',
  '/images/Jollof-Spaghetti-1.jpeg',
  '/images/menu-efo-riro.jpg',
]

export default function Hero() {
  const labelRef = useRef<HTMLParagraphElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const subtextRef = useRef<HTMLParagraphElement>(null)
  const buttonsRef = useRef<HTMLDivElement>(null)
  const imageWrapRef = useRef<HTMLDivElement>(null)

  const [activeIndex, setActiveIndex] = useState(0)

  // Intro animation
  useEffect(() => {
    const tl = gsap.timeline()

    if (labelRef.current) {
      const text = labelRef.current.textContent || ''
      labelRef.current.innerHTML = ''
      const chars: HTMLSpanElement[] = []

      for (let i = 0; i < text.length; i++) {
        const span = document.createElement('span')
        span.textContent = text[i] === ' ' ? '\u00A0' : text[i]
        span.style.display = 'inline-block'
        span.style.opacity = '0'
        span.style.transform = 'translateY(24px)'
        labelRef.current.appendChild(span)
        chars.push(span)
      }

      tl.to(
        chars,
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.018,
          ease: 'power3.out',
        },
        0.1
      )
    }

    tl.fromTo(
      headingRef.current,
      { opacity: 0, y: 28 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
      0.25
    )

    tl.fromTo(
      subtextRef.current,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
      0.45
    )

    tl.fromTo(
      buttonsRef.current,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
      0.6
    )

    tl.fromTo(
      imageWrapRef.current,
      { opacity: 0, y: 24, scale: 0.985 },
      { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'power3.out' },
      0.2
    )

    return () => {
      tl.kill()
    }
  }, [])

  // Auto image rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroImages.length)
    }, 4500)

    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="home"
      className="bg-cream min-h-screen flex items-center pt-24 md:pt-28 pb-14 md:pb-16 overflow-hidden"
    >
      <div className="container-main w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10 md:gap-12 lg:gap-16">
          {/* LEFT CONTENT */}
          <div className="order-2 md:order-1 max-w-[560px] md:max-w-none">
            <p ref={labelRef} className="label-style mb-5">
              HOME-STYLE NIGERIAN KITCHEN
            </p>

            <h1
              ref={headingRef}
              className="font-serif text-[2.35rem] leading-[1.08] tracking-[-0.02em] text-charcoal sm:text-[2.8rem] md:text-[3.35rem] lg:text-[4.25rem] max-w-[11ch]"
            >
              Homestyle Nigerian Meals, Fresh Every Day
            </h1>

            <p
              ref={subtextRef}
              className="mt-5 max-w-[500px] font-sans text-[15px] leading-7 text-charcoal/72 sm:text-base opacity-0"
            >
              We cook trusted Nigerian meals daily — warm, comforting, and prepared with the kind of care that makes every plate feel like home.
            </p>

            <div
              ref={buttonsRef}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center opacity-0"
            >
              <a
                href="#menu"
                className="inline-flex min-w-[160px] items-center justify-center rounded-sm bg-charcoal px-7 py-3 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-[1px] hover:opacity-90"
              >
                View Menu
              </a>

              <a
                href="https://wa.me/2348030000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-w-[190px] items-center justify-center gap-2 rounded-sm border border-charcoal px-7 py-3 text-sm font-medium text-charcoal transition-all duration-200 hover:-translate-y-[1px] hover:bg-charcoal hover:text-white"
              >
                <Phone size={16} />
                Order on WhatsApp
              </a>
            </div>
          </div>

          {/* RIGHT IMAGE FRAME */}
          <div className="order-1 md:order-2">
            <div
              ref={imageWrapRef}
              className="relative mx-auto w-full max-w-[640px] opacity-0"
            >
              {/* Main image frame */}
              <div className="relative h-[360px] sm:h-[420px] md:h-[500px] lg:h-[560px] overflow-hidden rounded-[10px] bg-[#ddd7ca] shadow-[0_18px_50px_rgba(37,37,34,0.12)]">
                {heroImages.map((src, index) => (
                  <img
                    key={src}
                    src={src}
                    alt="La-Class Kitchen hero meal"
                    className={`absolute inset-0 h-full w-full object-cover transition-all ease-out ${
                      index === activeIndex
                        ? 'opacity-100 scale-100'
                        : 'opacity-0 scale-[1.04]'
                    }`}
                    style={{ transitionDuration: '1400ms' }}
                  />
                ))}

                {/* soft overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(34,32,28,0.18)] via-transparent to-transparent" />
              </div>

              {/* Floating accent card */}
              <div className="absolute -bottom-5 left-4 w-[220px] rounded-[8px] border border-[#e7e0d1] bg-[#fffdf7] px-5 py-4 shadow-[0_12px_30px_rgba(33,31,28,0.08)] sm:left-6 sm:w-[250px] md:left-[-22px]">
                <p className="font-serif text-[15px] text-charcoal">
                  Freshly cooked every day
                </p>
                <p className="mt-1 font-sans text-[13px] leading-6 text-charcoal/65">
                  Jollof rice, soups, family packs and small event catering prepared with local ingredients and home-style care.
                </p>
              </div>

              {/* slider dots */}
              <div className="mt-10 flex items-center justify-center gap-2 md:justify-end">
                {heroImages.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Show hero image ${index + 1}`}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      index === activeIndex
                        ? 'w-8 bg-charcoal'
                        : 'w-2.5 bg-charcoal/25 hover:bg-charcoal/40'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}