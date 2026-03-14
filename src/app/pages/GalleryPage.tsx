"use client";

import { useState } from "react";
import { X, Search } from "lucide-react";

export function GalleryPage() {
  const images = [
    { src: "https://images.unsplash.com/photo-1620331311020-0447d283316e?w=800&q=80", tag: "Knotless", title: "Honey Blonde Knotless" },
    { src: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=800&q=80", tag: "Cornrows", title: "Feed-in Braids" },
    { src: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800&q=80", tag: "Box Braids", title: "Classic Box Braids" },
    { src: "https://images.unsplash.com/photo-1620331310156-6500858e77a5?w=800&q=80", tag: "Knotless", title: "Medium Knotless" },
    { src: "https://images.unsplash.com/photo-1582095133179-bfd08e2fc6b3?w=800&q=80", tag: "Kids", title: "Kids Protective Style" },
    { src: "https://images.unsplash.com/photo-1596434300655-e48d3ff3dd5e?w=800&q=80", tag: "Twists", title: "Passion Twists" },
    { src: "https://images.unsplash.com/photo-1610991148667-087093375815?w=800&q=80", tag: "Cornrows", title: "Tribal Braids" },
    { src: "https://images.unsplash.com/photo-1620331317312-300895c25e83?w=800&q=80", tag: "Box Braids", title: "Jumbo Braids" },
    { src: "https://images.unsplash.com/photo-1620331321079-c5c7d03a58e2?w=800&q=80", tag: "Kids", title: "Kids Cornrows" },
  ];


  const tags = ["All", "Knotless", "Box Braids", "Cornrows", "Twists", "Kids"];
  const [filter, setFilter] = useState("All");
  const [selectedImage, setSelectedImage] = useState<null | {src: string, title: string}>(null);

  const filteredImages = filter === "All" ? images : images.filter(img => img.tag === filter);

  return (
    <div className="bg-white min-h-screen">
      {/* Header Area */}
      <section className="bg-[#0A0A0A] text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-[#D4AF37]" style={{ fontFamily: "'Playfair Display', serif" }}>
            Our Gallery
          </h1>
          <p className="text-gray-400">Transformations and masterpieces from our studio.</p>
        </div>
      </section>

      {/* Filters */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex overflow-x-auto pb-4 mb-12 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0 sm:justify-center gap-2">
          {tags.map(tag => (
            <button
              key={tag}
              onClick={() => setFilter(tag)}
              className={`px-6 py-2 rounded-full border transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                filter === tag 
                ? "bg-[#D4AF37] border-[#D4AF37] text-black shadow-lg" 
                : "border-gray-200 text-gray-600 hover:border-[#D4AF37]"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>


        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {filteredImages.map((img, idx) => (
            <div 
              key={idx} 
              className="group relative aspect-square overflow-hidden rounded-lg cursor-pointer bg-gray-100"
              onClick={() => setSelectedImage(img)}
            >
              <img 
                src={img.src} 
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Search className="text-white w-8 h-8" />
              </div>
              <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-xs uppercase tracking-wider text-[#D4AF37] font-bold">{img.tag}</p>
                <h3 className="text-lg font-bold">{img.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <button className="absolute top-6 right-6 text-white hover:text-[#D4AF37]">
            <X className="w-8 h-8" />
          </button>
          <div className="max-w-4xl max-h-[90vh] relative" onClick={e => e.stopPropagation()}>
            <img 
              src={selectedImage.src} 
              alt={selectedImage.title}
              className="w-full h-full object-contain rounded-lg shadow-2xl"
            />
            <div className="mt-4 text-center">
              <h2 className="text-xl text-white font-bold">{selectedImage.title}</h2>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
