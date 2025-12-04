'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { Shield, ArrowLeft, ChevronRight, Lock, Eye, Database, Users, Bell, Globe } from 'lucide-react';
import Link from 'next/link';

const sections = [
  { id: 'overview', title: '1. Overview' },
  { id: 'collection', title: '2. Information We Collect' },
  { id: 'usage', title: '3. How We Use Information' },
  { id: 'security', title: '4. Data Security' },
  { id: 'sharing', title: '5. Information Sharing' },
  { id: 'cookies', title: '6. Cookies & Tracking' },
  { id: 'rights', title: '7. Your Rights' },
  { id: 'retention', title: '8. Data Retention' },
  { id: 'children', title: '9. Children\'s Privacy' },
  { id: 'international', title: '10. International Transfers' },
  { id: 'changes', title: '11. Policy Changes' },
  { id: 'contact', title: '12. Contact Us' },
];

export default function PrivacyPage() {
  const [mounted, setMounted] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');
  const [isScrolling, setIsScrolling] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    setMounted(true);

    // Setup Intersection Observer for section tracking
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    };

    observerRef.current = new IntersectionObserver((entries) => {
      if (isScrolling) return;
      
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    // Observe all sections
    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element && observerRef.current) {
        observerRef.current.observe(element);
      }
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [isScrolling]);

  const scrollToSection = useCallback((id: string) => {
    setIsScrolling(true);
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      // Reset scrolling flag after animation completes
      setTimeout(() => setIsScrolling(false), 1000);
    }
  }, []);

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto px-3 md:px-4 py-8 md:py-12">
        {/* Header */}
        <div className={`mb-6 md:mb-8 ${mounted ? 'animate-fade-in-down' : 'opacity-0'}`}>
          <Link href="/" className="inline-flex items-center text-[#808080] hover:text-[#e63946] transition-colors mb-4 md:mb-6 text-sm md:text-base">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          <div className="flex items-center gap-3 md:gap-4 mb-4">
            <div className="w-10 h-10 md:w-14 md:h-14 bg-[#c8e600]/20 border-2 border-[#c8e600] rounded-xl md:rounded-2xl flex items-center justify-center flex-shrink-0">
              <Shield className="w-5 h-5 md:w-7 md:h-7 text-[#c8e600]" />
            </div>
            <div>
              <h1 className="zzz-title text-xl sm:text-2xl md:text-3xl">PRIVACY <span className="text-[#e63946]">POLICY</span></h1>
              <p className="text-[#808080] text-xs md:text-sm">Last updated: December 1, 2024</p>
            </div>
          </div>
        </div>

        {/* Privacy Highlights */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 mb-6 md:mb-8 ${mounted ? 'animate-fade-in' : 'opacity-0'}`}>
          {[
            { icon: Lock, title: 'Encrypted', desc: 'All data encrypted', color: '#c8e600' },
            { icon: Eye, title: 'No Selling', desc: 'Never sold to third parties', color: '#e63946' },
            { icon: Database, title: 'Minimal Data', desc: 'Only essential info', color: '#ff6b35' },
            { icon: Users, title: 'Your Control', desc: 'Delete anytime', color: '#7289da' },
          ].map((item, i) => (
            <div key={i} className="zzz-card p-3 md:p-4 text-center">
              <item.icon className="w-6 h-6 md:w-8 md:h-8 mx-auto mb-1 md:mb-2" style={{ color: item.color }} />
              <h3 className="text-white font-bold text-xs md:text-sm">{item.title}</h3>
              <p className="text-[#808080] text-[10px] md:text-xs">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-4 md:gap-8">
          {/* Table of Contents - Sidebar */}
          <div className={`lg:w-64 flex-shrink-0 ${mounted ? 'animate-fade-in-left' : 'opacity-0'}`}>
            <div className="zzz-card p-3 md:p-4 lg:sticky lg:top-24">
              <h3 className="text-[#c8e600] font-bold mb-2 md:mb-3 text-xs md:text-sm uppercase tracking-wider">Contents</h3>
              <nav className="flex flex-wrap lg:flex-col gap-1 lg:space-y-1">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`text-left px-2 md:px-3 py-1.5 md:py-2 rounded-lg text-xs md:text-sm transition-all duration-200 flex items-center gap-1 md:gap-2 ${
                      activeSection === section.id
                        ? 'bg-[#c8e600]/20 text-[#c8e600]'
                        : 'text-[#808080] hover:text-white hover:bg-[#2d2d2d]'
                    }`}
                  >
                    <ChevronRight className={`w-3 h-3 flex-shrink-0 transition-transform ${activeSection === section.id ? 'rotate-90' : ''}`} />
                    <span className="truncate text-[10px] sm:text-xs lg:text-sm">{section.title}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Content */}
          <div className={`flex-1 min-w-0 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <div className="zzz-card p-4 md:p-8">
              <div className="prose prose-invert max-w-none space-y-6 md:space-y-8">

                <section id="overview" className="scroll-mt-24">
                  <h2 className="text-[#e63946] text-lg md:text-xl font-bold mb-2 md:mb-3">1. Overview</h2>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed mb-3">
                    SweetFamy ("we," "us," or "our") is committed to protecting your privacy. This Privacy Policy 
                    explains how we collect, use, disclose, and safeguard your information when you visit our 
                    website and use our services.
                  </p>
                  <p className="text-[#b0b0b0] leading-relaxed">
                    By using our Service, you consent to the data practices described in this policy. If you do 
                    not agree with this policy, please do not access or use our Service.
                  </p>
                </section>

                <section id="collection" className="scroll-mt-24">
                  <h2 className="text-[#e63946] text-lg md:text-xl font-bold mb-2 md:mb-3">2. Information We Collect</h2>
                  
                  <h3 className="text-white font-bold mt-3 md:mt-4 mb-2 text-sm md:text-base">Information You Provide</h3>
                  <ul className="list-disc list-inside text-[#b0b0b0] text-sm md:text-base space-y-1 md:space-y-2 ml-2 md:ml-4">
                    <li><strong>Account Information:</strong> Username, email address, and password when you register</li>
                    <li><strong>Transaction Data:</strong> Purchase history, payment information, and wallet transactions</li>
                    <li><strong>Communication Data:</strong> Support tickets, messages, and correspondence with us</li>
                    <li><strong>Delivery Information:</strong> Game IDs, usernames, or other details needed for delivery</li>
                  </ul>

                  <h3 className="text-white font-bold mt-3 md:mt-4 mb-2 text-sm md:text-base">Information Automatically Collected</h3>
                  <ul className="list-disc list-inside text-[#b0b0b0] text-sm md:text-base space-y-1 md:space-y-2 ml-2 md:ml-4">
                    <li><strong>Device Information:</strong> IP address, browser type, operating system</li>
                    <li><strong>Usage Data:</strong> Pages visited, time spent, referral sources</li>
                    <li><strong>Cookies:</strong> Session identifiers and preferences</li>
                  </ul>
                </section>

                <section id="usage" className="scroll-mt-24">
                  <h2 className="text-[#e63946] text-lg md:text-xl font-bold mb-2 md:mb-3">3. How We Use Your Information</h2>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed mb-3">
                    We use the information we collect for the following purposes:
                  </p>
                  <ul className="list-disc list-inside text-[#b0b0b0] text-sm md:text-base space-y-1 md:space-y-2 ml-2 md:ml-4">
                    <li>Process transactions and deliver purchased products/services</li>
                    <li>Maintain and manage your account</li>
                    <li>Communicate with you about orders, updates, and promotions</li>
                    <li>Improve and optimize our website and services</li>
                    <li>Detect, prevent, and address fraud and security issues</li>
                    <li>Comply with legal obligations</li>
                    <li>Respond to customer support inquiries</li>
                  </ul>
                </section>

                <section id="security" className="scroll-mt-24">
                  <h2 className="text-[#e63946] text-lg md:text-xl font-bold mb-2 md:mb-3">4. Data Security</h2>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed mb-3">
                    We implement comprehensive security measures to protect your personal information:
                  </p>
                  <ul className="list-disc list-inside text-[#b0b0b0] text-sm md:text-base space-y-1 md:space-y-2 ml-2 md:ml-4">
                    <li><strong>Encryption:</strong> All passwords are hashed using bcrypt; data transmitted via HTTPS/TLS</li>
                    <li><strong>Payment Security:</strong> We never store complete payment card details on our servers</li>
                    <li><strong>Access Control:</strong> Strict access controls limit who can access your data</li>
                    <li><strong>Monitoring:</strong> Systems are monitored for suspicious activity</li>
                  </ul>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed mt-3">
                    While we strive to protect your information, no method of transmission over the Internet is 
                    100% secure. We cannot guarantee absolute security.
                  </p>
                </section>

                <section id="sharing" className="scroll-mt-24">
                  <h2 className="text-[#e63946] text-lg md:text-xl font-bold mb-2 md:mb-3">5. Information Sharing</h2>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed mb-3">
                    <strong>We do not sell or rent your personal information to third parties.</strong>
                  </p>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed mb-3">
                    We may share information only in these circumstances:
                  </p>
                  <ul className="list-disc list-inside text-[#b0b0b0] text-sm md:text-base space-y-1 md:space-y-2 ml-2 md:ml-4">
                    <li><strong>Payment Processors:</strong> To process your transactions securely</li>
                    <li><strong>Service Providers:</strong> Who assist in operating our business (under strict confidentiality)</li>
                    <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
                    <li><strong>Business Transfers:</strong> In connection with any merger or acquisition (with notice)</li>
                  </ul>
                </section>

                <section id="cookies" className="scroll-mt-24">
                  <h2 className="text-[#e63946] text-lg md:text-xl font-bold mb-2 md:mb-3">6. Cookies & Tracking Technologies</h2>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed mb-3">
                    We use cookies and similar technologies for:
                  </p>
                  <ul className="list-disc list-inside text-[#b0b0b0] text-sm md:text-base space-y-1 md:space-y-2 ml-2 md:ml-4">
                    <li><strong>Essential Cookies:</strong> Required for basic site functionality and security</li>
                    <li><strong>Session Cookies:</strong> To maintain your login session</li>
                    <li><strong>Preference Cookies:</strong> To remember your settings and preferences</li>
                    <li><strong>Analytics Cookies:</strong> To understand how visitors use our site</li>
                  </ul>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed mt-3">
                    You can control cookies through your browser settings. Disabling cookies may affect site functionality.
                  </p>
                </section>

                <section id="rights" className="scroll-mt-24">
                  <h2 className="text-[#e63946] text-lg md:text-xl font-bold mb-2 md:mb-3">7. Your Rights</h2>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed mb-3">
                    You have the following rights regarding your personal data:
                  </p>
                  <ul className="list-disc list-inside text-[#b0b0b0] text-sm md:text-base space-y-1 md:space-y-2 ml-2 md:ml-4">
                    <li><strong>Access:</strong> Request a copy of your personal information</li>
                    <li><strong>Correction:</strong> Request correction of inaccurate data</li>
                    <li><strong>Deletion:</strong> Request deletion of your account and associated data</li>
                    <li><strong>Portability:</strong> Request your data in a portable format</li>
                    <li><strong>Opt-out:</strong> Unsubscribe from marketing communications</li>
                  </ul>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed mt-3">
                    To exercise these rights, please contact our support team. We will respond within 30 days.
                  </p>
                </section>

                <section id="retention" className="scroll-mt-24">
                  <h2 className="text-[#e63946] text-lg md:text-xl font-bold mb-2 md:mb-3">8. Data Retention</h2>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed mb-3">
                    We retain your information for as long as:
                  </p>
                  <ul className="list-disc list-inside text-[#b0b0b0] text-sm md:text-base space-y-1 md:space-y-2 ml-2 md:ml-4">
                    <li>Your account remains active</li>
                    <li>Needed to provide our services</li>
                    <li>Required to comply with legal obligations</li>
                    <li>Necessary for legitimate business purposes</li>
                  </ul>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed mt-3">
                    Upon account deletion, we will delete or anonymize your personal data within 30 days, 
                    except where retention is required by law.
                  </p>
                </section>

                <section id="children" className="scroll-mt-24">
                  <h2 className="text-[#e63946] text-lg md:text-xl font-bold mb-2 md:mb-3">9. Children's Privacy</h2>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed">
                    Our Service is not intended for children under 18 years of age. We do not knowingly collect 
                    personal information from children. If you believe we have collected data from a child, 
                    please contact us immediately and we will take steps to delete such information.
                  </p>
                </section>

                <section id="international" className="scroll-mt-24">
                  <h2 className="text-[#e63946] text-lg md:text-xl font-bold mb-2 md:mb-3">10. International Data Transfers</h2>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed">
                    Your information may be transferred to and processed in countries other than your own. 
                    These countries may have different data protection laws. By using our Service, you consent 
                    to the transfer of information to countries outside your country of residence.
                  </p>
                </section>

                <section id="changes" className="scroll-mt-24">
                  <h2 className="text-[#e63946] text-lg md:text-xl font-bold mb-2 md:mb-3">11. Changes to This Policy</h2>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed">
                    We may update this Privacy Policy from time to time. We will notify you of material changes 
                    by posting the new policy on this page and updating the "Last updated" date. We encourage 
                    you to review this policy periodically.
                  </p>
                </section>

                <section id="contact" className="scroll-mt-24">
                  <h2 className="text-[#e63946] text-lg md:text-xl font-bold mb-2 md:mb-3">12. Contact Us</h2>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed mb-4">
                    If you have questions about this Privacy Policy or our data practices, please contact us:
                  </p>
                  <div className="flex flex-wrap gap-3 md:gap-4">
                    <Link href="/contact" className="zzz-btn zzz-btn-primary text-xs md:text-sm">
                      Contact Support
                    </Link>
                    <Link href="/faq" className="zzz-btn zzz-btn-secondary text-xs md:text-sm">
                      View FAQ
                    </Link>
                  </div>
                </section>

              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
