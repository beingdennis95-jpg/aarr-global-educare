import { Mail, Phone, MessageCircle } from 'lucide-react'

const navGroups = [
  {
    heading: 'Navigation',
    links: [
      { label: 'Home', href: '#home' },
      { label: 'About Us', href: '#about' },
      { label: 'Programs', href: '#programs' },
      { label: 'Subjects', href: '#subjects' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Our Tutors', href: '#tutors' },
      { label: 'Success Stories', href: '#testimonials' },
      { label: 'Contact', href: '#contact' },
      { label: 'Book a Demo', href: '#contact' },
    ],
  },
  {
    heading: 'Programs',
    links: [
      { label: 'IGCSE / Cambridge', href: '#programs' },
      { label: 'IB / Baccalaureate', href: '#programs' },
      { label: 'A Levels', href: '#programs' },
      { label: 'O Levels', href: '#programs' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-[#0a1e3d] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid lg:grid-cols-5 gap-10 mb-14">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <img
                src="/logo.svg"
                alt="AaRr Global Educare"
                className="h-24 w-auto object-contain"
              />
              <div className="leading-none">
                <div className="font-playfair font-bold text-lg text-white">AaRr Global</div>
                <div className="font-poppins text-xs font-semibold text-[#7BC242]">Educare</div>
              </div>
            </div>

            <p className="font-poppins text-sm text-white/55 leading-relaxed mb-6 max-w-xs">
              Academic Brilliance. Tailored for Your Child. Anywhere. Anytime.
            </p>

            {/* Contact */}
            <div className="flex flex-col gap-3 mb-6">
              <a
                href="tel:+919830419916"
                className="flex items-center gap-3 group"
              >
                <div className="w-8 h-8 rounded-lg bg-white/08 flex items-center justify-center group-hover:bg-[#7BC242]/20 transition-colors duration-300">
                  <Phone size={13} className="text-[#32C6C6] group-hover:text-[#7BC242] transition-colors duration-300" />
                </div>
                <span className="font-poppins text-sm text-white/60 group-hover:text-white transition-colors duration-300">
                  +91 9830419916
                </span>
              </a>
              <a
                href="mailto:educare.aarrglobal@gmail.com"
                className="flex items-center gap-3 group"
              >
                <div className="w-8 h-8 rounded-lg bg-white/08 flex items-center justify-center group-hover:bg-[#7BC242]/20 transition-colors duration-300">
                  <Mail size={13} className="text-[#32C6C6] group-hover:text-[#7BC242] transition-colors duration-300" />
                </div>
                <span className="font-poppins text-sm text-white/60 group-hover:text-white transition-colors duration-300">
                  educare.aarrglobal@gmail.com
                </span>
              </a>
              <a
                href="https://wa.me/919830419916"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
              >
                <div className="w-8 h-8 rounded-lg bg-white/08 flex items-center justify-center group-hover:bg-[#25D366]/20 transition-colors duration-300">
                  <MessageCircle size={13} className="text-[#25D366]" />
                </div>
                <span className="font-poppins text-sm text-white/60 group-hover:text-white transition-colors duration-300">
                  WhatsApp Us
                </span>
              </a>
            </div>
          </div>

          {/* Link groups */}
          {navGroups.map(({ heading, links }) => (
            <div key={heading}>
              <h4 className="font-poppins text-xs font-bold tracking-[0.15em] uppercase text-[#32C6C6] mb-5">
                {heading}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="font-poppins text-sm text-white/50 hover:text-white transition-colors duration-300"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-poppins text-xs text-white/30 text-center sm:text-left">
            © {new Date().getFullYear()} AaRr Global Educare. All rights reserved.
          </p>
          <p className="font-poppins text-xs text-white/25 text-center">
            AaRr Global Solutions — Wheel of Relationships
          </p>
          <div className="flex gap-4">
            {['Privacy Policy', 'Terms of Service'].map((t) => (
              <a key={t} href="#" className="font-poppins text-xs text-white/30 hover:text-white/60 transition-colors duration-300">
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
