import Hero from '../components/Landing/Hero'
import About from '../components/Landing/About'
import Features from '../components/Landing/Features'
import Upcoming from '../components/Landing/Upcoming'
import Testimonials from '../components/Landing/Testimonials'
import Footer from '../components/Landing/Footer'
import Contact from '../components/Landing/Contact'

const LandingPage = () => {
  return (
    <div className="min-h-screen overflow-x-clip">
      <Hero />
      <div className="relative z-10">
        <About />
        <Features />
        <Upcoming />
      </div>
      {/* <Testimonials /> */}
      {/* <Contact /> */}
      <Footer reveal />
    </div>
  )
}

export default LandingPage
