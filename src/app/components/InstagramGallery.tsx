import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Instagram } from "lucide-react";

export function InstagramGallery() {
  const galleryImages = [
    {
      src: "https://images.unsplash.com/photo-1772577371922-1056c2ef8a61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrbm90bGVzcyUyMGJyYWlkcyUyMGFmcmljYW4lMjBoYWlyfGVufDF8fHx8MTc3MzUwNTUxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Knotless braids style 1"
    },
    {
      src: "https://images.unsplash.com/photo-1733532915163-02915638c793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3glMjBicmFpZHMlMjBoYWlyc3R5bGV8ZW58MXx8fHwxNzczNTA1NTExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Box braids style"
    },
    {
      src: "https://images.unsplash.com/photo-1770182023775-4706ce1bed72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jucm93cyUyMGJyYWlkcyUyMGhhaXJzdHlsZXxlbnwxfHx8fDE3NzM1MDU1MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Cornrows style"
    },
    {
      src: "https://images.unsplash.com/photo-1660754389251-97a9dc7fbf16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWxvbiUyMGJyYWlkaW5nJTIwaW5zdGFncmFtfGVufDF8fHx8MTc3MzUwNTUxM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Braiding process"
    },
    {
      src: "https://images.unsplash.com/photo-1763347120796-f811f8d8337a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwaGFpciUyMGJyYWlkaW5nJTIwYmVhdXR5fGVufDF8fHx8MTc3MzUwNTUxM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "African hair braiding"
    },
    {
      src: "https://images.unsplash.com/photo-1763048208932-cbe149724374?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFpZHMlMjBoYWlyJTIwc2Fsb24lMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzczNTA1NTEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Professional salon braids"
    },
    {
      src: "https://images.unsplash.com/photo-1757866331952-8d6c8adc4dbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm90ZWN0aXZlJTIwaGFpcnN0eWxlcyUyMGJyYWlkc3xlbnwxfHx8fDE3NzM1MDU1MTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Protective hairstyle"
    },
    {
      src: "https://images.unsplash.com/photo-1592328906746-0a3ca0bde253?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWRzJTIwYnJhaWRzJTIwaGFpcnN0eWxlfGVufDF8fHx8MTc3MzUwNTUxMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Kids braids"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-[#F5E6D3] px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-12 md:mb-16">
          <h2 
            className="mb-4 text-[#0A0A0A]"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: '600'
            }}
          >
            Follow Our Artistry
          </h2>
          <div className="flex items-center justify-center gap-2 text-[#3A3A3A]">
            <Instagram className="w-6 h-6" />
            <p style={{ fontSize: '1.125rem', fontWeight: '500' }}>
              @mimi_african_hair_braiding
            </p>
          </div>
        </div>

        {/* Gallery Grid - 2 rows x 4 columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {galleryImages.map((image, index) => (
            <div 
              key={index}
              className="aspect-square overflow-hidden rounded-lg cursor-pointer group"
            >
              <ImageWithFallback
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
          ))}
        </div>

        {/* Follow Button */}
        <div className="text-center mt-10">
          <button className="px-8 py-4 bg-[#0A0A0A] text-white hover:bg-[#1A1A1A] transition-colors duration-300 rounded-md inline-flex items-center gap-2"
            style={{ fontWeight: '600', fontSize: '1.125rem' }}
          >
            <Instagram className="w-5 h-5" />
            Follow Us on Instagram
          </button>
        </div>
      </div>
    </section>
  );
}
