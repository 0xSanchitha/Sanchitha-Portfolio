import React from 'react'
import Footer from '@/components/layout/Footer'

const Contact = () => {
  return (
    <div className="min-h-svh bg-white relative">
      
      <section className="py-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-deep-navy mb-4">
              Get In Touch
            </h2>
            <p className="text-midnight/75 text-lg max-w-2xl mx-auto">
              Have an idea? Don't let it wait. Message me today about projects or collaborations.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {/* Email */}
            <div className="bg-mist/40 rounded-xl p-6 break-words min-w-0 border border-deep-navy/10">
              <h3 className="text-xl font-bold text-deep-navy mb-2">Email</h3>
              <p className="text-midnight/75">
                sanchitha.maduranga@example.com
              </p>
            </div>
            
            {/* GitHub */}
            <div className="bg-mist/40 rounded-xl p-6 break-words min-w-0 border border-deep-navy/10">
              <h3 className="text-xl font-bold text-deep-navy mb-2">GitHub</h3>
              <a 
                href="https://github.com/0xSanchitha"
                target="_blank"
                rel="noopener noreferrer"
                className="text-deep-teal hover:text-ocean-blue transition-colors"
              >
                github.com/0xSanchitha
              </a>
            </div>
            
            {/* LinkedIn */}
            <div className="bg-mist/40 rounded-xl p-6 break-words min-w-0 border border-deep-navy/10">
              <h3 className="text-xl font-bold text-deep-navy mb-2">LinkedIn</h3>
              <p className="text-midnight/75">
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