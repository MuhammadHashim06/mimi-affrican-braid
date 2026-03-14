"use client";

import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-[#0A0A0A] text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <h1 
              className="text-[#D4AF37]"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(1.25rem, 3vw, 1.75rem)',
                fontWeight: '700'
              }}
            >
              Mimi African Hair Braiding
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link 
              href="/services" 
              className="text-white hover:text-[#D4AF37] transition-colors"
              style={{ fontSize: '1rem', fontWeight: '500' }}
            >
              Services
            </Link>
            <Link 
              href="/gallery" 
              className="text-white hover:text-[#D4AF37] transition-colors"
              style={{ fontSize: '1rem', fontWeight: '500' }}
            >
              Gallery
            </Link>
            <Link 
              href="/reviews" 
              className="text-white hover:text-[#D4AF37] transition-colors"
              style={{ fontSize: '1rem', fontWeight: '500' }}
            >
              Reviews
            </Link>
            <Link 
              href="/contact" 
              className="text-white hover:text-[#D4AF37] transition-colors"
              style={{ fontSize: '1rem', fontWeight: '500' }}
            >
              Contact
            </Link>
          </nav>

          {/* Phone & Book Button */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href="tel:+14438508446"
              className="flex items-center gap-2 text-[#F5E6D3] hover:text-[#D4AF37] transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span style={{ fontSize: '1rem', fontWeight: '500' }}>
                (443) 850-8446
              </span>
            </a>
            <Link 
              href="/booking"
              className="px-6 py-2 bg-[#D4AF37] text-black hover:bg-[#C4A037] transition-colors duration-300 rounded-md inline-block"
              style={{ fontWeight: '600', fontSize: '1rem' }}
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#D4AF37]/20">
            <nav className="flex flex-col gap-4">
              <Link 
                href="/services" 
                className="text-white hover:text-[#D4AF37] transition-colors py-2"
                style={{ fontSize: '1rem', fontWeight: '500' }}
                onClick={() => setMobileMenuOpen(false)}
              >
                Services
              </Link>
              <Link 
                href="/gallery" 
                className="text-white hover:text-[#D4AF37] transition-colors py-2"
                style={{ fontSize: '1rem', fontWeight: '500' }}
                onClick={() => setMobileMenuOpen(false)}
              >
                Gallery
              </Link>
              <Link 
                href="/reviews" 
                className="text-white hover:text-[#D4AF37] transition-colors py-2"
                style={{ fontSize: '1rem', fontWeight: '500' }}
                onClick={() => setMobileMenuOpen(false)}
              >
                Reviews
              </Link>
              <Link 
                href="/contact" 
                className="text-white hover:text-[#D4AF37] transition-colors py-2"
                style={{ fontSize: '1rem', fontWeight: '500' }}
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </Link>
              <a 
                href="tel:+14438508446"
                className="flex items-center gap-2 text-[#D4AF37] py-2"
              >
                <Phone className="w-5 h-5" />
                <span style={{ fontSize: '1rem', fontWeight: '500' }}>
                  (443) 850-8446
                </span>
              </a>
              <Link 
                href="/booking"
                className="px-6 py-3 bg-[#D4AF37] text-black hover:bg-[#C4A037] transition-colors duration-300 rounded-md text-center font-bold"
                style={{ fontSize: '1rem' }}
                onClick={() => setMobileMenuOpen(false)}
              >
                Book Now
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

