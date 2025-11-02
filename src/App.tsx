import React from 'react'
import HeaderBanner from './components/HeaderBanner'
import Hero from './components/Hero'
import About from './components/About'
import Locations from './components/Locations'
import MenuPreview from './components/MenuPreview'
import Philosophy from './components/Philosophy'
import InstaFeed from './components/InstaFeed'
import FAQ from './components/FAQ'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

const App: React.FC = () => {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <main id="main">
        <HeaderBanner />
        <Hero />
        <About />
        <Locations />
        <MenuPreview />
        <Philosophy />
        <InstaFeed />
        <FAQ />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}

export default App
