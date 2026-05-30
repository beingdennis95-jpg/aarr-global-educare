import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react'

const testimonials = [
  {
    quote:
      '"The one-on-one sessions made all the difference. My daughter\'s confidence improved, and so did her scores. The tutor was patient, knowledgeable, and genuinely invested in her success."',
    author: 'Parent of an IB Student',
    location: 'Dubai, UAE',
    program: 'IB Programme',
    initials: 'SP',
    color: '#2B66B1',
  },
  {
    quote:
      '"Finding an experienced IGCSE tutor was difficult until we found AaRr. The teaching was structured, clear, and very personal. Our son achieved an A* in Mathematics — we are beyond grateful."',
    author: 'Parent of an IGCSE Student',
    location: 'Singapore',
    program: 'IGCSE Cambridge',
    initials: 'RL',
    color: '#7BC242',
  },
  {
    quote:
      '"The flexible scheduling helped us manage school, activities, and exam preparation without stress. AaRr fit perfectly into our lifestyle and delivered outstanding academic results."',
    author: 'Parent of an A Level Student',
    location: 'London, UK',
    program: 'A Levels',
    initials: 'MH',
    color: '#32C6C6',
  },
  {
    quote:
      '"We were skeptical about online tutoring, but AaRr completely changed our minds. The personalized attention and curriculum expertise are second to none. Highly recommended."',
    author: 'Parent of an O Level Student',
    location: 'Toronto, Canada',
    program: 'O Levels',
    initials: 'KP',
    color: '#D8B04C',
  },
  {
    quote:
      '"My son went from struggling with IB Chemistry to securing a 6. The tutor\'s ability to break down complex concepts and connect them to the exam made all the difference."',
    author: 'Parent of an IB Student',
    location: 'Sydney, Australia',
    program: 'IB Programme',
    initials: 'AS',
    color: '#0F2D5C',
  },
]

function StarRow() {
  return (
    <div className="flex gap-1 mb-4">
      {[1,2,3,4,5].map(s => (
        <svg key={s} className="w-4 h-4 text-[#D8B04C] fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [active, setActive] = useState(0)

  const prev = () => setActive((a) => (a === 0 ? testimonials.length - 1 : a - 1))
  const next = () => setActive((a) => (a === testimonials.length - 1 ? 0 : a + 1))

  return (
    <section id="testimonials" className="section-py bg-[#F8FAFC]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block font-poppins text-xs font-bold tracking-[0.2em] uppercase text-[#7BC242] mb-3">
            Success Stories
          </span>
          <span className="gold-line" />
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-[#0F2D5C] mt-4 mb-4">
            Trusted by Parents. Loved by Students.
          </h2>
          <p className="font-poppins text-[#102A43]/60 text-base lg:text-lg max-w-2xl mx-auto">
            Hear from families around the world who chose AaRr Global Educare and witnessed
            transformational academic growth.
          </p>
        </motion.div>

        {/* Desktop: 3-card grid */}
        <div className="hidden lg:grid grid-cols-3 gap-6 mb-10">
          {testimonials.slice(0, 3).map(({ quote, author, location, program, initials, color }, i) => (
            <motion.div
              key={author}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white rounded-3xl p-7 card-shadow hover:card-shadow-hover transition-all duration-400 hover:-translate-y-1.5 relative overflow-hidden"
            >
              {/* Top color bar */}
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl" style={{ background: `linear-gradient(90deg, ${color}, ${color}66)` }} />

              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundColor: `${color}15` }}
              >
                <Quote size={18} style={{ color }} />
              </div>

              <StarRow />

              <p className="font-poppins text-sm text-[#102A43]/70 leading-relaxed mb-6 italic">
                {quote}
              </p>

              <div className="flex items-center gap-3 pt-5 border-t border-[#E6F4FA]">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-playfair font-bold text-sm"
                  style={{ backgroundColor: `${color}15`, color }}
                >
                  {initials}
                </div>
                <div>
                  <p className="font-poppins text-sm font-semibold text-[#0F2D5C]">{author}</p>
                  <p className="font-poppins text-xs text-[#102A43]/50">{location} · {program}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile: carousel */}
        <div className="lg:hidden">
          <motion.div
            key={active}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-3xl p-7 card-shadow relative overflow-hidden mb-6"
          >
            <div
              className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl"
              style={{ background: `linear-gradient(90deg, ${testimonials[active].color}, ${testimonials[active].color}66)` }}
            />
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
              style={{ backgroundColor: `${testimonials[active].color}15` }}
            >
              <Quote size={18} style={{ color: testimonials[active].color }} />
            </div>
            <StarRow />
            <p className="font-poppins text-sm text-[#102A43]/70 leading-relaxed mb-6 italic">
              {testimonials[active].quote}
            </p>
            <div className="flex items-center gap-3 pt-5 border-t border-[#E6F4FA]">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center font-playfair font-bold text-sm"
                style={{ backgroundColor: `${testimonials[active].color}15`, color: testimonials[active].color }}
              >
                {testimonials[active].initials}
              </div>
              <div>
                <p className="font-poppins text-sm font-semibold text-[#0F2D5C]">{testimonials[active].author}</p>
                <p className="font-poppins text-xs text-[#102A43]/50">{testimonials[active].location} · {testimonials[active].program}</p>
              </div>
            </div>
          </motion.div>

          <div className="flex items-center justify-center gap-4">
            <button onClick={prev} className="w-10 h-10 rounded-full bg-white card-shadow flex items-center justify-center hover:bg-[#0F2D5C] hover:text-white transition-colors duration-300">
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${i === active ? 'bg-[#0F2D5C] w-5' : 'bg-[#0F2D5C]/20'}`}
                />
              ))}
            </div>
            <button onClick={next} className="w-10 h-10 rounded-full bg-white card-shadow flex items-center justify-center hover:bg-[#0F2D5C] hover:text-white transition-colors duration-300">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Bottom 2 cards on desktop */}
        <div className="hidden lg:grid grid-cols-2 gap-6">
          {testimonials.slice(3).map(({ quote, author, location, program, initials, color }, i) => (
            <motion.div
              key={author}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.4 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white rounded-3xl p-7 card-shadow hover:card-shadow-hover transition-all duration-400 hover:-translate-y-1.5 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl" style={{ background: `linear-gradient(90deg, ${color}, ${color}66)` }} />
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: `${color}15` }}>
                <Quote size={18} style={{ color }} />
              </div>
              <StarRow />
              <p className="font-poppins text-sm text-[#102A43]/70 leading-relaxed mb-6 italic">{quote}</p>
              <div className="flex items-center gap-3 pt-5 border-t border-[#E6F4FA]">
                <div className="w-10 h-10 rounded-full flex items-center justify-center font-playfair font-bold text-sm" style={{ backgroundColor: `${color}15`, color }}>
                  {initials}
                </div>
                <div>
                  <p className="font-poppins text-sm font-semibold text-[#0F2D5C]">{author}</p>
                  <p className="font-poppins text-xs text-[#102A43]/50">{location} · {program}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
