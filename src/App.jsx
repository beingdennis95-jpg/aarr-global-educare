import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StatsBar from './components/StatsBar'
import Programs from './components/Programs'
import WhyAaRr from './components/WhyAaRr'
import LearningJourney from './components/LearningJourney'
import Educators from './components/Educators'
import GlobalReach from './components/GlobalReach'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <StatsBar />
      <Programs />
      <WhyAaRr />
      <LearningJourney />
      <Educators />
      <GlobalReach />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  )
}
