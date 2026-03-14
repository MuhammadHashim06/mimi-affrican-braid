
export function ServicesPage() {
  const services = [
    {
      category: "Knotless Braids",
      description: "Modern, lightweight, and natural-looking braids that are gentle on your edges.",
      items: [
        { name: "Small Knotless", price: "$200 & up", time: "6-8 hours" },
        { name: "Medium Knotless", price: "$150 & up", time: "4-6 hours" },
        { name: "Large Knotless", price: "$120 & up", time: "3-4 hours" },
      ]
    },
    {
      category: "Box Braids",
      description: "Classic braiding style that never goes out of fashion. Durable and versatile.",
      items: [
        { name: "Small Box Braids", price: "$180 & up", time: "7-9 hours" },
        { name: "Medium Box Braids", price: "$140 & up", time: "5-7 hours" },
        { name: "Large Box Braids", price: "$100 & up", time: "3-5 hours" },
      ]
    },
    {
      category: "Cornrows",
      description: "Intricate patterns braided close to the scalp for a sleek look.",
      items: [
        { name: "Basic Straight Backs", price: "$60 & up", time: "1-2 hours" },
        { name: "Designer Cornrows", price: "$80 & up", time: "2-4 hours" },
        { name: "Feed-in Braids", price: "$75 & up", time: "2-3 hours" },
      ]
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-[#0A0A0A] text-white py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-[#D4AF37]" style={{ fontFamily: "'Playfair Display', serif" }}>
            Our Professional Services
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
            Discover a wide range of authentic African hair braiding styles tailored to your unique beauty and style preferences.
          </p>
        </div>
      </section>

      {/* detailed services */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {services.map((cat, idx) => (
            <div key={idx} className="bg-[#F9F9F9] p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <h2 className="text-2xl font-bold mb-4 text-black border-b border-[#D4AF37] pb-2 inline-block">
                {cat.category}
              </h2>
              <p className="text-gray-600 mb-6 text-sm">{cat.description}</p>
              <div className="space-y-4">
                {cat.items.map((service, sIdx) => (
                  <div key={sIdx} className="flex justify-between items-center border-b border-gray-100 pb-3">
                    <div>
                      <h3 className="font-semibold text-black">{service.name}</h3>
                      <span className="text-xs text-[#D4AF37]">{service.time}</span>
                    </div>
                    <span className="font-bold text-black">{service.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#F5E6D3] py-16 px-4 md:px-8 mb-20 text-center">
        <h2 className="text-3xl font-bold mb-4 text-black">Ready for a New Look?</h2>
        <p className="text-gray-700 mb-8 max-w-xl mx-auto">
          Book your appointment today and experience the best hair braiding in Maryland.
        </p>
        <button className="px-8 py-3 bg-[#D4AF37] text-black hover:bg-[#C4A037] transition-colors duration-300 rounded-md font-bold text-lg">
          Book Appointment
        </button>
      </section>
    </div>
  );
}
