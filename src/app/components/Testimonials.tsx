import { Star } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      name: "Keisha R.",
      location: "Baltimore, MD",
      text: "The best braiding experience I've had! My knotless braids look absolutely stunning and my edges are still intact. Highly recommend!",
      rating: 5
    },
    {
      name: "Jasmine W.",
      location: "Baltimore, MD",
      text: "Professional, clean, and friendly! The stylists really know what they're doing. My box braids lasted for weeks and looked fresh the whole time.",
      rating: 5
    },
    {
      name: "Aisha M.",
      location: "Baltimore, MD",
      text: "I've been coming here for over a year and won't go anywhere else. The quality is unmatched and the atmosphere is so welcoming. Love this place!",
      rating: 5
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
          What Our Clients Say
        </h2>
        
        {/* Subtitle */}
        <p className="text-center text-[#3A3A3A] mb-12 md:mb-16" style={{ fontSize: '1.125rem' }}>
          Real experiences from our valued clients
        </p>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-[#F5E6D3] rounded-lg p-6 md:p-8 shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star 
                    key={i} 
                    className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]"
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <p 
                className="text-[#3A3A3A] mb-6"
                style={{ fontSize: '1rem', lineHeight: '1.6' }}
              >
                "{testimonial.text}"
              </p>

              {/* Client Info */}
              <div className="border-t border-[#D4AF37]/30 pt-4">
                <p 
                  className="text-[#0A0A0A] mb-1"
                  style={{ fontWeight: '600', fontSize: '1.125rem' }}
                >
                  {testimonial.name}
                </p>
                <p 
                  className="text-[#3A3A3A]"
                  style={{ fontSize: '0.875rem' }}
                >
                  {testimonial.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
