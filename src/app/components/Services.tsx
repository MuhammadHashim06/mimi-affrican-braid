import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Services() {
  const services = [
    {
      title: "Knotless Braids",
      price: "From $180",
      image: "https://images.unsplash.com/photo-1620331311020-0447d283316e?w=800&q=80",
      alt: "Knotless braids hairstyle"
    },
    {
      title: "Box Braids",
      price: "From $160",
      image: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800&q=80",
      alt: "Box braids hairstyle"
    },
    {
      title: "Cornrows & Stitch",
      price: "From $80",
      image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=800&q=80",
      alt: "Cornrows braids hairstyle"
    },
    {
      title: "Men & Kids Styles",
      price: "Starting at $60",
      image: "https://images.unsplash.com/photo-1582095133179-bfd08e2fc6b3?w=800&q=80",
      alt: "Kids braids hairstyle"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-white px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <h2 
          className="text-center mb-4 text-[#0A0A0A]"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: '600'
          }}
        >
          Our Services
        </h2>
        
        {/* Subtitle */}
        <p className="text-center text-[#3A3A3A] mb-12 md:mb-16" style={{ fontSize: '1.125rem' }}>
          Professional braiding services tailored to your style
        </p>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 relative"
            >

              {/* Image Container */}
              <div className="aspect-[3/4] overflow-hidden relative">
                <ImageWithFallback
                  src={service.image}
                  alt={service.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 text-white">
                <h3 
                  className="mb-2"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 'clamp(1.25rem, 2vw, 1.5rem)',
                    fontWeight: '600'
                  }}
                >
                  {service.title}
                </h3>
                <p 
                  className="text-[#D4AF37]"
                  style={{ fontSize: '1.125rem', fontWeight: '600' }}
                >
                  {service.price}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-[#D4AF37] text-black hover:bg-[#C4A037] transition-colors duration-300 rounded-md"
            style={{ fontWeight: '600', fontSize: '1.125rem' }}
          >
            Book Your Appointment
          </button>
        </div>
      </div>
    </section>
  );
}
