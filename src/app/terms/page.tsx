import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service | Mimi African Hair Braiding',
  description: 'Terms of Service for Mimi African Hair Braiding salon.',
};

export default function TermsOfService() {
  return (
    <div className="bg-[#F9F9F9] min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100">
        <h1 className="text-3xl md:text-5xl font-bold mb-8 text-[#0A0A0A]" style={{ fontFamily: "'Playfair Display', serif" }}>
          Terms of Service
        </h1>
        
        <div className="space-y-8 text-gray-600">
          <section>
            <p className="mb-4">Last Updated: {new Date().toLocaleDateString()}</p>
            <p>
              Welcome to Mimi African Hair Braiding. By accessing our website and utilizing our booking services, you agree to be bound by these Terms of Service. Please read them carefully.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">1. Appointment Bookings</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>All bookings made through our website are subject to availability and confirmation by our salon staff.</li>
              <li>Please ensure all contact information provided during booking is accurate so we can reach you to confirm your appointment.</li>
              <li>We reserve the right to refuse service to anyone for any reason at any time.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">2. Cancellations and Rescheduling</h2>
            <p className="mb-2">We value your time and ours. If you need to cancel or reschedule your appointment, we kindly ask that you provide ample notice:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Please contact us at least 24 hours in advance to cancel or reschedule.</li>
              <li>Late cancellations or no-shows may affect your ability to book future appointments online.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">3. User Conduct</h2>
            <p>
              When using our website, you agree not to:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li>Use the website in any way that could damage, disable, overburden, or impair the site.</li>
              <li>Submit false or misleading information through our contact or booking forms.</li>
              <li>Attempt to gain unauthorized access to any part of the website or network.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">4. Intellectual Property</h2>
            <p>
              All content included on this site, such as text, graphics, logos, images, and software, is the property of Mimi African Hair Braiding or its content suppliers and protected by applicable copyright laws.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">5. Contact Us</h2>
            <p>If you have any questions about these Terms, please contact us:</p>
            <div className="mt-4 p-4 bg-[#F5E6D3]/30 rounded-lg">
              <p className="font-bold text-[#0A0A0A]">Mimi African Hair Braiding</p>
              <p>Phone: (443) 850-8446</p>
              <p>Email: contact@mimibraiding.com</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
