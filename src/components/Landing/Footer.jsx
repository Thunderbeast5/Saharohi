import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa';
import { FiMail, FiSend } from 'react-icons/fi';
import emailjs from '@emailjs/browser';
import logo from '../../assets/logos/Dancers-White.svg';

const Footer = ({ reveal = false }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setSubmissionStatus({
        type: 'error',
        message: 'Please complete all fields before sending.',
      });
      return;
    }

    const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY } = import.meta.env;

    if (!VITE_EMAILJS_SERVICE_ID || !VITE_EMAILJS_TEMPLATE_ID || !VITE_EMAILJS_PUBLIC_KEY) {
      setSubmissionStatus({
        type: 'error',
        message: 'The contact form is not configured yet. Please email us directly.',
      });
      return;
    }

    setIsSubmitting(true);
    setSubmissionStatus(null);

    try {
      await emailjs.send(
        VITE_EMAILJS_SERVICE_ID,
        VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: name,
          from_email: email,
          reply_to: email,
          subject: `New contact message from ${name}`,
          message,
        },
        { publicKey: VITE_EMAILJS_PUBLIC_KEY }
      );

      setSubmissionStatus({
        type: 'success',
        message: 'Thanks! Your message has been sent.',
      });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Unable to send contact form message:', error);
      setSubmissionStatus({
        type: 'error',
        message: 'We could not send your message. Please try again or email us directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer
      id="contact"
      className={
        reveal
          ? 'sticky bottom-0 z-0 w-full scroll-mt-20 bg-[#6E310E] -mt-8 sm:-mt-10 md:-mt-12 pt-20 sm:pt-24 md:pt-28 pb-6 sm:pb-8 px-4 sm:px-6 md:px-12 text-[#FAF4EE] overflow-hidden'
          : 'relative w-full bg-[#6E310E] rounded-t-2xl sm:rounded-t-3xl md:rounded-t-[3rem] pt-12 sm:pt-16 pb-6 sm:pb-8 px-4 sm:px-6 md:px-12 text-[#FAF4EE] overflow-hidden'
      }
    >
      {/* Warm ambient glow */}
      <div className="absolute top-0 right-0 w-[300px] sm:w-[400px] md:w-[500px] h-[300px] sm:h-[400px] md:h-[500px] bg-[#C87A54] opacity-20 blur-[90px] md:blur-[120px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/3" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 mb-7 sm:mb-8 items-start">
          {/* Brand Column */}
          <div className="sm:col-span-1 lg:col-span-4 flex flex-col items-start">
            <div className="flex items-center gap-2.5 sm:gap-3 mb-3 sm:mb-4 cursor-pointer">
              <img
                src={logo}
                alt="saharohi emblem"
                className="h-11 sm:h-14 w-auto object-contain opacity-100"
              />
              <span className="text-xl sm:text-2xl tracking-wide text-white font-normal">
                sah<strong className="font-bold">Arohi</strong>
              </span>
            </div>
            <p className="text-[#FAF4EE]/90 text-sm leading-relaxed mb-4 sm:mb-5 max-w-sm">
              An AI-powered digital ecosystem empowering women to turn their passions into sustainable, scalable enterprises.
            </p>

            <div className="flex items-center gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-[#FAF4EE] hover:bg-white hover:text-[#6E310E] hover:border-transparent transition-all duration-300 hover:-translate-y-1"
              >
                <FaInstagram className="text-base" />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-[#FAF4EE] hover:bg-white hover:text-[#6E310E] hover:border-transparent transition-all duration-300 hover:-translate-y-1"
              >
                <FaLinkedinIn className="text-base" />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-[#FAF4EE] hover:bg-white hover:text-[#6E310E] hover:border-transparent transition-all duration-300 hover:-translate-y-1"
              >
                <FaTwitter className="text-base" />
              </a>
            </div>
          </div>

          {/* Platform Links Column */}
          <div className="sm:col-span-1 lg:col-span-2">
            <h4 className="font-playfair italic text-lg sm:text-xl text-[#FAF4EE] mb-3 sm:mb-4 tracking-wide">
              Platform
            </h4>
            <ul className="flex flex-wrap sm:flex-col gap-x-5 gap-y-2.5 sm:space-y-3 sm:gap-0 text-sm text-[#FAF4EE]/80">
              <li>
                <Link
                  to="/#about"
                  className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/#what-we-offer"
                  className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  to="/#upcoming"
                  className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300"
                >
                  Upcoming
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="sm:col-span-2 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h4 className="font-playfair italic text-lg sm:text-xl text-[#FAF4EE] tracking-wide">
                Contact
              </h4>
              <a
                href="mailto:saharohi.in@gmail.com"
                className="flex items-center gap-2 text-xs sm:text-sm text-[#FAF4EE]/90 hover:text-white transition-colors group"
              >
                <FiMail className="text-base text-[#FAF4EE] shrink-0" />
                <span>saharohi.in@gmail.com</span>
              </a>
            </div>

            <form onSubmit={handleSubmit} className="space-y-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className="w-full px-3.5 py-2 rounded-xl bg-white/10 border border-white/20 text-sm text-white placeholder-[#FAF4EE]/60 focus:outline-none focus:border-white/50 focus:bg-white/15 transition-all"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  required
                  className="w-full px-3.5 py-2 rounded-xl bg-white/10 border border-white/20 text-sm text-white placeholder-[#FAF4EE]/60 focus:outline-none focus:border-white/50 focus:bg-white/15 transition-all"
                />
              </div>

              <textarea
                name="message"
                rows="2"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                required
                className="w-full px-3.5 py-2 rounded-xl bg-white/10 border border-white/20 text-sm text-white placeholder-[#FAF4EE]/60 focus:outline-none focus:border-white/50 focus:bg-white/15 transition-all resize-none"
              />

              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3 pt-0.5">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:py-2 rounded-xl bg-[#FAF4EE] text-[#6E310E] text-sm font-semibold hover:bg-white disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300 shadow-sm cursor-pointer"
                >
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  {!isSubmitting && <FiSend className="text-sm" />}
                </button>

                {submissionStatus && (
                  <span
                    role="status"
                    aria-live="polite"
                    className={`text-xs ${
                      submissionStatus.type === 'error' ? 'text-red-200' : 'text-[#FAF4EE]/90'
                    }`}
                  >
                    {submissionStatus.message}
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>

        <div className="pt-4 sm:pt-5 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs text-[#FAF4EE]/75 text-center sm:text-left">
          <p>© 2026 sahArohi. All rights reserved.</p>
          <div className="flex gap-5 sm:gap-6">
            <a href="#" className="hover:text-white hover:underline transition-all">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white hover:underline transition-all">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;