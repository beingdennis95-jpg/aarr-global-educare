import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { BookOpen, MessageCircle, Sparkles } from 'lucide-react'

export default function FinalCTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="contact" className="relative section-py overflow-hidden bg-[#0F2D5C]" ref={ref}>
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 dot-pattern opacity-10" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[#32C6C6]/10 blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-[#7BC242]/08 blur-[100px]" />
        {/* Gold accent line */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-[#D8B04C]/40" />
      </div>

      {/* Curved top */}
      <div className="absolute top-0 left-0 right-0 overflow-hidden h-16">
        <svg viewBox="0 0 1440 64" fill="none" className="absolute bottom-0 w-full" preserveAspectRatio="none">
          <path d="M0,0 C360,64 1080,0 1440,0 L1440,64 L0,64 Z" fill="#F8FAFC" />
        </svg>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Icon */}
          <div className="w-16 h-16 rounded-2xl bg-[#D8B04C]/15 border border-[#D8B04C]/25 flex items-center justify-center mx-auto mb-6">
            <Sparkles size={28} className="text-[#D8B04C]" />
          </div>

          <span className="inline-block font-poppins text-xs font-bold tracking-[0.2em] uppercase text-[#7BC242] mb-3">
            Start Your Child's Journey Today
          </span>
          <span className="gold-line" />

          <h2 className="font-playfair text-4xl lg:text-5xl xl:text-6xl font-bold text-white mt-4 mb-6 leading-tight">
            Unlock Your Child's Full<br />
            <span className="text-gradient">Academic Potential</span>
          </h2>

          <p className="font-poppins text-base lg:text-lg text-white/65 leading-relaxed mb-10 max-w-2xl mx-auto">
            Book a free demo class and discover how personalized international tutoring can help
            your child gain clarity, confidence, and better academic outcomes — wherever they are in
            the world.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <motion.a
              href="mailto:educare.aarrglobal@gmail.com"
              whileHover={{ scale: 1.03, y: -2 }}
              transition={{ duration: 0.2 }}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#7BC242] text-white font-poppins font-bold text-sm shadow-lg hover:bg-[#6aad35] transition-colors duration-300"
            >
              <BookOpen size={17} />
              Book a Free Demo Class
            </motion.a>

            <motion.a
              href="https://wa.me/919830419916"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03, y: -2 }}
              transition={{ duration: 0.2 }}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full glass border border-white/25 text-white font-poppins font-semibold text-sm hover:bg-white/12 transition-colors duration-300"
            >
              <MessageCircle size={17} className="text-[#25D366]" />
              Contact Us on WhatsApp
            </motion.a>
          </div>

          {/* Trust line */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {['No commitment required', 'Free first session', '20+ Countries served'].map((t) => (
              <div key={t} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#7BC242]" />
                <span className="font-poppins text-xs text-white/50">{t}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
