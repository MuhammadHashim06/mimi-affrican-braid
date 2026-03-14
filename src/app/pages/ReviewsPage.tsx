import { Star, Quote, User } from "lucide-react";

export function ReviewsPage() {
  const reviews = [
    {
      name: "Tasha Williams",
      rating: 5,
      date: "2 days ago",
      comment: "Absolutely amazing experience! The knotless braids are weightless and so neat. I've been getting compliments everywhere I go. Mimi is definitely the best in town!",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80"
    },
    {
      name: "Sarah Johnson",
      rating: 5,
      date: "1 week ago",
      comment: "Fast, professional, and very friendly. The atmosphere is so welcoming. My feed-in braids lasted much longer than I expected. Professional service at its best!",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80"
    },
    {
      name: "Jessica Brown",
      rating: 4,
      date: "2 weeks ago",
      comment: "The salon is very clean and the staff is wonderful. My braids look great. Only reason for 4 stars is that I had to wait 15 mins for my appointment, but it was worth it!",
      image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&q=80"
    },
    {
      name: "Monica Peters",
      rating: 5,
      date: "1 month ago",
      comment: "I've been coming here for 2 years and I'm never disappointed. The consistency is what keeps me coming back. Best braiding salon in MD!",
      image: "https://images.unsplash.com/photo-1567532939604-b6c5b0ad2e01?w=400&q=80"
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-[#0A0A0A] text-white py-20 px-4">
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
          <div className="flex gap-1 mb-6">
            {[1, 2, 3, 4, 5].map(i => (
              <Star key={i} className="w-8 h-8 fill-[#D4AF37] text-[#D4AF37]" />
            ))}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Customer Stories
          </h1>
          <p className="text-gray-400 max-w-xl">
            See why our clients trust us with their hair. Genuine reviews from our community.
          </p>
        </div>
      </section>

      {/* Stats */}
      <div className="max-w-6xl mx-auto px-4 -mt-10 mb-20">
        <div className="bg-white p-8 rounded-xl shadow-xl flex flex-wrap justify-around items-center border border-gray-100">
          <div className="text-center">
            <p className="text-4xl font-bold text-black">4.9</p>
            <p className="text-gray-500 text-sm uppercase tracking-widest font-bold">Average Rating</p>
          </div>
          <div className="hidden md:block w-px h-12 bg-gray-200"></div>
          <div className="text-center">
            <p className="text-4xl font-bold text-black">500+</p>
            <p className="text-gray-500 text-sm uppercase tracking-widest font-bold">Happy Clients</p>
          </div>
          <div className="hidden md:block w-px h-12 bg-gray-200"></div>
          <div className="text-center">
            <p className="text-4xl font-bold text-black">100%</p>
            <p className="text-gray-500 text-sm uppercase tracking-widest font-bold">Satisfaction</p>
          </div>
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        {reviews.map((rev, idx) => (
          <div key={idx} className="bg-[#F9F9F9] p-8 rounded-2xl relative border border-gray-100 hover:border-[#D4AF37] transition-colors">
            <Quote className="absolute top-4 right-4 w-12 h-12 text-[#D4AF37]/10" />
            <div className="flex gap-1 mb-4">
              {[...Array(rev.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
              ))}
            </div>
            <p className="text-gray-700 italic mb-8 relative z-10">"{rev.comment}"</p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                <img src={rev.image} alt={rev.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="font-bold text-black">{rev.name}</h4>
                <p className="text-xs text-gray-500">{rev.date}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Leave a review */}
      <section className="bg-[#F5E6D3] py-20 px-4 mb-20">
        <div className="max-w-2xl mx-auto bg-white p-10 rounded-2xl shadow-xl">
          <h2 className="text-3xl font-bold mb-6 text-center text-black">Share Your Experience</h2>
          <form className="space-y-6">
            <div className="flex justify-center gap-2 mb-4">
              {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} className="w-8 h-8 text-gray-300 hover:text-[#D4AF37] cursor-pointer" />
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" placeholder="Your Name" className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-[#D4AF37]" />
              <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-[#D4AF37]" />
            </div>
            <textarea placeholder="Write your review here..." rows={4} className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"></textarea>
            <button className="w-full py-4 bg-black text-white rounded-lg font-bold hover:bg-[#D4AF37] hover:text-black transition-all">
              Submit Review
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
