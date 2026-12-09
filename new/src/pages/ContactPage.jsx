import { useState } from 'react';
import { MapPin, Mail, Clock, Send } from 'lucide-react';
import { Alert } from '../components/ui/FormElements';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

      {/* Header */}
      <section className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-gray-950 dark:text-white mb-3 tracking-tight">
          Contact Us
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto leading-relaxed">
          We'd love to hear from you. Send prayer requests, partnership inquiries, or platform questions to our team.
        </p>
      </section>

      <div className="grid lg:grid-cols-5 gap-6 lg:gap-10 items-start max-w-6xl mx-auto">
        {/* Info Column */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-[#11162b] rounded-3xl p-6 sm:p-8 border border-gray-200 dark:border-white/[0.08] space-y-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-gray-950 dark:text-white mb-2">
                Get in Touch
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Our ministry team is here to support you in your spiritual walk and assist with your broadcasting experience.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <ContactInfoBlock
                icon={<MapPin className="w-5 h-5" />}
                title="Our Location"
                details={['Loveworld City, Asese', 'Ogun State, Nigeria']}
              />
              <ContactInfoBlock
                icon={<Mail className="w-5 h-5" />}
                title="Email Us"
                details={['support@myvpr.org', 'info@myvpr.org']}
              />
              <ContactInfoBlock
                icon={<Clock className="w-5 h-5" />}
                title="Active Support"
                details={['Mon - Fri: 9am - 5pm', '24/7 during Live Broadcasts']}
              />
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div className="lg:col-span-3">
          <div className="bg-white dark:bg-[#11162b] rounded-3xl p-6 sm:p-10 border border-gray-200 dark:border-white/[0.08]">
            <h2 className="font-display text-2xl font-bold mb-1.5 text-gray-950 dark:text-white">Send a Message</h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-6">Fill in the form below and we will get back to you promptly.</p>

            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setSent(true); e.target.reset(); }}>
              {sent && <Alert type="success">Message sent successfully! Our team will respond shortly.</Alert>}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">Your Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.05] text-gray-900 dark:text-white text-sm outline-none focus:border-[#f5b942] transition-all"
                    placeholder="Brother Michael"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">Your Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.05] text-gray-900 dark:text-white text-sm outline-none focus:border-[#f5b942] transition-all"
                    placeholder="michael@example.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">Subject</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.05] text-gray-900 dark:text-white text-sm outline-none focus:border-[#f5b942] transition-all"
                  placeholder="Prayer Request / Question"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">Message</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.05] text-gray-900 dark:text-white text-sm outline-none focus:border-[#f5b942] transition-all resize-none"
                  placeholder="How can we stand in agreement with you?"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 bg-[#f5b942] hover:bg-[#ffd166] text-[#070913] rounded-full font-bold text-sm transition-all shadow-lg shadow-amber-500/20 active:scale-95 flex items-center justify-center gap-2 cursor-pointer mt-2"
              >
                <Send className="w-4 h-4" /> Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactInfoBlock({ icon, title, details }) {
  return (
    <div className="flex items-start gap-3.5">
      <div className="p-2.5 rounded-xl shrink-0 bg-[#7c5cff]/15 text-[#7c5cff] dark:text-[#f5b942]">
        {icon}
      </div>
      <div>
        <h3 className="font-display font-bold text-sm text-gray-950 dark:text-white">{title}</h3>
        {details.map((line, i) => (
          <p key={i} className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">{line}</p>
        ))}
      </div>
    </div>
  );
}
