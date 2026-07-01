import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const trustItems = [
  {
    number: '01',
    title: 'Fresh Daily',
    desc: 'Every meal is prepared fresh each morning using carefully selected ingredients. Nothing is reheated from yesterday.',
  },
  {
    number: '02',
    title: 'Local Ingredients',
    desc: 'We source from trusted local markets and suppliers to ensure authentic Nigerian flavours in every dish.',
  },
  {
    number: '03',
    title: 'Trusted Kitchen',
    desc: 'For years, Lagos families have trusted us for consistent quality, generous portions, and dependable service.',
  },
  {
    number: '04',
    title: 'Fast Delivery',
    desc: 'Meals are packaged carefully and delivered promptly so they arrive warm and ready to enjoy.',
  },
]

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.from(imageRef.current, {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      })

      gsap.from('.why-item', {
        opacity: 0,
        y: 30,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 80%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="bg-[#fbf8f1] py-20 md:py-[120px]"
    >
      <div className="container-main">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left Image */}
          <div ref={imageRef}>
            <div className="overflow-hidden rounded-[10px]">
              <img
                src="/images/whychooseus-img.png"
                alt="Fresh Nigerian food preparation"
                className="w-full h-[420px] md:h-[560px] object-cover"
              />
            </div>
          </div>

          {/* Right Content */}
          <div ref={contentRef}>
            <p className="label-style">
              WHY TRUST US
            </p>

            <h2 className="font-serif text-3xl md:text-[42px] leading-[1.1] text-charcoal mt-4 max-w-[560px]">
              Cooking You Can Count On Every Day
            </h2>

            <div className="mt-12">
              {trustItems.map((item) => (
                <div
                  key={item.number}
                  className="why-item py-6 border-b border-charcoal/10"
                >
                  <div className="flex gap-5 items-start">

                    <span className="font-serif text-3xl text-gold min-w-[55px]">
                      {item.number}
                    </span>

                    <div>
                      <h3 className="font-serif text-xl md:text-2xl text-charcoal">
                        {item.title}
                      </h3>

                      <p className="font-sans text-charcoal/70 leading-relaxed mt-3">
                        {item.desc}
                      </p>
                    </div>

                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}