import React, { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { PublicNavbar } from '../../components/public/PublicNavbar';
import Footer from '../../components/public/Footer';
import { FormInput } from '../../components/ui/FormInput';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const INQUIRY_TOPICS = [
  '1-on-1 Tutoring',
  'Past Papers & Revision Guides',
  'Self-Paced Courses & MCQs',
  'Technical / Account Support',
  'Other Inquiry',
];

const INITIAL_STATE = {
  name: '',
  email: '',
  phone: '',
  topic: INQUIRY_TOPICS[0],
  message: '',
  botcheck: false, // Web3Forms honeypot spam protectio
};

export const ContactPage: React.FC = () => {
  useDocumentTitle('Contact Us');

  const [formData, setFormData] = useState(INITIAL_STATE);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      toast.error('Contact service is not configured yet.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `SCILAND HUB Inquiry: ${formData.topic}`,
          from_name: 'SCILAND HUB Contact Form',
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim() || 'Not provided',
          topic: formData.topic,
          message: formData.message.trim(),
          botcheck: formData.botcheck,
        }),
      });

      const result = await response.json();

      if (result.success) {
        toast.success('Message sent! We will get back to you shortly.');
        setFormData(INITIAL_STATE);
      } else {
        toast.error(result.message || 'Could not send your message. Please try again.');
      }
    } catch {
      toast.error('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <PublicNavbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-10">
        {/* Header */}
        <div className="max-w-2xl space-y-2">
          <span className="badge badge-brand">Get in Touch</span>
          <h1 className="heading-1 text-2xl sm:text-3xl">Contact SCILAND HUB</h1>
          <p className="text-muted text-sm sm:text-base">
            Have a question about O-Level or A-Level past papers, self-paced courses, or
            1-on-1 tutoring? Send us a message or reach out directly by phone or WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details Sidebar */}
          <motion.aside
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="card space-y-5">
              <h2 className="font-semibold text-slate-900 text-base">Direct Contact</h2>

              <div className="space-y-4 text-sm">
                <a
                  href="tel:+263777979235"
                  className="flex items-start gap-3.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-brand-600/40 transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Phone &amp; WhatsApp</p>
                    <p className="text-brand-600 font-medium mt-0.5">+263 777 979 235</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Call or message for quick tutoring inquiries
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="w-9 h-9 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Response Hours</p>
                    <p className="text-slate-600 mt-0.5">Monday – Saturday: 8:00 AM – 6:00 PM CAT</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Typical email response within 24 hours
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="w-9 h-9 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Coverage</p>
                    <p className="text-slate-600 mt-0.5">Zimbabwe (Nationwide Online)</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Supporting ZIMSEC O-Level &amp; A-Level STEM students
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.aside>

          {/* Web3Forms Submission Card */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="lg:col-span-7 card"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Hidden spam honeypot */}
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                checked={formData.botcheck}
                onChange={(e) => setFormData({ ...formData, botcheck: e.target.checked })}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormInput
                  id="contact-name"
                  label="Full Name"
                  icon={User}
                  type="text"
                  required
                  placeholder="Tendai Moyo"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />

                <FormInput
                  id="contact-email"
                  label="Email Address"
                  icon={Mail}
                  type="email"
                  required
                  placeholder="you@example.co.zw"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormInput
                  id="contact-phone"
                  label="Phone / WhatsApp (Optional)"
                  icon={Phone}
                  type="tel"
                  placeholder="+263 77..."
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />

                <div className="form-group">
                  <label htmlFor="contact-topic" className="form-label">
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    className="form-select"
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  >
                    {INQUIRY_TOPICS.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <div className="relative">
                  <MessageSquare className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    className="form-input pl-10 resize-y"
                    placeholder="Tell us which subject, level (O-Level or A-Level), or resource you need help with..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>
              </div>

              <div className="pt-1 flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full sm:w-auto px-6"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </motion.section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ContactPage;