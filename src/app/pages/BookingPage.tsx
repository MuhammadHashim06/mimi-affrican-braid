"use client"

import { useState } from "react";
import { Calendar, Clock, User, CheckCircle2, ChevronRight, Scissors, Loader2 } from "lucide-react";
import { toast } from "sonner";

export function BookingPage() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    service: "",
    date: "",
    time: "",
    name: "",
    phone: ""
  });

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => {
    setStep(prev => prev - 1);
    setError(null);
  };

  async function handleConfirmBooking() {
    setIsSubmitting(true);
    setError(null);
    const toastId = toast.loading("Confirming your booking...");

    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        const errorMsg = result.error || "Failed to confirm booking.";
        setError(errorMsg);
        toast.error(errorMsg, { id: toastId });
      } else {
        setStep(5); // Success step
        toast.success("Booking requested successfully!", { id: toastId });
      }
    } catch (err) {
      const errorMsg = "An unexpected error occurred. Please try again later.";
      setError(errorMsg);
      toast.error(errorMsg, { id: toastId });
    } finally {
      setIsSubmitting(false);
    }
  }

  const services = ["Knotless Braids", "Box Braids", "Cornrows", "Passion Twists", "Boho Braids", "Kids Styles"];
  const times = ["09:00 AM", "11:00 AM", "01:00 PM", "03:00 PM", "05:00 PM"];

  return (
    <div className="bg-[#F9F9F9] min-h-screen">
      {/* Header */}
      <section className="bg-[#0A0A0A] text-white py-12 px-4 shadow-lg">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-[#D4AF37]" style={{ fontFamily: "'Playfair Display', serif" }}>
            Book Your Appointment
          </h1>
          <p className="text-gray-400 mt-2">Reserve your spot in just a few clicks.</p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 py-12">
        {/* Progress Bar */}
        <div className="flex justify-between mb-12 relative">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -z-10 -translate-y-1/2"></div>
          {[1, 2, 3, 4].map(num => (
            <div
              key={num}
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${step >= num ? "bg-[#D4AF37] text-black shadow-md ring-4 ring-white" : "bg-white text-gray-400 border border-gray-200"
                }`}
            >
              {step > num ? <CheckCircle2 className="w-6 h-6" /> : num}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 min-h-[500px] flex flex-col justify-between">

          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <Scissors className="text-[#D4AF37]" /> Select a Service
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {services.map(s => (
                  <button
                    key={s}
                    onClick={() => { setFormData({ ...formData, service: s }); nextStep(); }}
                    className={`p-6 rounded-xl border-2 text-left transition-all ${formData.service === s ? "border-[#D4AF37] bg-[#F5E6D3]/30" : "border-gray-100 hover:border-gray-300"
                      }`}
                  >
                    <span className="font-bold text-lg">{s}</span>
                    <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest">Available Now</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <Calendar className="text-[#D4AF37]" /> Choose Date & Time
              </h2>
              <div className="space-y-8">
                <div>
                  <label className="block text-sm font-bold text-gray-500 uppercase mb-3">Select Date</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full p-4 rounded-xl border-2 border-gray-100 focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-500 uppercase mb-3">Select Time</label>
                  <div className="grid grid-cols-3 gap-3">
                    {times.map(t => (
                      <button
                        key={t}
                        onClick={() => setFormData({ ...formData, time: t })}
                        className={`py-3 rounded-lg border-2 font-semibold transition-all ${formData.time === t ? "bg-black text-white border-black" : "border-gray-100 hover:border-[#D4AF37]"
                          }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-12 flex justify-between">
                <button onClick={prevStep} className="text-gray-500 font-bold hover:text-black">Back</button>
                <button
                  onClick={nextStep}
                  disabled={!formData.time || !formData.date}
                  className="px-8 py-3 bg-black text-white rounded-lg font-bold disabled:opacity-50"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <User className="text-[#D4AF37]" /> Your Information
              </h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-500 uppercase mb-2">Full Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full p-4 rounded-xl border-2 border-gray-100 focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-500 uppercase mb-2">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="(000) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full p-4 rounded-xl border-2 border-gray-100 focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
              </div>
              <div className="mt-12 flex justify-between">
                <button onClick={prevStep} className="text-gray-500 font-bold hover:text-black">Back</button>
                <button
                  onClick={nextStep}
                  disabled={!formData.name || !formData.phone}
                  className="px-8 py-3 bg-black text-white rounded-lg font-bold disabled:opacity-50"
                >
                  Review Booking
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="animate-in fade-in zoom-in duration-500 text-center">
              <div className="w-20 h-20 bg-[#D4AF37]/20 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle2 className="w-10 h-10 text-[#D4AF37]" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Almost Done!</h2>
              <p className="text-gray-500 mb-8">Please review your booking details before confirming.</p>

              <div className="bg-[#F9F9F9] p-6 rounded-2xl text-left space-y-4 mb-6">
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-500">Service</span>
                  <span className="font-bold">{formData.service}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-500">Date</span>
                  <span className="font-bold">{formData.date}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-500">Time</span>
                  <span className="font-bold">{formData.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Details</span>
                  <span className="font-bold">{formData.name} - {formData.phone}</span>
                </div>
              </div>

              {error && (
                <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm text-left">
                  {error}
                </div>
              )}

              <div className="flex gap-4">
                <button
                  onClick={prevStep}
                  disabled={isSubmitting}
                  className="flex-1 py-4 border-2 border-gray-200 rounded-xl font-bold hover:bg-gray-50 disabled:opacity-50"
                >
                  Modify
                </button>
                <button
                  onClick={handleConfirmBooking}
                  disabled={isSubmitting}
                  className="flex-1 py-4 bg-black text-white rounded-xl font-bold hover:bg-[#D4AF37] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-wait"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Confirming...
                    </>
                  ) : (
                    "Confirm Booking"
                  )}
                </button>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="animate-in fade-in zoom-in duration-500 text-center py-12">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle2 className="w-12 h-12 text-green-600" />
              </div>
              <h2 className="text-4xl font-bold mb-4 text-black" style={{ fontFamily: "'Playfair Display', serif" }}>
                Booking Requested!
              </h2>
              <p className="text-gray-600 text-lg mb-10 max-w-md mx-auto">
                Thank you, <strong>{formData.name}</strong>! We've received your request for <strong>{formData.service}</strong> on <strong>{formData.date}</strong> at <strong>{formData.time}</strong>.
              </p>
              <div className="bg-[#F5E6D3]/30 p-6 rounded-2xl mb-10 text-left max-w-sm mx-auto border border-[#D4AF37]/20">
                <h4 className="font-bold text-black mb-2 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#D4AF37]" /> What's Next?
                </h4>
                <p className="text-gray-600 text-sm">
                  We will review your request and call you at <strong>{formData.phone}</strong> to confirm your appointment.
                </p>
              </div>
              <button
                onClick={() => {
                  setStep(1);
                  setFormData({ service: "", date: "", time: "", name: "", phone: "" });
                  setError(null);
                }}
                className="px-10 py-4 bg-black text-white rounded-xl font-bold hover:bg-[#D4AF37] transition-all shadow-lg"
              >
                Back to Website
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
