'use client';

import { useState, useEffect } from 'react';
import { MessageCircle, Send, Mail, Clock, ArrowLeft, HelpCircle, AlertCircle, CheckCircle, User, FileText } from 'lucide-react';
import Link from 'next/link';

export default function ContactPage() {
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    orderNumber: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setSubmitting(false);
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', orderNumber: '', message: '' });
  };

  const contactMethods = [
    {
      icon: MessageCircle,
      name: 'Discord',
      description: 'Join our community server',
      action: 'Join Server',
      link: '#',
      color: '#7289da',
      available: '24/7 Community Support',
      recommended: true
    },
    {
      icon: Mail,
      name: 'Email',
      description: 'For formal inquiries',
      action: 'Send Email',
      link: 'mailto:bitterfamy@gmail.com',
      color: '#e63946',
      available: 'Response within 24 hours',
      recommended: false
    },
    {
      icon: Send,
      name: 'Messenger',
      description: 'Facebook Messenger support',
      action: 'Message Us',
      link: '#',
      color: '#0084ff',
      available: 'Response within 1-2 hours',
      recommended: false
    }
  ];

  const quickHelp = [
    { icon: HelpCircle, title: 'Check FAQ', desc: 'Find quick answers', href: '/faq' },
    { icon: FileText, title: 'Terms of Service', desc: 'Read our policies', href: '/terms' },
    { icon: User, title: 'My Orders', desc: 'Track your orders', href: '/orders' },
  ];

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <div className="max-w-5xl mx-auto px-4 py-12">
        {/* Header */}
        <div className={`text-center mb-8 md:mb-10 ${mounted ? 'animate-fade-in-down' : 'opacity-0'}`}>
          <Link href="/" className="inline-flex items-center text-[#808080] hover:text-[#e63946] transition-colors mb-4 md:mb-6 text-sm md:text-base">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          <h1 className="zzz-title text-2xl sm:text-3xl md:text-4xl mb-3 md:mb-4">CONTACT <span className="text-[#e63946]">US</span></h1>
          <p className="text-[#808080] text-sm md:text-lg max-w-xl mx-auto px-2">
            Have a question or need assistance? We're here to help 24/7. Choose your preferred method below.
          </p>
        </div>

        {/* Contact Methods */}
        <div className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-5 mb-8 md:mb-10 ${mounted ? 'animate-fade-in' : 'opacity-0'}`}>
          {contactMethods.map((method, index) => (
            <a
              key={method.name}
              href={method.link}
              className={`zzz-card p-4 md:p-6 group hover-lift text-center relative overflow-hidden ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
              style={{ animationDelay: `${0.1 + index * 0.1}s` }}
            >
              {method.recommended && (
                <div className="absolute top-2 right-2 md:top-3 md:right-3 px-2 py-1 bg-[#c8e600] text-black text-[10px] md:text-xs font-bold rounded-lg">
                  RECOMMENDED
                </div>
              )}
              <div 
                className="w-12 h-12 md:w-16 md:h-16 mx-auto rounded-xl md:rounded-2xl flex items-center justify-center mb-3 md:mb-4 transition-transform group-hover:scale-110"
                style={{ background: `${method.color}20`, border: `2px solid ${method.color}` }}
              >
                <method.icon className="w-6 h-6 md:w-8 md:h-8" style={{ color: method.color }} />
              </div>
              <h3 className="text-white text-lg md:text-xl font-bold mb-1 md:mb-2 group-hover:text-[#e63946] transition-colors">
                {method.name}
              </h3>
              <p className="text-[#808080] text-xs md:text-sm mb-3 md:mb-4">{method.description}</p>
              <div className="flex items-center justify-center gap-2 text-[10px] md:text-xs text-[#c8e600] mb-3 md:mb-4">
                <Clock className="w-3 h-3" />
                {method.available}
              </div>
              <span 
                className="inline-block px-3 md:px-4 py-1.5 md:py-2 rounded-xl text-xs md:text-sm font-bold transition-all"
                style={{ background: `${method.color}20`, color: method.color }}
              >
                {method.action}
              </span>
            </a>
          ))}
        </div>

        {/* Quick Help Links */}
        <div className={`grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 mb-8 md:mb-10 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
          {quickHelp.map((item, i) => (
            <Link
              key={i}
              href={item.href}
              className="zzz-card p-3 md:p-4 flex items-center gap-3 md:gap-4 hover-lift group"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 bg-[#2d2d2d] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#e63946]/20 transition-colors">
                <item.icon className="w-4 h-4 md:w-5 md:h-5 text-[#808080] group-hover:text-[#e63946] transition-colors" />
              </div>
              <div className="min-w-0">
                <h4 className="text-white text-sm md:text-base font-bold group-hover:text-[#e63946] transition-colors">{item.title}</h4>
                <p className="text-[#808080] text-xs md:text-sm truncate">{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Contact Form */}
        <div className={`zzz-card p-4 md:p-8 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
          <h2 className="text-white text-xl md:text-2xl font-bold mb-2">Send us a Message</h2>
          <p className="text-[#808080] text-sm md:text-base mb-4 md:mb-6">
            Fill out the form below and we'll get back to you as soon as possible.
          </p>

          {submitted ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-[#c8e600]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-[#c8e600]" />
              </div>
              <h3 className="text-white text-xl font-bold mb-2">Message Sent!</h3>
              <p className="text-[#808080] mb-6">
                Thank you for contacting us. We'll respond within 24 hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="zzz-btn zzz-btn-secondary"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="zzz-input-group">
                  <label className="zzz-label">Your Name *</label>
                  <input
                    type="text"
                    className="zzz-input"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div className="zzz-input-group">
                  <label className="zzz-label">Email Address *</label>
                  <input
                    type="email"
                    className="zzz-input"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="zzz-input-group">
                  <label className="zzz-label">Subject *</label>
                  <select
                    className="zzz-input"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="order">Order Issue</option>
                    <option value="payment">Payment Problem</option>
                    <option value="delivery">Delivery Issue</option>
                    <option value="refund">Refund Request</option>
                    <option value="account">Account Help</option>
                    <option value="suggestion">Suggestion</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="zzz-input-group">
                  <label className="zzz-label">Order Number (if applicable)</label>
                  <input
                    type="text"
                    className="zzz-input"
                    placeholder="e.g., ORD-123456"
                    value={formData.orderNumber}
                    onChange={(e) => setFormData({ ...formData, orderNumber: e.target.value })}
                  />
                </div>
              </div>

              <div className="zzz-input-group">
                <label className="zzz-label">Message *</label>
                <textarea
                  className="zzz-input min-h-[150px] resize-y"
                  placeholder="Describe your issue or question in detail..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                />
              </div>

              <div className="flex items-start gap-3 p-4 bg-[#1a1a1a] rounded-xl border border-[#404040]">
                <AlertCircle className="w-5 h-5 text-[#c8e600] flex-shrink-0 mt-0.5" />
                <p className="text-[#808080] text-sm">
                  For faster resolution, please include your order number and any relevant details. 
                  Our support team typically responds within 24 hours.
                </p>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="zzz-btn zzz-btn-primary w-full hover-lift"
              >
                {submitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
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

        {/* Info Cards */}
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 mt-8 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.5s' }}>
          <div className="zzz-card p-4 md:p-6">
            <h3 className="text-[#e63946] font-bold text-base md:text-lg mb-3 flex items-center gap-2">
              <Clock className="w-5 h-5 flex-shrink-0" />
              Support Hours
            </h3>
            <p className="text-[#b0b0b0] text-sm md:text-base mb-4">
              Our support team is available around the clock. While we aim to respond as quickly as possible, 
              response times may vary during peak hours.
            </p>
            <div className="space-y-2 text-xs md:text-sm">
              <div className="flex justify-between gap-2">
                <span className="text-[#808080]">Discord/Messenger:</span>
                <span className="text-[#c8e600]">Within 1-2 hours</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#808080]">Email/Form:</span>
                <span className="text-[#c8e600]">Within 24 hours</span>
              </div>
            </div>
          </div>
          <div className="zzz-card p-4 md:p-6">
            <h3 className="text-[#e63946] font-bold text-base md:text-lg mb-3 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 flex-shrink-0" />
              Before Contacting Us
            </h3>
            <p className="text-[#b0b0b0] text-sm md:text-base mb-4">
              To help us resolve your issue faster, please have the following ready:
            </p>
            <ul className="space-y-2 text-xs md:text-sm text-[#b0b0b0]">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#c8e600] flex-shrink-0" />
                Your order number (if applicable)
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#c8e600] flex-shrink-0" />
                Account email address
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#c8e600] flex-shrink-0" />
                Screenshots of any errors
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
