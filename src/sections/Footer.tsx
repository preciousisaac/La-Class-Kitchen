import type { MouseEvent } from 'react'

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Catering', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const handleNavClick = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault()

    const target = document.querySelector(href)

    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
      })
    }
  }

  return (
    <footer className="bg-[#141414] pt-16 md:pt-20 pb-8">
      <div className="container-main">

        {/* Top */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10 pb-14">

          {/* Brand */}
          <div className="max-w-sm">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="inline-block font-serif text-[1.05rem] md:text-[1.18rem] tracking-[0.2px] text-cream whitespace-nowrap transition-opacity duration-300 hover:opacity-80"
            >
              La-Class Kitchen
            </a>

            <p className="mt-5 font-sans text-sm md:text-[15px] leading-7 text-cream/80">
              Homestyle Nigerian meals prepared with care for everyday orders,
              family portions, and small catering occasions.
            </p>

            <p className="mt-5 font-sans text-[15px] text-cream/65">
              Lagos, Nigeria
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-[13px] uppercase tracking-[1.4px] text-cream/65 mb-6">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="w-fit font-sans text-[15px] text-cream/85 transition-all duration-300 hover:text-gold hover:translate-x-1"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="font-serif text-[13px] uppercase tracking-[1.4px] text-cream/65 mb-6">
              Opening Hours
            </h3>

            <div className="space-y-3">
              <p className="font-sans text-[15px] leading-6 text-cream/85">
                Monday – Saturday
                <br />
                <span className="text-cream/65">
                  8:00 AM – 8:00 PM
                </span>
              </p>

              <p className="font-sans text-[15px] leading-6 text-cream/85">
                Sunday
                <br />
                <span className="text-cream/65">
                  10:00 AM – 6:00 PM
                </span>
              </p>
            </div>

            <a
              href="https://wa.me/2348035245129"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center mt-6 font-sans text-[15px] text-gold transition-all duration-300 hover:translate-x-1 hover:opacity-80"
            >
              Order via WhatsApp →
            </a>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-cream/10 pt-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">

          <p className="font-sans text-[13px] text-cream/60">
            © 2025 La-Class Kitchen. All rights reserved.
          </p>

          <p className="font-sans text-[13px] text-cream/45">
            Fresh Nigerian meals, thoughtfully prepared.
          </p>

        </div>

      </div>
    </footer>
  )
}