import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState('idle'); // idle, submitting, success, error
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address";
    }

    if (!formData.subject.trim()) tempErrors.subject = "Subject is required";
    if (!formData.message.trim()) tempErrors.message = "Message is required";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear validation error when typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setStatus('submitting');

    try {
      // Simulate form submission API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Success triggers confetti!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#8b5cf6', '#00f2fe', '#00ff87']
      });

      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Reset form status back to idle after 5 seconds
      setTimeout(() => setStatus('idle'), 5000);

    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  const contactDetails = [
    {
      icon: <Mail className="w-6 h-6 text-primary-400" />,
      title: "Email Me",
      value: "akash_cs20@gla.ac.in",
      link: "mailto:akash_cs20@gla.ac.in"
    },
    {
      icon: <Phone className="w-6 h-6 text-secondary-500" />,
      title: "Call Me",
      value: "+91 8573686669",
      link: "tel:+918573686669"
    },
    {
      icon: <MapPin className="w-6 h-6 text-accent-500" />,
      title: "Address",
      value: "Ghazipur, Uttar Pradesh, India",
      link: "https://maps.google.com/?q=Ghazipur,UttarPradesh"
    }
  ];

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-white/[0.01] grid-bg">
      {/* Background glow */}
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-primary-950/10 blur-[130px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4"
          >
            Get In <span className="bg-gradient-to-r from-primary-400 to-secondary-500 bg-clip-text text-transparent">Touch</span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 48 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Contact details */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between gap-6"
          >
            <div className="glassmorphism p-8 rounded-3xl border border-white/5 space-y-6 flex-grow">
              <h3 className="text-2xl font-bold text-white tracking-wide mb-2">
                Let's discuss something great!
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                I am actively seeking internship opportunities, freelance contracts, or collaborate on open source. Drop a line and let's get building!
              </p>

              <div className="space-y-6">
                {contactDetails.map((detail, idx) => (
                  <a
                    key={idx}
                    href={detail.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-primary-500/25 transition-all group"
                  >
                    <div className="p-3 bg-white/5 rounded-xl group-hover:bg-primary-950/20 transition-all">
                      {detail.icon}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest">{detail.title}</p>
                      <p className="text-sm font-semibold text-white group-hover:text-primary-300 transition-colors">{detail.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="glow-card glassmorphism p-8 rounded-3xl border border-white/5">
              {status === 'success' ? (
                <motion.div 
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="py-12 flex flex-col items-center justify-center text-center space-y-4"
                >
                  <CheckCircle2 className="w-16 h-16 text-accent-500 animate-bounce" />
                  <h3 className="text-2xl font-bold text-white">Message Sent!</h3>
                  <p className="text-gray-400 max-w-sm">
                    Thank you for reaching out, Akash will get back to you as soon as possible.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-xs font-bold text-gray-400 uppercase tracking-wider">Your Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl bg-[#030014]/60 border text-white text-sm focus:outline-none focus:ring-1 transition-all ${
                          errors.name 
                            ? 'border-red-500/50 focus:border-red-500/80 focus:ring-red-500/30' 
                            : 'border-white/5 focus:border-primary-500/80 focus:ring-primary-500/30'
                        }`}
                        placeholder="John Doe"
                      />
                      {errors.name && (
                        <p className="text-xs text-red-400 flex items-center gap-1.5 pt-0.5">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-bold text-gray-400 uppercase tracking-wider">Email Address</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl bg-[#030014]/60 border text-white text-sm focus:outline-none focus:ring-1 transition-all ${
                          errors.email 
                            ? 'border-red-500/50 focus:border-red-500/80 focus:ring-red-500/30' 
                            : 'border-white/5 focus:border-primary-500/80 focus:ring-primary-500/30'
                        }`}
                        placeholder="john@example.com"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-400 flex items-center gap-1.5 pt-0.5">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <label htmlFor="subject" className="text-xs font-bold text-gray-400 uppercase tracking-wider">Subject</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl bg-[#030014]/60 border text-white text-sm focus:outline-none focus:ring-1 transition-all ${
                        errors.subject 
                          ? 'border-red-500/50 focus:border-red-500/80 focus:ring-red-500/30' 
                          : 'border-white/5 focus:border-primary-500/80 focus:ring-primary-500/30'
                      }`}
                      placeholder="Let's build a new application"
                    />
                    {errors.subject && (
                      <p className="text-xs text-red-400 flex items-center gap-1.5 pt-0.5">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-xs font-bold text-gray-400 uppercase tracking-wider">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl bg-[#030014]/60 border text-white text-sm focus:outline-none focus:ring-1 transition-all resize-none ${
                        errors.message 
                          ? 'border-red-500/50 focus:border-red-500/80 focus:ring-red-500/30' 
                          : 'border-white/5 focus:border-primary-500/80 focus:ring-primary-500/30'
                      }`}
                      placeholder="Enter your message details here..."
                    ></textarea>
                    {errors.message && (
                      <p className="text-xs text-red-400 flex items-center gap-1.5 pt-0.5">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-500 hover:to-secondary-500 text-white text-sm font-bold transition-all duration-300 shadow-lg shadow-primary-950/20 disabled:opacity-50"
                  >
                    {status === 'submitting' ? (
                      <>
                        <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin"></div>
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
