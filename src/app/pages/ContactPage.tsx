"use client"


import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);
    const toastId = toast.loading("Sending your message...");

    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        const errorMsg = result.error || "Failed to send message.";
        setError(errorMsg);
        toast.error(errorMsg, { id: toastId });
      } else {
        setIsSuccess(true);
        toast.success("Message sent successfully! We will get back to you shortly.", { id: toastId });
      }
    } catch (err) {
      const errorMsg = "An unexpected error occurred. Please try again later.";
      setError(errorMsg);
      toast.error(errorMsg, { id: toastId });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-[#0A0A0A] text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-[#D4AF37]" style={{ fontFamily: "'Playfair Display', serif" }}>
            Get In Touch
          </h1>
          <p className="text-gray-400">Have questions? We're here to help you shine.</p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Info */}
        <div className="space-y-12">
          <div>
            <h2 className="text-3xl font-bold mb-8 text-black">Visit Our Salon</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#F5E6D3] rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-[#D4AF37]" />
                </div>
                <div>
                  <h4 className="font-bold text-black">Location</h4>
                  <p className="text-gray-600">8233 Loch Raven Blvd, Suite #207<br />Towson, MD 21286</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#F5E6D3] rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="text-[#D4AF37]" />
                </div>
                <div>
                  <h4 className="font-bold text-black">Phone</h4>
                  <p className="text-gray-600">(443) 850-8446</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#F5E6D3] rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="text-[#D4AF37]" />
                </div>
                <div>
                  <h4 className="font-bold text-black">Email</h4>
                  <p className="text-gray-600">contact@mimibraiding.com</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-6 text-black border-b border-[#D4AF37] pb-2 inline-block">Business Hours</h2>
            <div className="space-y-3 max-w-xs">
              <div className="flex justify-between text-gray-600"><span>Mon - Sat</span> <span>09:00 AM - 07:00 PM</span></div>
              <div className="flex justify-between text-[#D4AF37] font-bold"><span>Sunday</span> <span>By Appointment Only</span></div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-[#F9F9F9] p-8 md:p-12 rounded-2xl border border-gray-100 shadow-sm">
          <h2 className="text-2xl font-bold mb-8 text-black">Send a Message</h2>

          {isSuccess ? (
            <div className="text-center py-12 animate-in fade-in zoom-in duration-500">
              <div className="w-20 h-20 bg-[#D4AF37]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-[#D4AF37]" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
              <p className="text-gray-500">Thank you for reaching out. We'll get back to you shortly.</p>
              <button
                onClick={() => setIsSuccess(false)}
                className="mt-8 text-[#D4AF37] font-bold hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              {error && (
                <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm">
                  {error}
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">First Name</label>
                  <input
                    name="firstName"
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 border-transparent bg-white focus:border-[#D4AF37] focus:outline-none transition-all"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Last Name</label>
                  <input
                    name="lastName"
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 border-transparent bg-white focus:border-[#D4AF37] focus:outline-none transition-all"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Email Address</label>
                <input
                  name="email"
                  type="email"
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 border-transparent bg-white focus:border-[#D4AF37] focus:outline-none transition-all"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Message</label>
                <textarea
                  name="message"
                  rows={5}
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 border-transparent bg-white focus:border-[#D4AF37] focus:outline-none transition-all"
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-[#D4AF37] text-black font-bold rounded-lg hover:bg-black hover:text-[#D4AF37] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-wait"
              >
                {isSubmitting ? (
                  <>Processing...</>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Map Placeholder */}
      <section className="h-[400px] bg-gray-200 relative overflow-hidden mb-20 max-w-6xl mx-auto rounded-2xl mx-4">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-500 font-bold">Google Maps Integration</p>
            <p className="text-gray-400 text-sm">8233 Loch Raven Blvd, Towson, MD</p>
          </div>
        </div>
      </section>
    </div>
  );
}
