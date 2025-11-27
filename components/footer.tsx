'use client'

import Link from 'next/link'
import { Linkedin, Twitter, Mail } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    /* Distinctive footer */
    <footer className="bg-gradient-to-br from-[#1A1F2E] to-[#0F1419] text-[#F8F9FA] py-12 sm:py-16 border-t border-[rgba(8,131,149,0.2)] relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-pattern-dots opacity-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 relative">
                <img 
                  src="/incubate-logo.png" 
                  alt="IncubateHQ Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-bold bg-gradient-to-r from-[#F8F9FA] via-[#05BFDB] to-[#F8F9FA] bg-clip-text text-transparent">IncubateHQ</span>
            </div>
            <p className="text-sm text-[#94A3B8]">
              Nurturing innovation across industries.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-sm text-[#F8F9FA]">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="text-[#94A3B8] hover:text-[#05BFDB] transition-colors">About</a></li>
              <li><a href="#portfolio" className="text-[#94A3B8] hover:text-[#05BFDB] transition-colors">Portfolio</a></li>
              <li><a href="#team" className="text-[#94A3B8] hover:text-[#05BFDB] transition-colors">Team</a></li>
              <li><a href="#careers" className="text-[#94A3B8] hover:text-[#05BFDB] transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4 text-sm text-[#F8F9FA]">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-[#94A3B8] hover:text-[#05BFDB] transition-colors">News</a></li>
              <li><a href="#" className="text-[#94A3B8] hover:text-[#05BFDB] transition-colors">Blog</a></li>
              <li><a href="#" className="text-[#94A3B8] hover:text-[#05BFDB] transition-colors">Investor Portal</a></li>
              <li><a href="#" className="text-[#94A3B8] hover:text-[#05BFDB] transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold mb-4 text-sm text-[#F8F9FA]">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-[#94A3B8] hover:text-[#05BFDB] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-[#94A3B8] hover:text-[#05BFDB] transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-[#94A3B8] hover:text-[#05BFDB] transition-colors">Compliance</a></li>
              <li><a href="#" className="text-[#94A3B8] hover:text-[#05BFDB] transition-colors">Sitemap</a></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[rgba(8,131,149,0.2)] pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-[#94A3B8]">
              © {currentYear} IncubateHQ. All rights reserved. Delaware Incorporated.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-[#94A3B8] hover:text-[#05BFDB] transition-colors hover:scale-110 transform duration-300">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-[#94A3B8] hover:text-[#05BFDB] transition-colors hover:scale-110 transform duration-300">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-[#94A3B8] hover:text-[#05BFDB] transition-colors hover:scale-110 transform duration-300">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
