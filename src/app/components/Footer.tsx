import { MapPin, Phone, Mail, Clock } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-white">
      {/* Main Footer Content */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          
          {/* Column 1: Logo & About */}
          <div className="lg:col-span-1">
            <h3 
              className="mb-4 text-[#D4AF37]"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                fontWeight: '700'
              }}
            >
              Mimi African Hair Braiding
            </h3>
            <p className="text-[#F5E6D3] mb-4" style={{ fontSize: '1rem', lineHeight: '1.6' }}>
              Baltimore's premier destination for expert African braiding. We specialize in creating beautiful, protective styles that celebrate your natural beauty.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h4 className="mb-4 text-white uppercase tracking-widest text-sm font-bold">Navigation</h4>
            <ul className="space-y-3">
                <li><Link href="/" className="text-[#F5E6D3] hover:text-[#D4AF37] transition-colors">Home</Link></li>
                <li><Link href="/services" className="text-[#F5E6D3] hover:text-[#D4AF37] transition-colors">Services</Link></li>
                <li><Link href="/gallery" className="text-[#F5E6D3] hover:text-[#D4AF37] transition-colors">Gallery</Link></li>
                <li><Link href="/reviews" className="text-[#F5E6D3] hover:text-[#D4AF37] transition-colors">Reviews</Link></li>
                <li><Link href="/contact" className="text-[#F5E6D3] hover:text-[#D4AF37] transition-colors">Contact</Link></li>
                <li><Link href="/booking" className="text-[#F5E6D3] hover:text-[#D4AF37] transition-colors font-bold">Book Now</Link></li>
            </ul>
          </div>

          {/* Column 3: Location & Hours */}
          <div>
            <h4 
              className="mb-4 text-white"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.25rem',
                fontWeight: '600'
              }}
            >
              Visit Us
            </h4>
            
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-1" />
                <div>
                  <p className="text-[#F5E6D3]" style={{ fontSize: '1rem', lineHeight: '1.6' }}>
                    Towson, MD 21286
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-1" />
                <div>
                  <p className="text-[#F5E6D3]" style={{ fontSize: '1rem', lineHeight: '1.6' }}>
                    Mon - Sat: 9:00 AM - 7:00 PM<br />
                    Sunday: By Appointment
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 
              className="mb-4 text-white"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.25rem',
                fontWeight: '600'
              }}
            >
              Contact Us
            </h4>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                <a 
                  href="tel:+14438508446"
                  className="text-[#F5E6D3] hover:text-[#D4AF37] transition-colors"
                  style={{ fontSize: '1.125rem' }}
                >
                  (443) 850-8446
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                <a 
                  href="mailto:info@mimihairbraiding.com"
                  className="text-[#F5E6D3] hover:text-[#D4AF37] transition-colors"
                  style={{ fontSize: '1rem' }}
                >
                  info@mimihairbraiding.com
                </a>
              </div>
            </div>

            <Link 
              href="/booking"
              className="w-full px-6 py-3 bg-[#D4AF37] text-black hover:bg-[#C4A037] transition-colors duration-300 rounded-md inline-block text-center font-bold"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#D4AF37]/20">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[#F5E6D3]">
            <p style={{ fontSize: '0.875rem' }}>
              © 2026 Mimi African Hair Braiding. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link 
                href="/privacy" 
                className="hover:text-[#D4AF37] transition-colors"
                style={{ fontSize: '0.875rem' }}
              >
                Privacy Policy
              </Link>
              <Link 
                href="/terms" 
                className="hover:text-[#D4AF37] transition-colors"
                style={{ fontSize: '0.875rem' }}
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
