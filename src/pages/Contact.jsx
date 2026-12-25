import React from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const Contact = () => {
  return (
    <div className="min-h-screen bg-[rgba(15,21,38,0.8)] relative">
      <Navbar />
      
      <section className="py-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Get In Touch
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              I'm always open to discussing new projects, collaborations, or just saying hi.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {/* Email */}
            <div className="bg-[rgba(255,255,255,0.05)] rounded-xl p-6 break-words min-w-0 border border-white/10">
              <h3 className="text-xl font-bold text-white mb-2">Email</h3>
              <p className="text-white/60">
                sanchitha.maduranga@example.com
              </p>
            </div>
            
            {/* GitHub */}
            <div className="bg-[rgba(255,255,255,0.05)] rounded-xl p-6 break-words min-w-0 border border-white/10">
              <h3 className="text-xl font-bold text-white mb-2">GitHub</h3>
              <a 
                href="https://github.com/0xSanchitha"
                target="_blank"
                rel="noopener noreferrer"
                className="text-seafoam hover:text-white transition-colors"
              >
                github.com/0xSanchitha
              </a>
            </div>
            
            {/* LinkedIn */}
            <div className="bg-[rgba(255,255,255,0.05)] rounded-xl p-6 break-words min-w-0 border border-white/10">
              <h3 className="text-xl font-bold text-white mb-2">LinkedIn</h3>
              <p className="text-white/60">
                linkedin.com/in/sanchitha-maduranga
              </p>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  )
}

export default Contact