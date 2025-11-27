'use client'

import { useEffect, useRef, useState } from 'react'
import { Mail, Phone, MapPin, Send } from 'lucide-react'

export function Contact() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Form submission logic would go here
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  return (
    /* Distinctive contact section */
    <section id="contact" ref={sectionRef} className="py-20 sm:py-32 bg-white relative px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-pattern-grid opacity-15"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className={`text-xs font-semibold uppercase tracking-[0.12em] text-[#088395] mb-4 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Get Connected
          </p>
          <h2 className={`text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-[#1A1F2E] via-[#088395] to-[#1A1F2E] bg-clip-text text-transparent transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Get In Touch
          </h2>
          <p className={`text-lg text-[#64748B] max-w-2xl mx-auto transition-all duration-1000 delay-200 text-balance leading-relaxed ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Have a partnership opportunity or investment inquiry? We'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className={`space-y-8 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-start gap-4 group">
              <div className="p-2 rounded-lg bg-gradient-to-br from-[#088395]/10 to-[#05BFDB]/10 group-hover:from-[#088395]/20 group-hover:to-[#05BFDB]/20 transition-all">
                <Mail className="w-6 h-6 text-[#088395] group-hover:text-[#F4A261] transition-colors" />
              </div>
              <div>
                <h3 className="font-semibold mb-1 text-[#1A1F2E]">Email</h3>
                <p className="text-[#64748B]">partnerships@incubatehq.com</p>
              </div>
            </div>
            <div className="flex items-start gap-4 group">
              <div className="p-2 rounded-lg bg-gradient-to-br from-[#088395]/10 to-[#05BFDB]/10 group-hover:from-[#088395]/20 group-hover:to-[#05BFDB]/20 transition-all">
                <Phone className="w-6 h-6 text-[#088395] group-hover:text-[#F4A261] transition-colors" />
              </div>
              <div>
                <h3 className="font-semibold mb-1 text-[#1A1F2E]">Phone</h3>
                <p className="text-[#64748B]">+1 (555) 123-4567</p>
              </div>
            </div>
            <div className="flex items-start gap-4 group">
              <div className="p-2 rounded-lg bg-gradient-to-br from-[#088395]/10 to-[#05BFDB]/10 group-hover:from-[#088395]/20 group-hover:to-[#05BFDB]/20 transition-all">
                <MapPin className="w-6 h-6 text-[#088395] group-hover:text-[#F4A261] transition-colors" />
              </div>
              <div>
                <h3 className="font-semibold mb-1 text-[#1A1F2E]">Headquarters</h3>
                <p className="text-[#64748B]">San Francisco, CA</p>
                <p className="text-[#64748B]">Wilmington, Delaware (Legal)</p>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className={`bg-gradient-to-br from-[#F0F7FF] to-[#E8F4FF] border border-[rgba(8,131,149,0.15)] rounded-xl p-8 space-y-6 transition-all duration-300 hover:border-[#088395] hover:shadow-warm-lg relative overflow-hidden ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-[#088395]/10 to-transparent rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <label htmlFor="name" className="block text-sm font-medium text-[#1A1F2E] mb-2">Name</label>
              <input
                id="name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-white border border-[rgba(8,131,149,0.12)] rounded-lg text-[#1A1F2E] placeholder-[#64748B] focus:outline-none focus:border-[#088395] focus:ring-2 focus:ring-[#088395]/20 transition-all"
                placeholder="Your name"
              />
            </div>
            <div className="relative z-10">
              <label htmlFor="email" className="block text-sm font-medium text-[#1A1F2E] mb-2">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-white border border-[rgba(8,131,149,0.12)] rounded-lg text-[#1A1F2E] placeholder-[#64748B] focus:outline-none focus:border-[#088395] focus:ring-2 focus:ring-[#088395]/20 transition-all"
                placeholder="your@email.com"
              />
            </div>
            <div className="relative z-10">
              <label htmlFor="subject" className="block text-sm font-medium text-[#1A1F2E] mb-2">Subject</label>
              <input
                id="subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-white border border-[rgba(8,131,149,0.12)] rounded-lg text-[#1A1F2E] placeholder-[#64748B] focus:outline-none focus:border-[#088395] focus:ring-2 focus:ring-[#088395]/20 transition-all"
                placeholder="Subject"
              />
            </div>
            <div className="relative z-10">
              <label htmlFor="message" className="block text-sm font-medium text-[#1A1F2E] mb-2">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                required
                className="w-full px-4 py-3 bg-white border border-[rgba(8,131,149,0.12)] rounded-lg text-[#1A1F2E] placeholder-[#64748B] focus:outline-none focus:border-[#088395] focus:ring-2 focus:ring-[#088395]/20 transition-all resize-none"
                placeholder="Your message..."
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full px-6 py-3 bg-gradient-primary text-white rounded-xl font-semibold hover:shadow-warm-lg transition-all flex items-center justify-center gap-2 relative z-10 group overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Send size={18} />
                Send Message
              </span>
              <div className="absolute inset-0 bg-gradient-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
