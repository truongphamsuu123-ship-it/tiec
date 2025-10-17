"use client"

import { useState } from "react"
import Link from "next/link"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#E8D5C4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1B5E5E] to-[#0F3D3D] flex items-center justify-center">
              <span className="text-white font-bold text-lg">VQ</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-[#1B5E5E]">Vũ Quy</h1>
              <p className="text-xs text-[#D4A574]">Event Planning</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            <Link href="#about" className="text-[#1B5E5E] hover:text-[#D4A574] transition font-medium">
              Giới thiệu
            </Link>
            <Link href="#services" className="text-[#1B5E5E] hover:text-[#D4A574] transition font-medium">
              Dịch vụ
            </Link>
            <Link href="#portfolio" className="text-[#1B5E5E] hover:text-[#D4A574] transition font-medium">
              Portfolio
            </Link>
            <Link href="#contact" className="text-[#1B5E5E] hover:text-[#D4A574] transition font-medium">
              Liên hệ
            </Link>
          </nav>

          {/* CTA Button */}
          <button className="hidden sm:block px-6 py-2 bg-[#1B5E5E] text-white rounded-lg hover:bg-[#0F3D3D] transition font-medium">
            Đặt lịch
          </button>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
            <svg className="w-6 h-6 text-[#1B5E5E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-4">
            <Link href="#about" className="text-[#1B5E5E] hover:text-[#D4A574] transition font-medium">
              Giới thiệu
            </Link>
            <Link href="#services" className="text-[#1B5E5E] hover:text-[#D4A574] transition font-medium">
              Dịch vụ
            </Link>
            <Link href="#portfolio" className="text-[#1B5E5E] hover:text-[#D4A574] transition font-medium">
              Portfolio
            </Link>
            <Link href="#contact" className="text-[#1B5E5E] hover:text-[#D4A574] transition font-medium">
              Liên hệ
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
