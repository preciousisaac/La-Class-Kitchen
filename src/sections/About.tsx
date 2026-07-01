import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { number: '7+', label: 'Years Cooking' },
  { number: '500+', label: 'Happy Customers' },
  { number: '50+', label: 'Dishes on Menu' },
]

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      // IMAGE
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { opacity: 0, scale: 0.98 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: imageRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        )
      }

      // CONTENT (single block animation)
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.children,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        )
      }

      // STATS
      if (statsRef.current) {
        gsap.fromTo(
          statsRef.current.children,
          { opacity: 0, y: 15 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 88%',
              once: true,
            },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-white py-20 md:py-[120px]"
    >
      <div className="container-main">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          
          {/* Image */}
          <div ref={imageRef}>
            <div className="rounded-[10px] overflow-hidden shadow-image">
              <img
                src="/images/about-kitchen.jpg"
                alt="La-Class Kitchen cooking environment"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div ref={contentRef}>
            <p className="label-style">ABOUT US</p>

            <h2 className="font-serif text-3xl text-center md:text-[40px] leading-[1.1] text-charcoal mt-4 tracking-tight">
              Cooking the Way You Would at Home
            </h2>

            <p className="font-sans text-base text-charcoal/70 mt-6 leading-relaxed">
              La-Class Kitchen started with one simple idea: everyone deserves a
              good home-cooked meal, even on busy days. We prepare Nigerian
              dishes the traditional way — fresh ingredients, slow cooking, and
              attention to detail.
            </p>

            <p className="font-sans text-base text-charcoal/70 mt-4 leading-relaxed">
              Based in Lagos, we serve daily meals, family packs, and small
              event catering. Every dish is cooked fresh and served with care.
            </p>

            {/* Stats */}
            <div
              ref={statsRef}
              className="grid grid-cols-3 gap-4 mt-10 pt-8 border-t border-charcoal/10"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="text-center md:text-left">
                  <p className="font-serif text-2xl text-charcoal">
                    {stat.number}
                  </p>
                  <p className="font-sans text-xs uppercase text-charcoal/50 tracking-wide">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}