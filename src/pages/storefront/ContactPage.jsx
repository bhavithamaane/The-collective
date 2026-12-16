import React, { useState } from 'react';
import { MapPin, Mail, Phone, Clock, Send } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export function ContactPage() {
  const { showToast } = useStore();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    showToast('Your message has been received by our studio concierge.');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
      <div className="border-b border-[#E6DEC8] pb-8 mb-12">
        <p className="text-[10px] tracking-[0.28em] uppercase text-[#73706A] mb-2">
          Client Concierge
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl text-[#111111]">
          Contact The Studio
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Studio Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-[#E6DEC8] p-7 space-y-6">
            <div className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-[#111111] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xs tracking-[0.18em] uppercase font-semibold mb-1">
                  Flagship Atelier
                </h3>
                <p className="text-xs text-[#73706A] leading-relaxed">
                  14th Road, Khar West, Mumbai 400052, Maharashtra, India
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="w-5 h-5 text-[#111111] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xs tracking-[0.18em] uppercase font-semibold mb-1">
                  Client Services Email
                </h3>
                <p className="text-xs text-[#73706A]">concierge@thecollectiveshop.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="w-5 h-5 text-[#111111] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xs tracking-[0.18em] uppercase font-semibold mb-1">
                  Telephone
                </h3>
                <p className="text-xs text-[#73706A]">+91 22 4890 1200</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="w-5 h-5 text-[#111111] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xs tracking-[0.18em] uppercase font-semibold mb-1">
                  Studio Hours
                </h3>
                <p className="text-xs text-[#73706A]">Monday – Saturday · 10:00 AM – 7:30 PM IST</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white border border-[#E6DEC8] p-7 sm:p-10">
          <h2 className="font-editorial text-3xl text-[#111111] mb-2">
            Send Us A Note
          </h2>
          <p className="text-xs text-[#73706A] mb-7">
            Questions about sizing, Cash on Delivery, or styling? Our concierge replies within 4 business hours.
          </p>

          {sent && (
            <div className="mb-6 p-4 bg-[#F2EDE4] border border-[#E6DEC8] text-xs text-[#111111]">
              Thank you for reaching out. Our studio team will respond shortly.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#73706A] mb-1.5">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-[#C7BFB0] focus:border-[#111111] px-3.5 py-2.5 text-xs focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#73706A] mb-1.5">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full border border-[#C7BFB0] focus:border-[#111111] px-3.5 py-2.5 text-xs focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.14em] text-[#73706A] mb-1.5">
                Subject *
              </label>
              <input
                type="text"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Sizing inquiry, order support, wholesale..."
                className="w-full border border-[#C7BFB0] focus:border-[#111111] px-3.5 py-2.5 text-xs focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.14em] text-[#73706A] mb-1.5">
                Message *
              </label>
              <textarea
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full border border-[#C7BFB0] focus:border-[#111111] px-3.5 py-2.5 text-xs focus:outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              className="px-8 py-3.5 bg-[#111111] hover:bg-[#222220] text-white text-xs tracking-[0.22em] uppercase font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              Send Message <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
