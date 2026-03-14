import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | Mimi African Hair Braiding',
  description: 'Privacy Policy for Mimi African Hair Braiding salon.',
};

export default function PrivacyPolicy() {
  return (
    <div className="bg-[#F9F9F9] min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100">
        <h1 className="text-3xl md:text-5xl font-bold mb-8 text-[#0A0A0A]" style={{ fontFamily: "'Playfair Display', serif" }}>
          Privacy Policy
        </h1>
        
        <div className="space-y-8 text-gray-600">
          <section>
            <p className="mb-4">Last Updated: {new Date().toLocaleDateString()}</p>
            <p>
              At Mimi African Hair Braiding, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">1. Information We Collect</h2>
            <p className="mb-2">We may collect information about you in a variety of ways. The information we may collect includes:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Personal Data:</strong> Personally identifiable information, such as your name, email address, and telephone number, that you voluntarily give to us when booking an appointment or contacting us.</li>
              <li><strong>Derivative Data:</strong> Information our servers automatically collect when you access the site, such as your IP address, your browser type, and your operating system.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">2. Use of Your Information</h2>
            <p className="mb-2">Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Process and manage your appointments and bookings.</li>
              <li>Respond to your customer service requests and booking inquiries.</li>
              <li>Send you confirmation emails and appointment reminders.</li>
              <li>Improve our website and services.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">3. Disclosure of Your Information</h2>
            <p>
              We do not sell, trade, or otherwise transfer to outside parties your Personally Identifiable Information unless we provide users with advance notice. This does not include website hosting partners and other parties who assist us in operating our website, conducting our business, or serving our users, so long as those parties agree to keep this information confidential.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A0A0A] mb-4">4. Contact Us</h2>
            <p>If you have questions or comments about this Privacy Policy, please contact us at:</p>
            <div className="mt-4 p-4 bg-[#F5E6D3]/30 rounded-lg">
              <p className="font-bold text-[#0A0A0A]">Mimi African Hair Braiding</p>
              <p>8233 Loch Raven Blvd, Suite #207</p>
              <p>Towson, MD 21286</p>
              <p>Phone: (443) 850-8446</p>
              <p>Email: contact@mimibraiding.com</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
