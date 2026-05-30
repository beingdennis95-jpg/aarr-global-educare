import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Subjects', href: '#subjects' },
  { label: 'Our Tutors', href: '#tutors' },
  { label: 'Success Stories', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 nav-blur ${
        scrolled
          ? 'bg-white/95 shadow-lg border-b border-blue-100'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <img
              src="/logo.svg"
              alt="AaRr Global Educare"
              className={`h-18 w-auto object-contain transition-all duration-300 group-hover:scale-105 ${
                scrolled ? '' : 'drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]'
              }`}
            />
            <div className="leading-none hidden sm:block">
              <div
                className={`font-playfair font-bold text-base transition-colors duration-300 ${
                  scrolled ? 'text-[#0F2D5C]' : 'text-white'
                }`}
              >
                AaRr Global
              </div>
              <div className="font-poppins text-[11px] font-semibold text-[#7BC242]">
                Educare
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`px-4 py-2 rounded-lg font-poppins text-sm font-medium transition-all duration-300 hover:bg-[#7BC242]/10 hover:text-[#7BC242] ${
                  scrolled ? 'text-[#102A43]' : 'text-white/90'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#7BC242] text-white font-poppins font-semibold text-sm hover:bg-[#6aad35] transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              Book a Demo
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors duration-300 ${
                scrolled ? 'text-[#0F2D5C]' : 'text-white'
              }`}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-t border-blue-50 shadow-xl overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 rounded-xl text-[#102A43] font-poppins font-medium text-sm hover:bg-[#E6F4FA] hover:text-[#2B66B1] transition-all duration-200"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-2 px-5 py-3 rounded-full bg-[#7BC242] text-white font-poppins font-semibold text-sm text-center hover:bg-[#6aad35] transition-colors duration-300"
              >
                Book a Free Demo Class
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
