import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Phone, MapPin, Clock, MessageCircle } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const contactItems = [
  {
    title: 'Phone',
    value: '08035245129',
    icon: <Phone size={16} className="text-gold flex-shrink-0" />,
  },
  {
    title: 'Location',
    value: 'Lagos, Nigeria',
    icon: <MapPin size={16} className="text-gold flex-shrink-0" />,
  },
  {
    title: 'Hours',
    value: 'Mon – Sat: 8AM – 8PM',
    icon: <Clock size={16} className="text-gold flex-shrink-0" />,
  },
  {
    title: 'WhatsApp Orders',
    value: 'Chat with us to place an order',
    icon: <MessageCircle size={16} className="text-gold flex-shrink-0" />,
    href: 'https://wa.me/2348035245129',
  },
]

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const leftRef = useRef<HTMLDivElement>(null)
  const rightRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      if (leftRef.current) {
        gsap.fromTo(
          leftRef.current.children,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: leftRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        )
      }

      if (rightRef.current) {
        gsap.fromTo(
          rightRef.current.children,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: rightRef.current,
              start: 'top 84%',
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
      id="contact"
      ref={sectionRef}
      className="bg-charcoal py-20 md:py-28"
    >
      <div className="container-main">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Content */}
          <div ref={leftRef} className="lg:col-span-7">
            <p className="label-style">GET IN TOUCH</p>

            <h2 className="font-serif text-3xl md:text-[40px] leading-[1.12] tracking-tight text-cream mt-4 max-w-[12ch]">
              Order Your Next Meal with Ease
            </h2>

            <p className="font-sans text-[15px] md:text-base leading-7 text-cream/75 max-w-[560px] mt-5">
              Place your order on WhatsApp, give us a call, or send a quick
              message. We’re available Monday to Saturday for fresh homestyle
              Nigerian meals, family portions, and small catering requests.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="https://wa.me/2348035245129"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-gold text-cream font-sans text-[13px] md:text-sm font-medium uppercase tracking-[0.12em] px-7 md:px-8 py-3.5 rounded-sm hover:opacity-90 transition-opacity duration-200"
              >
                Order via WhatsApp
              </a>

              <a
                href="tel:08030000000"
                className="inline-flex items-center justify-center border border-cream/20 text-cream font-sans text-[13px] md:text-sm font-medium uppercase tracking-[0.12em] px-7 md:px-8 py-3.5 rounded-sm hover:border-cream/40 hover:text-cream transition-colors duration-200"
              >
                Call the Kitchen
              </a>
            </div>
          </div>

          {/* Right Details */}
          <div ref={rightRef} className="lg:col-span-5">
            <div className="border border-cream/10 bg-white/[0.02] rounded-sm p-6 md:p-8">
              <p className="font-serif text-sm uppercase tracking-[0.14em] text-cream/45 mb-6">
                Contact Details
              </p>

              <div className="space-y-5">
                {contactItems.map((item) => {
                  const content = (
                    <div className="flex items-start gap-3">
                      {item.icon}
                      <div className="min-w-0">
                        <p className="font-sans text-[12px] uppercase tracking-[0.12em] text-cream/45">
                          {item.title}
                        </p>
                        <p className="font-sans text-[15px] md:text-base text-cream/85 leading-6 mt-1">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  )

                  return item.href ? (
                    <a
                      key={item.title}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block hover:opacity-85 transition-opacity duration-200"
                    >
                      {content}
                    </a>
                  ) : (
                    <div
                      key={item.title}
                      className="border-b border-cream/8 pb-5 last:border-b-0 last:pb-0"
                    >
                      {content}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}