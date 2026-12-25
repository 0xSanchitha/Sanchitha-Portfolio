import React from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const About = () => {
  return (
    <div className="min-h-screen bg-[rgba(15,21,38,0.8)] relative">
      <Navbar />
      
      <section className="py-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative mb-16">
            <div className="relative z-10 text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                About Me
              </h2>
              <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
                I'm Sanchitha Maduranga, an IT diploma undergraduate passionate about 
                software development, game development, and exploring the endless possibilities 
                of technology.
              </p>
              <a href="/contact" 
                 className="bg-ocean-blue text-white px-6 py-3 rounded-full font-medium transition-colors hover:bg-white/10">
                Say Hi
              </a>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  )
}

export default About