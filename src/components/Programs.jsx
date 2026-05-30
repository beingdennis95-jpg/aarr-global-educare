import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { BookOpen, Globe, FlaskConical, GraduationCap, User, ArrowRight } from 'lucide-react'

const programs = [
  {
    icon: GraduationCap,
    color: '#2B66B1',
    bg: '#E6F4FA',
    name: 'IGCSE / Cambridge',
    tag: 'Grades 9 & 10',
    description:
      'Board-specific support for Cambridge learners, with concept clarity, past-paper practice, and exam-focused preparation.',
  },
  {
    icon: Globe,
    color: '#7BC242',
    bg: '#f0fae6',
    name: 'IB / International Baccalaureate',
    tag: 'DP & MYP',
    description:
      'Personalized support for IB learners, including subject mastery, Internal Assessments, Extended Essays, TOK, and exam strategy.',
  },
  {
    icon: BookOpen,
    color: '#32C6C6',
    bg: '#e4fafa',
    name: 'A Levels',
    tag: 'Grades 11 & 12',
    description:
      'Advanced subject tutoring designed to help students strengthen concepts, prepare for assessments, and achieve competitive results.',
  },
  {
    icon: FlaskConical,
    color: '#D8B04C',
    bg: '#fdf5e4',
    name: 'O Levels',
    tag: 'Grade 10',
    description:
      'Strong academic foundations for Grade 10 learners with targeted support, regular practice, and confidence-building instruction.',
  },
  {
    icon: User,
    color: '#0F2D5C',
    bg: '#e8eef6',
    name: 'Subject Tutoring',
    tag: 'All Boards',
    description:
      'Focused one-on-one tutoring across mathematics, sciences, English, humanities, and other international curriculum subjects.',
  },
]

export default function Programs() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="programs" className="section-py bg-[#F8FAFC]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block font-poppins text-xs font-bold tracking-[0.2em] uppercase text-[#7BC242] mb-3">
            Programs We Offer
          </span>
          <span className="gold-line" />
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-[#0F2D5C] mt-4 mb-4">
            World-Class Curriculum Support
          </h2>
          <p className="font-poppins text-[#102A43]/60 text-base lg:text-lg max-w-2xl mx-auto">
            Expertly delivered programs across all major international curricula, tailored for every
            student's unique learning journey.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map(({ icon: Icon, color, bg, name, tag, description }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative bg-white rounded-3xl p-7 card-shadow hover:card-shadow-hover transition-all duration-400 hover:-translate-y-1.5 border border-transparent hover:border-[${color}]/15 cursor-pointer ${i === 4 ? 'md:col-span-2 lg:col-span-1' : ''}`}
            >
              {/* Top color accent */}
              <div
                className="absolute top-0 left-8 right-8 h-0.5 rounded-b-full transition-all duration-300 group-hover:left-4 group-hover:right-4"
                style={{ background: `linear-gradient(90deg, ${color}, ${color}88)` }}
              />

              <div className="flex items-start justify-between mb-5">
                <div
                  className="w-13 h-13 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: bg }}
                >
                  <Icon size={24} style={{ color }} />
                </div>
                <span
                  className="font-poppins text-xs font-semibold px-3 py-1.5 rounded-full"
                  style={{ backgroundColor: bg, color }}
                >
                  {tag}
                </span>
              </div>

              <h3 className="font-playfair text-xl font-bold text-[#0F2D5C] mb-3 leading-tight">
                {name}
              </h3>
              <p className="font-poppins text-sm text-[#102A43]/60 leading-relaxed mb-6">
                {description}
              </p>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 font-poppins text-sm font-semibold transition-colors duration-300"
                style={{ color }}
              >
                Learn More
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
