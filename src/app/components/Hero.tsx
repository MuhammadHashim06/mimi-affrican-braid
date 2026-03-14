import { ImageWithFallback } from "./figma/ImageWithFallback";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative h-[600px] md:h-[700px] lg:h-[800px] w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1772577371922-1056c2ef8a61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrbm90bGVzcyUyMGJyYWlkcyUyMGFmcmljYW4lMjBoYWlyfGVufDF8fHx8MTc3MzUwNTUxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Knotless braids"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay for better text contrast */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center px-4 md:px-8">
        <div className="max-w-4xl text-center">
          {/* Main Heading */}
          <h1 
            className="text-white mb-4 md:mb-6"
            style={{ 
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(2rem, 5vw, 4rem)',
              lineHeight: '1.2',
              fontWeight: '700'
            }}
          >
            Get the Perfect Braids You Deserve in Baltimore.
          </h1>

          {/* Sub-heading */}
          <p 
            className="text-[#F5E6D3] mb-8 md:mb-10"
            style={{ 
              fontSize: 'clamp(1.125rem, 2.5vw, 1.5rem)',
              lineHeight: '1.5'
            }}
          >
            Expert African Braiding starting from $160.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/booking" className="px-8 py-4 bg-[#D4AF37] text-black hover:bg-[#C4A037] transition-colors duration-300 rounded-md min-w-[200px] text-center"
              style={{ fontWeight: '600', fontSize: '1.125rem' }}
            >
              Book Now
            </Link>
            <Link href="/gallery" className="px-8 py-4 bg-transparent text-white border-2 border-white hover:bg-white hover:text-black transition-colors duration-300 rounded-md min-w-[200px] text-center"
              style={{ fontWeight: '600', fontSize: '1.125rem' }}
            >
              View Gallery
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
