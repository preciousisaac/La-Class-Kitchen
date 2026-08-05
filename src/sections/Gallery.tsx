import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const galleryImages = [
  { src: '/images/jollof-rice.png', caption: 'JOLLOF RICE' },
  { src: '/images/Fresh-Ingredients-1.jpg', caption: 'FRESH INGREDIENTS' },
  { src: '/images/Okro-Okra-soup-Catering.png', caption: 'OKRO SOUP' },
  { src: '/images/yummy-spicy-fried-plaintains-1.png', caption: 'YUMMY SPICY FRIED PLAINTAINS' },
   { src: '/images/Vegetable-Soup.png', caption: 'VEGETABLE-SOUP & SWALLOW' },
   { src: '/images/Jollof-Spaghetti-2.jpg', caption: 'JOLLOF SPAGHETTI' },
  { src: '/images/about-kitchen.jpg', caption: 'OUR KITCHEN' },
]

export default function Gallery() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!wrapperRef.current || !trackRef.current) return

    const mm = gsap.matchMedia()

    // DESKTOP ONLY (horizontal scroll)
    mm.add('(min-width: 768px)', () => {
      const track = trackRef.current!
      const distance = track.scrollWidth - window.innerWidth

      const tween = gsap.to(track, {
        x: -distance,
        ease: 'none',
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: 'top top',
          end: () => `+=${distance}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      })

      return () => tween.kill()
    })

    return () => mm.revert()
  }, [])

  return (
    <section className="bg-white py-20 md:py-28">
      {/* Header */}
      <div className="text-center mb-14">
        <p className="label-style">GALLERY</p>
        <h2 className="font-serif text-3xl md:text-[40px] leading-[1.1] text-charcoal mt-4 tracking-tight">
          A Peek Into Our Kitchen
        </h2>
      </div>

      {/* Gallery */}
      <div ref={wrapperRef} className="overflow-hidden">
        <div
          ref={trackRef}
          className="flex gap-6 pl-6 md:pl-10 w-max"
        >
          {galleryImages.map((item, i) => (
            <div key={i} className="flex-shrink-0 w-[80vw] md:w-[60vw]">
              <div className="h-[45vh] md:h-[70vh] rounded overflow-hidden">
                <img
                  src={item.src}
                  alt={item.caption}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="font-serif text-xs uppercase tracking-[2px] text-charcoal mt-4 text-center">
                {item.caption}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* MOBILE fallback spacing */}
      <div className="md:hidden px-6 mt-10 space-y-10">
        {galleryImages.map((item, i) => (
          <div key={i}>
            <div className="h-[260px] rounded overflow-hidden">
              <img
                src={item.src}
                alt={item.caption}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="font-serif text-xs uppercase tracking-[2px] text-charcoal mt-3 text-center">
              {item.caption}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}