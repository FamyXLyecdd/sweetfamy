'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { FileText, ArrowLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';

const sections = [
  { id: 'acceptance', title: '1. Acceptance of Terms' },
  { id: 'description', title: '2. Services Description' },
  { id: 'accounts', title: '3. User Accounts' },
  { id: 'payments', title: '4. Payment Terms' },
  { id: 'refunds', title: '5. Refund Policy' },
  { id: 'delivery', title: '6. Digital Delivery' },
  { id: 'prohibited', title: '7. Prohibited Activities' },
  { id: 'intellectual', title: '8. Intellectual Property' },
  { id: 'liability', title: '9. Limitation of Liability' },
  { id: 'indemnification', title: '10. Indemnification' },
  { id: 'termination', title: '11. Termination' },
  { id: 'changes', title: '12. Changes to Terms' },
  { id: 'governing', title: '13. Governing Law' },
  { id: 'contact', title: '14. Contact Information' },
];

export default function TermsPage() {
  const [mounted, setMounted] = useState(false);
  const [activeSection, setActiveSection] = useState('acceptance');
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
            <div className="w-10 h-10 md:w-14 md:h-14 bg-[#e63946]/20 border-2 border-[#e63946] rounded-xl md:rounded-2xl flex items-center justify-center flex-shrink-0">
              <FileText className="w-5 h-5 md:w-7 md:h-7 text-[#e63946]" />
            </div>
            <div>
              <h1 className="zzz-title text-xl sm:text-2xl md:text-3xl">TERMS OF <span className="text-[#e63946]">SERVICE</span></h1>
              <p className="text-[#808080] text-xs md:text-sm">Last updated: December 1, 2024</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 md:gap-8">
          {/* Table of Contents - Sidebar */}
          <div className={`lg:w-64 flex-shrink-0 ${mounted ? 'animate-fade-in-left' : 'opacity-0'}`}>
            <div className="zzz-card p-3 md:p-4 lg:sticky lg:top-24">
              <h3 className="text-[#e63946] font-bold mb-2 md:mb-3 text-xs md:text-sm uppercase tracking-wider">Contents</h3>
              <nav className="flex flex-wrap lg:flex-col gap-1 lg:space-y-1">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`text-left px-2 md:px-3 py-1.5 md:py-2 rounded-lg text-xs md:text-sm transition-all duration-200 flex items-center gap-1 md:gap-2 ${
                      activeSection === section.id
                        ? 'bg-[#e63946]/20 text-[#e63946]'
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
                
                <section id="acceptance" className="scroll-mt-24">
                  <h2 className="text-[#e63946] text-lg md:text-xl font-bold mb-2 md:mb-3">1. Acceptance of Terms</h2>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed mb-3">
                    By accessing, browsing, or using SweetFamy ("the Service," "the Platform," "we," "us," or "our"), 
                    you acknowledge that you have read, understood, and agree to be bound by these Terms of Service 
                    and all applicable laws and regulations.
                  </p>
                  <p className="text-[#b0b0b0] leading-relaxed">
                    If you do not agree with any part of these terms, you must not use our Service. These terms apply 
                    to all visitors, users, and others who access or use the Service. By using this Service, you 
                    represent that you are at least 18 years of age or have parental consent.
                  </p>
                </section>

                <section id="description" className="scroll-mt-24">
                  <h2 className="text-[#e63946] text-lg md:text-xl font-bold mb-2 md:mb-3">2. Services Description</h2>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed mb-3">
                    SweetFamy is a digital marketplace that provides:
                  </p>
                  <ul className="list-disc list-inside text-[#b0b0b0] text-sm md:text-base space-y-1 md:space-y-2 ml-2 md:ml-4">
                    <li>Digital products including game items, in-game currency, and virtual goods</li>
                    <li>Premium accounts and subscription services</li>
                    <li>Social Media Marketing (SMM) services</li>
                    <li>Game boosting and leveling services</li>
                    <li>Other digital goods and services as listed on the platform</li>
                  </ul>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed mt-3">
                    We reserve the right to modify, suspend, or discontinue any aspect of our services at any time 
                    without prior notice.
                  </p>
                </section>

                <section id="accounts" className="scroll-mt-24">
                  <h2 className="text-[#e63946] text-lg md:text-xl font-bold mb-2 md:mb-3">3. User Accounts</h2>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed mb-3">
                    When you create an account with us, you must provide accurate, complete, and current information. 
                    Failure to do so constitutes a breach of the Terms.
                  </p>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed mb-3">
                    You are responsible for:
                  </p>
                  <ul className="list-disc list-inside text-[#b0b0b0] text-sm md:text-base space-y-1 md:space-y-2 ml-2 md:ml-4">
                    <li>Safeguarding the password used to access the Service</li>
                    <li>All activities that occur under your account</li>
                    <li>Notifying us immediately of any unauthorized access</li>
                    <li>Ensuring your account information is up to date</li>
                  </ul>
                  <p className="text-[#b0b0b0] leading-relaxed mt-3">
                    We reserve the right to refuse service, terminate accounts, or cancel orders at our sole discretion.
                  </p>
                </section>

                <section id="payments" className="scroll-mt-24">
                  <h2 className="text-[#e63946] text-lg md:text-xl font-bold mb-2 md:mb-3">4. Payment Terms</h2>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed mb-3">
                    All payments are processed securely through our platform. By making a purchase, you agree that:
                  </p>
                  <ul className="list-disc list-inside text-[#b0b0b0] text-sm md:text-base space-y-1 md:space-y-2 ml-2 md:ml-4">
                    <li>You are authorized to use the payment method provided</li>
                    <li>All payment information you provide is accurate</li>
                    <li>You will pay the full amount for your order including any applicable fees</li>
                    <li>Prices are subject to change without notice</li>
                  </ul>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed mt-3">
                    Deposits to your wallet balance are non-refundable except in cases where we cannot fulfill 
                    your order. Chargebacks or payment disputes are strictly prohibited and will result in 
                    immediate account termination.
                  </p>
                </section>

                <section id="refunds" className="scroll-mt-24">
                  <h2 className="text-[#e63946] text-lg md:text-xl font-bold mb-2 md:mb-3">5. Refund Policy</h2>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed mb-3">
                    Due to the digital nature of our products:
                  </p>
                  <ul className="list-disc list-inside text-[#b0b0b0] text-sm md:text-base space-y-1 md:space-y-2 ml-2 md:ml-4">
                    <li>Delivered digital products are generally non-refundable</li>
                    <li>Refunds may be issued for undelivered orders</li>
                    <li>Refund requests must be submitted within 24 hours of purchase</li>
                    <li>Each refund request is reviewed on a case-by-case basis</li>
                    <li>Approved refunds will be credited to your wallet balance</li>
                  </ul>
                </section>

                <section id="delivery" className="scroll-mt-24">
                  <h2 className="text-[#e63946] text-lg md:text-xl font-bold mb-2 md:mb-3">6. Digital Delivery</h2>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed mb-3">
                    Most digital products are delivered instantly upon successful payment. For manual delivery 
                    services, delivery times vary based on the product type. We are not responsible for delays 
                    caused by factors beyond our control.
                  </p>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed">
                    You are responsible for providing accurate delivery information (email, game ID, username, etc.). 
                    Incorrect information may result in failed delivery without refund.
                  </p>
                </section>

                <section id="prohibited" className="scroll-mt-24">
                  <h2 className="text-[#e63946] text-lg md:text-xl font-bold mb-2 md:mb-3">7. Prohibited Activities</h2>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed mb-3">
                    The following activities are strictly prohibited:
                  </p>
                  <ul className="list-disc list-inside text-[#b0b0b0] text-sm md:text-base space-y-1 md:space-y-2 ml-2 md:ml-4">
                    <li>Attempting to exploit, hack, or compromise the platform's security</li>
                    <li>Using the service for any illegal purposes</li>
                    <li>Reselling products without authorization</li>
                    <li>Initiating chargebacks or payment fraud</li>
                    <li>Creating multiple accounts to abuse promotions</li>
                    <li>Harassing staff or other users</li>
                    <li>Any activity that disrupts the normal operation of the service</li>
                  </ul>
                </section>

                <section id="intellectual" className="scroll-mt-24">
                  <h2 className="text-[#e63946] text-lg md:text-xl font-bold mb-2 md:mb-3">8. Intellectual Property</h2>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed">
                    The Service and its original content, features, and functionality are owned by SweetFamy 
                    and are protected by international copyright, trademark, and other intellectual property laws. 
                    Third-party trademarks and products mentioned on this site belong to their respective owners.
                  </p>
                </section>

                <section id="liability" className="scroll-mt-24">
                  <h2 className="text-[#e63946] text-lg md:text-xl font-bold mb-2 md:mb-3">9. Limitation of Liability</h2>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed mb-3">
                    SweetFamy shall not be liable for any indirect, incidental, special, consequential, or 
                    punitive damages resulting from your use or inability to use the service. This includes 
                    but is not limited to:
                  </p>
                  <ul className="list-disc list-inside text-[#b0b0b0] text-sm md:text-base space-y-1 md:space-y-2 ml-2 md:ml-4">
                    <li>Loss of profits, data, or other intangible losses</li>
                    <li>Game account suspensions or bans</li>
                    <li>Third-party actions or claims</li>
                    <li>Service interruptions or downtime</li>
                  </ul>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed mt-3">
                    Our maximum liability is limited to the amount you paid for the specific service in question.
                  </p>
                </section>

                <section id="indemnification" className="scroll-mt-24">
                  <h2 className="text-[#e63946] text-lg md:text-xl font-bold mb-2 md:mb-3">10. Indemnification</h2>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed">
                    You agree to indemnify and hold harmless SweetFamy and its affiliates from any claims, 
                    damages, losses, or expenses arising out of your use of the service or violation of these 
                    Terms of Service.
                  </p>
                </section>

                <section id="termination" className="scroll-mt-24">
                  <h2 className="text-[#e63946] text-lg md:text-xl font-bold mb-2 md:mb-3">11. Termination</h2>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed">
                    We may terminate or suspend your account and access to the Service immediately, without 
                    prior notice, for any reason, including breach of these Terms. Upon termination, your right 
                    to use the Service will immediately cease. Wallet balances may be forfeited in cases of 
                    Terms violations.
                  </p>
                </section>

                <section id="changes" className="scroll-mt-24">
                  <h2 className="text-[#e63946] text-lg md:text-xl font-bold mb-2 md:mb-3">12. Changes to Terms</h2>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed">
                    We reserve the right to modify or replace these Terms at any time. Changes will be effective 
                    immediately upon posting to this page. It is your responsibility to review these Terms 
                    periodically. Continued use of the Service after changes constitutes acceptance of the new Terms.
                  </p>
                </section>

                <section id="governing" className="scroll-mt-24">
                  <h2 className="text-[#e63946] text-lg md:text-xl font-bold mb-2 md:mb-3">13. Governing Law</h2>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed">
                    These Terms shall be governed by and construed in accordance with applicable laws, without 
                    regard to conflict of law provisions. Any disputes arising from these Terms or your use of 
                    the Service shall be resolved through binding arbitration.
                  </p>
                </section>

                <section id="contact" className="scroll-mt-24">
                  <h2 className="text-[#e63946] text-lg md:text-xl font-bold mb-2 md:mb-3">14. Contact Information</h2>
                  <p className="text-[#b0b0b0] text-sm md:text-base leading-relaxed mb-4">
                    For questions about these Terms of Service, please contact us:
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
