import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { MapPin, Globe, Wifi } from 'lucide-react'

const regions = [
  { name: 'India', flag: '🇮🇳', students: '5,000+' },
  { name: 'UAE', flag: '🇦🇪', students: '3,200+' },
  { name: 'UK', flag: '🇬🇧', students: '1,800+' },
  { name: 'USA', flag: '🇺🇸', students: '1,400+' },
  { name: 'Canada', flag: '🇨🇦', students: '900+' },
  { name: 'Singapore', flag: '🇸🇬', students: '1,100+' },
  { name: 'Australia', flag: '🇦🇺', students: '700+' },
]

export default function GlobalReach() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section className="section-py relative overflow-hidden bg-[#0F2D5C]" ref={ref}>
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-15" />
        <div className="absolute -top-32 right-0 w-[500px] h-[500px] rounded-full bg-[#32C6C6]/10 blur-[100px]" />
        <div className="absolute -bottom-24 left-0 w-[400px] h-[400px] rounded-full bg-[#7BC242]/08 blur-[90px]" />
        {/* World map outline */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.05]"
          viewBox="0 0 1440 600"
          preserveAspectRatio="xMidYMid slice"
        >
          <ellipse cx="200" cy="180" rx="140" ry="90" fill="none" stroke="#ffffff" strokeWidth="1.5" />
          <ellipse cx="650" cy="160" rx="230" ry="130" fill="none" stroke="#ffffff" strokeWidth="1.5" />
          <ellipse cx="1100" cy="200" rx="160" ry="95" fill="none" stroke="#ffffff" strokeWidth="1.5" />
          <ellipse cx="420" cy="340" rx="75" ry="48" fill="none" stroke="#ffffff" strokeWidth="1.5" />
          <ellipse cx="800" cy="360" rx="65" ry="40" fill="none" stroke="#ffffff" strokeWidth="1.5" />
          <ellipse cx="1250" cy="380" rx="80" ry="50" fill="none" stroke="#ffffff" strokeWidth="1.5" />
          <line x1="200" y1="180" x2="650" y2="160" stroke="#32C6C6" strokeWidth="0.8" strokeDasharray="5 7" opacity="0.4" />
          <line x1="650" y1="160" x2="1100" y2="200" stroke="#32C6C6" strokeWidth="0.8" strokeDasharray="5 7" opacity="0.4" />
          <line x1="420" y1="340" x2="800" y2="360" stroke="#7BC242" strokeWidth="0.8" strokeDasharray="5 7" opacity="0.4" />
          <line x1="200" y1="180" x2="420" y2="340" stroke="#D8B04C" strokeWidth="0.8" strokeDasharray="5 7" opacity="0.3" />
          <circle cx="200" cy="180" r="5" fill="#7BC242" opacity="0.8" />
          <circle cx="650" cy="160" r="5" fill="#D8B04C" opacity="0.8" />
          <circle cx="1100" cy="200" r="5" fill="#32C6C6" opacity="0.8" />
          <circle cx="420" cy="340" r="4" fill="#7BC242" opacity="0.7" />
          <circle cx="800" cy="360" r="4" fill="#32C6C6" opacity="0.7" />
          <circle cx="1250" cy="380" r="4" fill="#D8B04C" opacity="0.7" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-block font-poppins text-xs font-bold tracking-[0.2em] uppercase text-[#7BC242] mb-3">
              Global Presence
            </span>
            <span className="gold-line-left" />
            <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-white mt-4 mb-6 leading-tight">
              Academic Support<br />
              <span className="text-gradient">Without Borders</span>
            </h2>
            <p className="font-poppins text-base text-white/70 leading-relaxed mb-8 max-w-lg">
              Wherever your family is based, AaRr Global Educare connects your child with experienced
              international curriculum tutors through flexible, live online sessions — delivering
              premium education directly to your home.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              {[
                { icon: Globe, text: '20+ Countries Served' },
                { icon: Wifi, text: '100% Live Online' },
                { icon: MapPin, text: 'Any Time Zone' },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2.5 px-4 py-2.5 rounded-full glass border border-white/20"
                >
                  <Icon size={14} className="text-[#32C6C6]" />
                  <span className="font-poppins text-white/80 text-xs font-medium">{text}</span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#7BC242] text-white font-poppins font-semibold text-sm hover:bg-[#6aad35] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Book a Free Demo Class
            </a>
          </motion.div>

          {/* Right: region cards */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-2 gap-4"
          >
            {regions.map(({ name, flag, students }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.07 }}
                className={`glass rounded-2xl p-4 border border-white/15 hover:bg-white/12 transition-all duration-300 hover:-translate-y-0.5 ${i === 6 ? 'col-span-2' : ''}`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{flag}</span>
                  <div>
                    <p className="font-poppins text-white font-semibold text-sm">{name}</p>
                    <p className="font-poppins text-white/50 text-xs">{students} students</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
