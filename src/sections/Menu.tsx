import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const menuItems = [
  {
    name: 'Ogbono Soup & Fufu',
    desc: 'Rich ogbono soup served with soft swallow, cooked the traditional Nigerian way.',
    price: '₦2,500',
    image: '/images/gbono Soup-Swallow.png',
  },
  {
    name: 'Egusi Soup & Pounded Yam',
    desc: 'Rich egusi soup with assorted meat, served with smooth pounded yam.',
    price: '₦3,000',
    image: '/images/menu-egusi.jpg',
  },
  {
    name: 'Fried Rice & Grilled Chicken',
    desc: 'Fragrant fried rice with mixed vegetables and seasoned grilled chicken.',
    price: '₦2,800',
    image: '/images/menu-fried-rice.jpg',
  },
  {
    name: 'Efo Riro & Amala',
    desc: 'Traditional vegetable stew with assorted meats served with soft amala.',
    price: '₦2,500',
    image: '/images/menu-efo-riro.jpg',
  },
  {
    name: 'Pepper Soup',
    desc: 'Spicy goat meat pepper soup with yam. Light, warm, and comforting.',
    price: '₦2,000',
    image: '/images/menu-pepper-soup.jpg',
  },
  {
    name: 'Suya Platter',
    desc: 'Grilled spicy beef skewers with onions, tomatoes, and peppers.',
    price: '₦3,500',
    image: '/images/spicy-suya.jpg',
  },
  {
    name: 'Ofada Rice & Sauce',
    desc: 'Local Ofada rice served with ayamase sauce and fried plantain.',
    price: '₦2,200',
    image: '/images/menu-ofada.jpg',
  },
  {
    name: 'Moi Moi & Chicken',
    desc: 'Steamed bean pudding served with seasoned chicken.',
    price: '₦1,500',
    image: '/images/menu-moi-moi.jpg',
  },
  {
    name: 'Catering Tray',
    desc: 'Large tray of rice, chicken, and sides. Perfect for events.',
    price: '₦15,000',
    image: '/images/menu-catering.jpg',
  },
]

export default function Menu() {
  const sectionRef = useRef<HTMLElement>(null)
  const subtextRef = useRef<HTMLParagraphElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      // SUBTEXT
      if (subtextRef.current) {
        gsap.fromTo(
          subtextRef.current,
          { opacity: 0, y: 15 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: subtextRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        )
      }

      // CARDS
      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current.children,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 85%',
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
      id="menu"
      ref={sectionRef}
      className="bg-[#F7F3EE] py-20 md:py-[120px]"
    >
      <div className="container-main">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="label-style">OUR MENU</p>

          <h2 className="font-serif text-3xl md:text-[40px] leading-[1.1] text-charcoal mt-4 tracking-tight">
            Signature Dishes, Cooked Fresh
          </h2>

          <p
            ref={subtextRef}
            className="font-sans text-base text-charcoal/65 mt-4 opacity-0"
          >
            All meals are prepared fresh daily with local ingredients. Prices in Nigerian Naira.
          </p>
        </div>

        {/* Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14"
        >
          {menuItems.map((item) => (
            <div
              key={item.name}
              className="bg-white rounded overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6">
                <h3 className="font-serif text-[20px] text-charcoal">
                  {item.name}
                </h3>

                <p className="font-sans text-sm text-charcoal/65 mt-1 line-clamp-2">
                  {item.desc}
                </p>

                <div className="flex items-center justify-between mt-4">
                  <span className="font-serif text-base text-charcoal">
                    {item.price}
                  </span>

                  <a
                    href="https://wa.me/2348035245129"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-xs uppercase tracking-[1px] text-gold hover:opacity-80"
                  >
                    Order
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}