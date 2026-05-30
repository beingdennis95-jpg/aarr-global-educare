import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Star, BookOpen, Award } from 'lucide-react'

const tutors = [
  {
    initials: 'SM',
    name: 'Sarah M.',
    subject: 'IB Mathematics Specialist',
    board: 'IB DP & MYP',
    years: '10+',
    rating: 4.9,
    reviews: 142,
    bio: 'Formerly at an IB World School, Sarah specializes in Mathematics AA & AI, helping students achieve 6s and 7s consistently.',
    color: '#2B66B1',
    bg: '#E6F4FA',
  },
  {
    initials: 'JR',
    name: 'James R.',
    subject: 'IGCSE Physics Teacher',
    board: 'Cambridge IGCSE',
    years: '8+',
    rating: 4.9,
    reviews: 98,
    bio: 'A Cambridge-trained educator with a passion for making physics intuitive, James has helped hundreds of students secure A*–B grades.',
    color: '#7BC242',
    bg: '#f0fae6',
  },
  {
    initials: 'PS',
    name: 'Priya S.',
    subject: 'English Literature & TOK Mentor',
    board: 'IB DP & A Levels',
    years: '12+',
    rating: 4.8,
    reviews: 176,
    bio: 'An acclaimed literature teacher, Priya helps students craft compelling essays, navigate TOK, and find their authentic academic voice.',
    color: '#32C6C6',
    bg: '#e4fafa',
  },
  {
    initials: 'AK',
    name: 'Arjun K.',
    subject: 'A Level Chemistry & Biology',
    board: 'Cambridge A Levels',
    years: '9+',
    rating: 4.9,
    reviews: 113,
    bio: 'With deep subject mastery and exam insight, Arjun transforms complex sciences into logical, achievable pathways for his students.',
    color: '#D8B04C',
    bg: '#fdf5e4',
  },
  {
    initials: 'MN',
    name: 'Meera N.',
    subject: 'O Level Mathematics Expert',
    board: 'O Levels & IGCSE',
    years: '7+',
    rating: 4.8,
    reviews: 87,
    bio: 'Meera\'s structured, patient approach has helped over 300 students overcome math anxiety and achieve confident, consistent results.',
    color: '#0F2D5C',
    bg: '#e8eef6',
  },
  {
    initials: 'LT',
    name: 'Liam T.',
    subject: 'IB Economics & Business',
    board: 'IB DP',
    years: '11+',
    rating: 4.9,
    reviews: 124,
    bio: 'A former IB examiner, Liam delivers exceptional insight into mark schemes and assessment criteria that students and parents love.',
    color: '#2B66B1',
    bg: '#E6F4FA',
  },
]

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg
          key={s}
          className={`w-3.5 h-3.5 fill-current ${s <= Math.round(rating) ? 'text-[#D8B04C]' : 'text-gray-200'}`}
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="font-poppins text-xs text-[#102A43]/50 ml-1">{rating}</span>
    </div>
  )
}

export default function Educators() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="tutors" className="section-py bg-[#E6F4FA]/40" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block font-poppins text-xs font-bold tracking-[0.2em] uppercase text-[#7BC242] mb-3">
            Meet Our Expert Educators
          </span>
          <span className="gold-line" />
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-[#0F2D5C] mt-4 mb-4">
            Learn From Educators Who Understand<br className="hidden lg:block" />
            International Curriculum Excellence
          </h2>
          <p className="font-poppins text-[#102A43]/60 text-base lg:text-lg max-w-2xl mx-auto">
            Our tutors are certified, experienced, and selected for their ability to make complex
            subjects clear, engaging, and results-focused.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tutors.map(({ initials, name, subject, board, years, rating, reviews, bio, color, bg }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group bg-white rounded-3xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-400 hover:-translate-y-1.5"
            >
              {/* Top banner */}
              <div
                className="h-24 relative overflow-hidden flex items-end px-6 pb-0"
                style={{ background: `linear-gradient(135deg, ${color}, ${color}99)` }}
              >
                <div className="absolute inset-0 dot-pattern opacity-20" />
                <div
                  className="relative w-16 h-16 rounded-2xl border-4 border-white flex items-center justify-center font-playfair font-bold text-xl shadow-lg translate-y-8"
                  style={{ backgroundColor: bg, color }}
                >
                  {initials}
                </div>
              </div>

              <div className="px-6 pt-10 pb-6">
                <div className="flex items-start justify-between mb-1">
                  <h3 className="font-playfair text-lg font-bold text-[#0F2D5C]">{name}</h3>
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0F2D5C]/5">
                    <Award size={11} style={{ color }} />
                    <span className="font-poppins text-xs font-semibold text-[#0F2D5C]">{years} Yrs</span>
                  </div>
                </div>
                <p className="font-poppins text-sm font-semibold mb-0.5" style={{ color }}>
                  {subject}
                </p>
                <p className="font-poppins text-xs text-[#102A43]/50 mb-3">{board}</p>
                <StarRating rating={rating} />
                <p className="font-poppins text-xs text-[#102A43]/40 mt-0.5">{reviews} parent reviews</p>
                <p className="font-poppins text-xs text-[#102A43]/60 leading-relaxed mt-4 border-t border-[#E6F4FA] pt-4">
                  {bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#0F2D5C] text-white font-poppins font-semibold text-sm hover:bg-[#2B66B1] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            <BookOpen size={16} />
            Book a Free Demo with a Tutor
          </a>
        </motion.div>
      </div>
    </section>
  )
}
