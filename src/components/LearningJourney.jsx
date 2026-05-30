import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { MessageSquare, ClipboardList, Map, Video, TrendingUp, Trophy } from 'lucide-react'

const steps = [
  {
    num: '01',
    icon: MessageSquare,
    title: 'Academic Consultation',
    desc: 'We begin with a detailed conversation to understand your child\'s curriculum, goals, current challenges, and learning preferences.',
    color: '#2B66B1',
  },
  {
    num: '02',
    icon: ClipboardList,
    title: 'Student Assessment',
    desc: 'A structured diagnostic session identifies strengths, knowledge gaps, and the right starting point for personalized instruction.',
    color: '#7BC242',
  },
  {
    num: '03',
    icon: Map,
    title: 'Personalized Learning Plan',
    desc: 'Your child\'s tutor designs a custom roadmap aligned to their board, syllabus, exam timeline, and specific academic targets.',
    color: '#32C6C6',
  },
  {
    num: '04',
    icon: Video,
    title: 'One-on-One Live Sessions',
    desc: 'Engaging live classes via a premium virtual classroom — interactive, focused, and tailored exclusively to your child.',
    color: '#0F2D5C',
  },
  {
    num: '05',
    icon: TrendingUp,
    title: 'Progress Updates',
    desc: 'Parents receive regular detailed reports on session outcomes, academic milestones, improvements, and upcoming focus areas.',
    color: '#D8B04C',
  },
  {
    num: '06',
    icon: Trophy,
    title: 'Exam Readiness & Confidence',
    desc: 'Intensive revision, mock exams, and exam-technique coaching to ensure your child walks into every exam fully prepared and confident.',
    color: '#7BC242',
  },
]

export default function LearningJourney() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section className="section-py bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block font-poppins text-xs font-bold tracking-[0.2em] uppercase text-[#7BC242] mb-3">
            Your Child's Journey
          </span>
          <span className="gold-line" />
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-[#0F2D5C] mt-4 mb-4">
            From Consultation to Excellence
          </h2>
          <p className="font-poppins text-[#102A43]/60 text-base lg:text-lg max-w-2xl mx-auto">
            A structured, strategic approach that takes your child from where they are to where they
            deserve to be.
          </p>
        </motion.div>

        {/* Steps — alternating layout on desktop */}
        <div className="relative">
          {/* Vertical line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#2B66B1]/20 to-transparent -translate-x-1/2" />

          <div className="flex flex-col gap-10">
            {steps.map(({ num, icon: Icon, title, desc, color }, i) => {
              const isEven = i % 2 === 0
              return (
                <motion.div
                  key={num}
                  initial={{ opacity: 0, x: isEven ? -36 : 36 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className={`flex items-center gap-6 lg:gap-12 ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
                >
                  {/* Card */}
                  <div className="flex-1 bg-[#F8FAFC] rounded-3xl p-7 card-shadow hover:card-shadow-hover transition-all duration-400 hover:-translate-y-1 group border border-white">
                    <div className="flex items-start gap-4">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                        style={{ backgroundColor: `${color}15` }}
                      >
                        <Icon size={22} style={{ color }} />
                      </div>
                      <div>
                        <span
                          className="font-poppins text-xs font-bold tracking-widest mb-1 block"
                          style={{ color }}
                        >
                          STEP {num}
                        </span>
                        <h3 className="font-playfair text-xl font-bold text-[#0F2D5C] mb-2">
                          {title}
                        </h3>
                        <p className="font-poppins text-sm text-[#102A43]/60 leading-relaxed">
                          {desc}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Center node */}
                  <div className="hidden lg:flex w-14 h-14 rounded-full shrink-0 items-center justify-center font-playfair font-bold text-white text-sm shadow-lg z-10"
                    style={{ background: `linear-gradient(135deg, ${color}, ${color}aa)` }}
                  >
                    {num}
                  </div>

                  {/* Empty spacer */}
                  <div className="hidden lg:block flex-1" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
