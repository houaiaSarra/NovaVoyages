import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Destinations from './components/Destinations'
import Services from './components/Services'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BookNow from './components/BookNow'
import Toast from './components/Toast'
import { destinations, testimonials } from './data/content'
import './App.css'

function App() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [toastMessage, setToastMessage] = useState('')
  const [bookingDestination, setBookingDestination] = useState(null)

  const showToast = (message) => {
    setToastMessage(message)
  }

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!toastMessage) return undefined
    const timer = window.setTimeout(() => {
      setToastMessage('')
    }, 2800)
    return () => window.clearTimeout(timer)
  }, [toastMessage])

  useEffect(() => {
    const fadeElements = document.querySelectorAll('.fade-up')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -30px 0px' },
    )

    fadeElements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleAnchorClick = (event, targetId) => {
    event.preventDefault()
    const target = document.getElementById(targetId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setIsMenuOpen(false)
    }
  }

  const handleExploreClick = () => {
    const section = document.getElementById('destinations')
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    showToast('Discover breathtaking destinations curated just for you.')
  }

  const handleBookNow = (event) => {
    event.preventDefault()
    setIsMenuOpen(false)
    const section = document.getElementById('destinations')
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleSubscribe = () => {
    const email = newsletterEmail.trim()
    if (email && email.includes('@')) {
      showToast(`Thanks! ${email} - you're now on the Nova list.`)
      setNewsletterEmail('')
      return
    }
    showToast('Please enter a valid email to receive exclusive travel deals.')
  }

  const handleDestinationBooking = (destination) => {
    setBookingDestination(destination)
  }

  return (
    <>
      <Navbar
        isScrolled={isScrolled}
        isMenuOpen={isMenuOpen}
        onToggleMenu={() => setIsMenuOpen((prev) => !prev)}
        onNavigate={handleAnchorClick}
        onBookNow={handleBookNow}
      />

      <main>
        <Hero onExplore={handleExploreClick} />
        <Destinations
          destinations={destinations}
          onBookDestination={handleDestinationBooking}
        />
        <Services />
        <Testimonials testimonials={testimonials} />
        <Contact
          newsletterEmail={newsletterEmail}
          onEmailChange={setNewsletterEmail}
          onSubscribe={handleSubscribe}
        />
      </main>

      <Footer />

      {bookingDestination ? (
        <BookNow
          destination={bookingDestination}
          onClose={() => setBookingDestination(null)}
        />
      ) : null}

      <Toast message={toastMessage} />
    </>
  )
}

export default App
