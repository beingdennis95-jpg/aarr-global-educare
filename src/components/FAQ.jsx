import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'Do you offer one-on-one tutoring?',
    a: 'Yes, all our sessions are exclusively one-on-one. Every student receives their tutor\'s full, undivided attention for the entire session — no shared classes, no distractions.',
  },
  {
    q: 'Which boards and curricula do you support?',
    a: 'We support IB (MYP & DP), Cambridge IGCSE, A Levels, O Levels, and general subject tutoring across all major international curricula. Our tutors are specialists in each board\'s specific requirements and assessment styles.',
  },
  {
    q: 'Are your tutors certified and experienced?',
    a: 'Absolutely. Every tutor on our platform holds relevant academic qualifications, is certified in their subject area, and has been selected through a rigorous screening process. Many have previously taught at top international schools.',
  },
  {
    q: 'Can you support students in different time zones?',
    a: 'Yes. We work with families across 20+ countries and schedule sessions to fit your time zone — whether you\'re in the UAE, UK, Singapore, USA, India, Canada, or Australia.',
  },
  {
    q: 'Do you provide exam preparation and past-paper practice?',
    a: 'Yes. Exam preparation is a core part of what we do. This includes structured revision, past-paper practice, mark-scheme analysis, exam-technique coaching, and targeted mock sessions in the weeks leading up to your exams.',
  },
  {
    q: 'Do parents receive progress updates?',
    a: 'Yes. We believe parents should always know how their child is progressing. We provide regular session summaries, milestone reports, and open communication between parents and tutors throughout the learning journey.',
  },
  {
    q: 'Do you offer a free demo class?',
    a: 'Yes! We offer a complimentary demo class so your child can experience a real session with one of our expert tutors before making any commitment. Use the "Book a Free Demo Class" button to get started.',
  },
  {
    q: 'How do we get started?',
    a: 'Getting started is simple: book a free demo class or contact us via WhatsApp or email. We\'ll begin with a brief consultation, conduct a diagnostic assessment if needed, and match your child with the ideal tutor for their board, subject, and goals.',
  },
]

function FAQItem({ q, a, isOpen, onToggle }) {
  return (
    <div className={`rounded-2xl border transition-all duration-300 overflow-hidden ${isOpen ? 'border-[#2B66B1]/30 bg-white card-shadow' : 'border-[#E6F4FA] bg-white hover:border-[#2B66B1]/20'}`}>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-playfair text-base font-semibold text-[#0F2D5C] leading-snug">
          {q}
        </span>
        <ChevronDown
          size={18}
          className={`text-[#2B66B1] shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="px-6 pb-5">
              <div className="h-px bg-[#E6F4FA] mb-4" />
              <p className="font-poppins text-sm text-[#102A43]/65 leading-relaxed">{a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="section-py bg-[#E6F4FA]/30" ref={ref}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block font-poppins text-xs font-bold tracking-[0.2em] uppercase text-[#7BC242] mb-3">
            Common Questions
          </span>
          <span className="gold-line" />
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-[#0F2D5C] mt-4 mb-4">
            Questions Parents Ask
          </h2>
          <p className="font-poppins text-[#102A43]/60 text-base max-w-xl mx-auto">
            Everything you need to know before getting your child started with AaRr Global Educare.
          </p>
        </motion.div>

        {/* FAQ list */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="flex flex-col gap-3"
        >
          {faqs.map((faq, i) => (
            <FAQItem
              key={faq.q}
              q={faq.q}
              a={faq.a}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
