import { motion } from 'framer-motion'
import { Globe, Clock, Users, Star } from 'lucide-react'
import { useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

const stats = [
  { icon: Globe, value: '20+', label: 'Countries Reached' },
  { icon: Clock, value: '2M+', label: 'Learning Hours' },
  { icon: Users, value: '15K+', label: 'Students Supported' },
  { icon: Star, value: '98%', label: 'Parent Satisfaction' },
]

export default function StatsBar() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="relative z-10 -mt-2 bg-[#0F2D5C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map(({ icon: Icon, value, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-3 group-hover:bg-[#7BC242]/20 transition-colors duration-300">
                <Icon size={22} className="text-[#32C6C6] group-hover:text-[#7BC242] transition-colors duration-300" />
              </div>
              <span className="font-playfair text-4xl font-bold text-white mb-1">{value}</span>
              <span className="font-poppins text-sm text-white/60">{label}</span>
            </motion.div>
          ))}
        </div>
        <p className="text-center font-poppins text-xs text-white/30 mt-6">
          Sample metrics — replace with verified numbers
        </p>
      </div>
    </section>
  )
}
