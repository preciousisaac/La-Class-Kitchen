import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Catering', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault()
    setMobileOpen(false)

    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      {/* MAIN NAVBAR */}
      <nav
        className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'bg-[rgba(255,252,245,0.96)] backdrop-blur-md border-b border-charcoal/10 shadow-[0_4px_20px_rgba(0,0,0,0.04)]'
            : 'bg-transparent'
        }`}
      >
        <div className="container-main h-[68px] md:h-[76px] flex items-center justify-between">
          {/* Brand */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="font-serif text-[1.05rem] md:text-[1.18rem] tracking-[0.2px] text-charcoal whitespace-nowrap"
          >
            La-Class Kitchen
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 lg:gap-10">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="group relative font-sans text-[13px] uppercase tracking-[1.4px] text-charcoal/80 hover:text-charcoal transition-colors duration-300"
              >
                {link.label}
                <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-charcoal transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <a
              href="https://wa.me/2348030000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-charcoal text-cream border rounded-sm border-charcoal px-5 py-3 font-sans text-[12px] uppercase tracking-[1.2px] transition-all duration-300 hover:bg-[rgba(255,252,245,0.96)] hover:border-black hover:text-charcoal"
            >
              Order on WhatsApp
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            className="md:hidden inline-flex h-10 w-10 items-center justify-center text-charcoal"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div
        className={`fixed inset-0 z-[999] md:hidden transition-all duration-300 ${
          mobileOpen
            ? 'opacity-100 visible'
            : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-[rgba(17,17,17,0.18)] backdrop-blur-[2px]" />

        {/* Panel */}
        <div className="absolute left-0 right-0 top-[68px] bottom-0 bg-[#fbf8f1]">
          <div className="container-main h-full flex flex-col pt-10 pb-10">
            {/* Mobile Links */}
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="group inline-block font-serif text-[1.55rem] leading-none text-charcoal"
                >
                  <span className="relative inline-block pb-1">
                    {link.label}
                    <span className="absolute left-0 bottom-0 h-[1px] w-0 bg-charcoal transition-all duration-300 group-hover:w-full"></span>
                  </span>
                </a>
              ))}
            </div>

            {/* Bottom CTA */}
            <div className="mt-auto pt-10 border-t border-charcoal/10">
              <a
                href="https://wa.me/2348030000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center bg-charcoal text-cream border border-charcoal px-5 py-3 font-sans text-[12px] uppercase tracking-[1.2px] transition-all duration-300 hover:bg-white hover:border-charcoal hover:text-charcoal"
              >
                Order on WhatsApp
              </a>

              <p className="font-sans d text-sm text-charcoal/60 mt-4 leading-relaxed max-w-[280px]">
                Fresh Nigerian meals, family packs, and small event catering in Lagos.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}