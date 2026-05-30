import { motion } from 'framer-motion'
import { BookOpen, Users, Clock, Award, ArrowRight, Play } from 'lucide-react'

const trustPoints = [
  { icon: BookOpen, label: 'Certified Educators', sub: 'from Top Schools' },
  { icon: Users, label: '1-on-1 Personalized', sub: 'Learning' },
  { icon: Clock, label: 'Flexible Across', sub: 'Time Zones' },
  { icon: Award, label: 'Proven Academic', sub: 'Results' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden gradient-hero"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Dot grid */}
        <div className="absolute inset-0 dot-pattern opacity-30" />
        {/* Blurred circles */}
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-[#32C6C6]/15 blur-[100px]" />
        <div className="absolute -bottom-24 -left-24 w-[480px] h-[480px] rounded-full bg-[#7BC242]/12 blur-[90px]" />
        {/* World map SVG lines */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.06]" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice">
          <ellipse cx="250" cy="220" rx="160" ry="100" fill="none" stroke="#ffffff" strokeWidth="1" />
          <ellipse cx="720" cy="200" rx="260" ry="150" fill="none" stroke="#ffffff" strokeWidth="1" />
          <ellipse cx="1200" cy="260" rx="180" ry="110" fill="none" stroke="#ffffff" strokeWidth="1" />
          <ellipse cx="500" cy="420" rx="90" ry="55" fill="none" stroke="#ffffff" strokeWidth="1" />
          <ellipse cx="900" cy="450" rx="75" ry="45" fill="none" stroke="#ffffff" strokeWidth="1" />
          <line x1="250" y1="220" x2="720" y2="200" stroke="#ffffff" strokeWidth="0.5" strokeDasharray="4 6" />
          <line x1="720" y1="200" x2="1200" y2="260" stroke="#ffffff" strokeWidth="0.5" strokeDasharray="4 6" />
          <line x1="500" y1="420" x2="900" y2="450" stroke="#ffffff" strokeWidth="0.5" strokeDasharray="4 6" />
          <circle cx="250" cy="220" r="4" fill="#7BC242" opacity="0.7" />
          <circle cx="720" cy="200" r="4" fill="#D8B04C" opacity="0.7" />
          <circle cx="1200" cy="260" r="4" fill="#32C6C6" opacity="0.7" />
          <circle cx="500" cy="420" r="4" fill="#7BC242" opacity="0.7" />
          <circle cx="900" cy="450" r="4" fill="#32C6C6" opacity="0.7" />
        </svg>
        {/* Gold accent curve */}
        <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path d="M0,80 C360,120 1080,40 1440,80 L1440,120 L0,120 Z" fill="#F8FAFC" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Copy */}
          <div>
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#7BC242] animate-pulse" />
              <span className="font-poppins text-xs font-semibold tracking-widest text-white/90 uppercase">
                Expert Tutors · Personal Attention · Global Impact
              </span>
            </motion.div>

            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="font-playfair text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.08] mb-6"
            >
              Expert IB &amp; IGCSE<br />
              Tutors for Students{' '}
              <span className="text-gradient">Worldwide</span>
            </motion.h1>

            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="font-poppins text-base lg:text-lg text-white/75 leading-relaxed mb-10 max-w-xl"
            >
              Personalized one-on-one online learning delivered by certified educators from leading
              international schools, helping students build confidence, master complex subjects, and
              achieve exceptional academic results.
            </motion.p>

            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap gap-4 mb-14"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#7BC242] text-white font-poppins font-semibold text-sm hover:bg-[#6aad35] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                <BookOpen size={17} />
                Book a Free Demo Class
              </a>
              <a
                href="#programs"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full glass text-white font-poppins font-semibold text-sm hover:bg-white/15 transition-all duration-300"
              >
                Explore Programs
                <ArrowRight size={15} />
              </a>
            </motion.div>

            {/* Trust points */}
            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              {trustPoints.map(({ icon: Icon, label, sub }) => (
                <div
                  key={label}
                  className="flex flex-col items-center text-center glass rounded-2xl px-3 py-4 hover:bg-white/12 transition-colors duration-300"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#7BC242]/20 flex items-center justify-center mb-2.5">
                    <Icon size={17} className="text-[#7BC242]" />
                  </div>
                  <span className="font-poppins text-xs font-semibold text-white leading-tight">{label}</span>
                  <span className="font-poppins text-[10px] text-white/60 mt-0.5">{sub}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Visual card */}
          <motion.div
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="hidden lg:flex justify-center"
          >
            <div className="relative w-full max-w-[480px]">
              {/* Main card */}
              <div className="relative rounded-3xl overflow-hidden card-shadow-hover bg-gradient-to-br from-[#1a3a6e] to-[#0d5c6e] border border-white/10">
                {/* Image placeholder */}
                <div className="aspect-[4/3] bg-gradient-to-br from-[#1e4a85] via-[#1a6080] to-[#0d7a7a] flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 dot-pattern opacity-20" />
                  <div className="text-center z-10 px-8">
                    <div className="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center mx-auto mb-4">
                      <BookOpen size={36} className="text-[#7BC242]" />
                    </div>
                    <p className="font-playfair text-white font-semibold text-xl mb-1">Live 1-on-1 Session</p>
                    <p className="font-poppins text-white/60 text-sm">IB Mathematics · Grade 11</p>
                    <div className="mt-5 flex justify-center">
                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#7BC242]/20 border border-[#7BC242]/30">
                        <div className="w-2 h-2 rounded-full bg-[#7BC242] animate-pulse" />
                        <span className="font-poppins text-[#7BC242] text-xs font-medium">Session in Progress</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card bottom info */}
                <div className="px-6 py-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-playfair text-white font-semibold text-sm">Sarah M.</p>
                      <p className="font-poppins text-white/50 text-xs mt-0.5">IB Mathematics Specialist</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {[1,2,3,4,5].map(i => (
                        <svg key={i} className="w-3.5 h-3.5 text-[#D8B04C] fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                      <span className="font-poppins text-white/60 text-xs ml-1">4.9</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badge 1 */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-5 -left-8 glass rounded-2xl px-4 py-3 border border-white/20"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#D8B04C]/20 flex items-center justify-center">
                    <Award size={15} className="text-[#D8B04C]" />
                  </div>
                  <div>
                    <p className="font-poppins text-white text-xs font-semibold">98% Success Rate</p>
                    <p className="font-poppins text-white/50 text-[10px]">Verified Results</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating badge 2 */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -bottom-4 -right-6 glass rounded-2xl px-4 py-3 border border-white/20"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#32C6C6]/20 flex items-center justify-center">
                    <Users size={15} className="text-[#32C6C6]" />
                  </div>
                  <div>
                    <p className="font-poppins text-white text-xs font-semibold">15K+ Students</p>
                    <p className="font-poppins text-white/50 text-[10px]">Worldwide</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
