import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  BadgeCheck,
  Users,
  LayoutDashboard,
  Globe,
  CalendarCheck,
  FileText,
  BarChart2,
  Sparkles,
} from 'lucide-react'

const benefits = [
  {
    icon: BadgeCheck,
    title: 'Certified & Experienced Educators',
    desc: 'Every tutor is handpicked from leading international schools and rigorously vetted for expertise.',
    color: '#2B66B1',
    bg: '#E6F4FA',
  },
  {
    icon: Users,
    title: 'True One-on-One Attention',
    desc: 'Every session is exclusively dedicated to your child — no group distractions, just focused learning.',
    color: '#7BC242',
    bg: '#f0fae6',
  },
  {
    icon: LayoutDashboard,
    title: 'Personalized Learning Paths',
    desc: 'Custom study plans built around your child\'s strengths, gaps, exam timeline, and learning style.',
    color: '#32C6C6',
    bg: '#e4fafa',
  },
  {
    icon: Globe,
    title: 'International Curriculum Expertise',
    desc: 'Deep mastery of IB, IGCSE, A Levels, O Levels, and all major international board requirements.',
    color: '#0F2D5C',
    bg: '#e8eef6',
  },
  {
    icon: CalendarCheck,
    title: 'Flexible Scheduling Across Timezones',
    desc: 'Morning or evening, weekday or weekend — sessions that fit your family\'s schedule, wherever you are.',
    color: '#D8B04C',
    bg: '#fdf5e4',
  },
  {
    icon: FileText,
    title: 'Exam Strategy & Mock Practice',
    desc: 'Targeted past-paper sessions, mark-scheme walkthroughs, and proven exam techniques.',
    color: '#2B66B1',
    bg: '#E6F4FA',
  },
  {
    icon: BarChart2,
    title: 'Progress Reports for Parents',
    desc: 'Regular updates keep you informed on your child\'s academic journey, milestones, and next steps.',
    color: '#7BC242',
    bg: '#f0fae6',
  },
  {
    icon: Sparkles,
    title: 'Confidence-Building Mentorship',
    desc: 'Beyond academics — our tutors nurture mindset, discipline, and the belief that every student can excel.',
    color: '#32C6C6',
    bg: '#e4fafa',
  },
]

export default function WhyAaRr() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="about" className="section-py bg-[#E6F4FA]/40" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block font-poppins text-xs font-bold tracking-[0.2em] uppercase text-[#7BC242] mb-3">
            Why Families Choose AaRr
          </span>
          <span className="gold-line" />
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-[#0F2D5C] mt-4 mb-4">
            The AaRr Difference
          </h2>
          <p className="font-poppins text-[#102A43]/60 text-base lg:text-lg max-w-2xl mx-auto">
            Thousands of families across 20+ countries trust AaRr Global Educare because we deliver
            results that matter.
          </p>
        </motion.div>

        {/* Benefits grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {benefits.map(({ icon: Icon, title, desc, color, bg }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group bg-white rounded-3xl p-6 card-shadow hover:card-shadow-hover transition-all duration-400 hover:-translate-y-1.5 border border-white"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: bg }}
              >
                <Icon size={20} style={{ color }} />
              </div>
              <h3 className="font-playfair text-base font-bold text-[#0F2D5C] mb-2 leading-snug">
                {title}
              </h3>
              <p className="font-poppins text-xs text-[#102A43]/55 leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
