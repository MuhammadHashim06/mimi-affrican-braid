import { Award, Shield, Heart } from "lucide-react";

export function WhyChooseUs() {
  const features = [
    {
      icon: Award,
      title: "Expert Stylists",
      description: "Highly trained professionals with years of experience"
    },
    {
      icon: Shield,
      title: "Edge Protection Tech",
      description: "Advanced techniques to protect your natural hairline"
    },
    {
      icon: Heart,
      title: "Friendly Atmosphere",
      description: "Welcoming environment where you feel at home"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-[#F5E6D3] px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <h2 
          className="text-center mb-12 md:mb-16 text-[#0A0A0A]"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: '600'
          }}
        >
          Why Choose Us
        </h2>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className="flex flex-col items-center text-center"
              >
                {/* Icon Circle */}
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-[#D4AF37] flex items-center justify-center mb-6">
                  <Icon className="w-10 h-10 md:w-12 md:h-12 text-[#0A0A0A]" strokeWidth={1.5} />
                </div>

                {/* Title */}
                <h3 
                  className="mb-3 text-[#0A0A0A]"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 'clamp(1.25rem, 2vw, 1.5rem)',
                    fontWeight: '600'
                  }}
                >
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-[#3A3A3A]" style={{ fontSize: '1rem', lineHeight: '1.6' }}>
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
