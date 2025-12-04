'use client';

import { useState, useEffect } from 'react';
import { ChevronDown, HelpCircle, MessageCircle, Send, Search, ShoppingBag, Wallet, Zap, Shield, Clock } from 'lucide-react';
import Link from 'next/link';

const faqCategories = [
  {
    id: 'general',
    name: 'General',
    icon: HelpCircle,
    faqs: [
      {
        question: 'What is SweetFamy?',
        answer: 'SweetFamy is a premium digital marketplace offering a wide range of digital products and services including game items, premium accounts, in-game currency, and social media marketing (SMM) services. We provide instant delivery, secure transactions, and 24/7 customer support.'
      },
      {
        question: 'Is it safe to buy from SweetFamy?',
        answer: 'Absolutely! We use industry-standard encryption and secure payment processing. We never store sensitive payment information on our servers. Your privacy and security are our top priorities. We also have a proven track record with thousands of satisfied customers.'
      },
      {
        question: 'How do I create an account?',
        answer: 'Click the "Sign Up" button in the navigation bar. Enter your username, email address, and create a secure password. Verify your email address, and you\'re ready to start shopping!'
      },
      {
        question: 'Do I need an account to make purchases?',
        answer: 'Yes, you need to create an account to make purchases. This helps us keep track of your orders, manage your wallet balance, and provide better customer support.'
      },
      {
        question: 'What products and services do you offer?',
        answer: 'We offer a variety of digital products including: game currencies and items, premium accounts and subscriptions, social media marketing services (followers, likes, views), game boosting services, and more. Check our Shop page for the full catalog!'
      },
      {
        question: 'How can I contact customer support?',
        answer: 'You can reach us through Discord (recommended for fastest response), Facebook Messenger, or email at bitterfamy@gmail.com. Our support team is available 24/7 to help you.'
      }
    ]
  },
  {
    id: 'payments',
    name: 'Payments',
    icon: Wallet,
    faqs: [
      {
        question: 'How do I deposit funds?',
        answer: 'Go to the Wallet page and click "Add Funds". Choose your preferred payment method (cryptocurrency, PayPal, or other options), enter the amount, and follow the instructions. Once approved, your balance will be updated and you can start shopping immediately.'
      },
      {
        question: 'What payment methods do you accept?',
        answer: 'We accept multiple payment methods including: Bitcoin (BTC), Ethereum (ETH), USDT (TRC20/ERC20), Litecoin (LTC), PayPal, GCash, Maya, and various other methods. Check the deposit page for all currently available options in your region.'
      },
      {
        question: 'How long do deposits take to process?',
        answer: 'Cryptocurrency deposits are usually confirmed within 10-30 minutes depending on network congestion. PayPal and other payment methods are typically processed within 1-24 hours. You\'ll receive an email notification once your deposit is approved.'
      },
      {
        question: 'Is there a minimum deposit amount?',
        answer: 'Yes, the minimum deposit amount varies by payment method. Cryptocurrency deposits start from $5, while PayPal requires a minimum of $10. Check the wallet page for specific limits.'
      },
      {
        question: 'Can I get a receipt for my purchase?',
        answer: 'Yes! After every purchase, you\'ll receive an email confirmation with all transaction details. You can also view your complete purchase history in the "My Orders" section of your account.'
      },
      {
        question: 'Are there any hidden fees?',
        answer: 'No hidden fees! The price you see is the price you pay. However, some payment processors may charge their own fees - these will be clearly shown before you confirm your deposit.'
      },
      {
        question: 'Is my payment information secure?',
        answer: 'Yes! We use industry-standard encryption and never store your full payment details. All transactions are processed through secure, trusted payment gateways.'
      }
    ]
  },
  {
    id: 'orders',
    name: 'Orders & Delivery',
    icon: ShoppingBag,
    faqs: [
      {
        question: 'How long does delivery take?',
        answer: 'Most digital products are delivered instantly after purchase - you\'ll receive your items within seconds! For manual delivery items (like game boosting services), delivery typically takes 1-24 hours depending on the product type and availability.'
      },
      {
        question: 'Where can I find my purchased items?',
        answer: 'After purchase, your items will be displayed on the order confirmation page and sent to your email. You can also view all your orders and delivery details in the "My Orders" section of your account.'
      },
      {
        question: 'Can I cancel my order?',
        answer: 'Orders for instantly delivered digital products cannot be canceled once processed. For manual delivery services, please contact support immediately if you need to cancel - we may be able to help if delivery hasn\'t started yet.'
      },
      {
        question: 'What if I don\'t receive my order?',
        answer: 'If you haven\'t received your order within the expected timeframe, first check your spam/junk folder for the delivery email. If you still can\'t find it, contact our support team with your order number and we\'ll resolve it promptly.'
      },
      {
        question: 'Can I change my order after placing it?',
        answer: 'Once an order is placed and processing begins, it cannot be modified. Please double-check all details before confirming your purchase. Contact support immediately if you made an error.'
      },
      {
        question: 'How do I track my order status?',
        answer: 'You can track your order status in real-time from the "My Orders" page in your account. You\'ll also receive email notifications when your order status changes.'
      },
      {
        question: 'What happens if there\'s an error with my delivery?',
        answer: 'If you experience any issues with delivery, contact our support team immediately with your order number and a description of the problem. We\'ll investigate and resolve it as quickly as possible.'
      }
    ]
  },
  {
    id: 'refunds',
    name: 'Refunds',
    icon: Shield,
    faqs: [
      {
        question: 'Can I get a refund?',
        answer: 'Refunds are available for undelivered orders and in cases where we cannot fulfill your order. Due to the digital nature of our products, delivered items are generally non-refundable. Each refund request is reviewed on a case-by-case basis.'
      },
      {
        question: 'How do I request a refund?',
        answer: 'Contact our support team through Discord or email with your order number and reason for the refund request. Please raise disputes within 24 hours of purchase for the fastest resolution.'
      },
      {
        question: 'How long do refunds take?',
        answer: 'Once approved, refunds are typically processed within 24-48 hours. The refund will be credited to your SweetFamy wallet balance. If you prefer a refund to your original payment method, please specify this in your request.'
      },
      {
        question: 'What is your refund policy for SMM services?',
        answer: 'SMM services have a different refund policy. If your order hasn\'t started processing, we can offer a full refund. Partial refunds may be available if only part of your order was delivered. Contact support with your order details.'
      },
      {
        question: 'Can I get a refund if my account gets banned?',
        answer: 'Unfortunately, we cannot offer refunds for account bans that occur after successful delivery. We recommend following all game/platform terms of service when using our products.'
      }
    ]
  },
  {
    id: 'smm',
    name: 'SMM Services',
    icon: Zap,
    faqs: [
      {
        question: 'What are SMM services?',
        answer: 'SMM (Social Media Marketing) services help boost your social media presence. This includes followers, likes, views, comments, and engagement for platforms like Instagram, TikTok, YouTube, Twitter, Facebook, and more.'
      },
      {
        question: 'Are SMM services safe for my account?',
        answer: 'We use safe delivery methods that comply with platform guidelines. However, we recommend not ordering excessive amounts at once and spreading your orders over time for the most natural growth.'
      },
      {
        question: 'How fast are SMM services delivered?',
        answer: 'Delivery speed varies by service. Some start within minutes, while others may take up to 24-72 hours to complete. Check the service description for estimated delivery times.'
      },
      {
        question: 'What if followers/likes drop?',
        answer: 'Some drop is normal for social media services. We offer refill guarantees on most services - if you experience drops within the guarantee period, contact support and we\'ll refill your order for free.'
      },
      {
        question: 'Do you need my password for SMM services?',
        answer: 'No! We never ask for your social media passwords. All we need is your public profile link or username to deliver the service. Never share your passwords with anyone.'
      },
      {
        question: 'Which platforms do you support?',
        answer: 'We support most major platforms including Instagram, TikTok, YouTube, Twitter/X, Facebook, Spotify, SoundCloud, Twitch, and more. Check our SMM panel for the complete list.'
      },
      {
        question: 'Can I order for multiple accounts?',
        answer: 'Yes! You can place orders for as many accounts as you want. Just make sure to enter the correct username/link for each order.'
      },
      {
        question: 'What\'s the difference between real and bot followers?',
        answer: 'Real followers are from active accounts and typically have higher retention. Bot or automated followers may drop more over time but are more affordable. Service descriptions specify the type for each option.'
      }
    ]
  }
];

export default function FAQPage() {
  const [mounted, setMounted] = useState(false);
  const [activeCategory, setActiveCategory] = useState('general');
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentCategory = faqCategories.find(c => c.id === activeCategory);
  
  const filteredFaqs = searchQuery
    ? faqCategories.flatMap(cat => 
        cat.faqs.filter(faq => 
          faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    : currentCategory?.faqs || [];

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <div className="max-w-4xl mx-auto px-3 md:px-4 py-8 md:py-12">
        {/* Header */}
        <div className={`text-center mb-8 md:mb-10 ${mounted ? 'animate-fade-in-down' : 'opacity-0'}`}>
          <div className="inline-flex items-center justify-center w-12 h-12 md:w-16 md:h-16 bg-[#e63946]/20 border-2 border-[#e63946] rounded-xl md:rounded-2xl mb-3 md:mb-4">
            <HelpCircle className="w-6 h-6 md:w-8 md:h-8 text-[#e63946]" />
          </div>
          <h1 className="zzz-title text-2xl sm:text-3xl md:text-4xl mb-3 md:mb-4">FREQUENTLY ASKED <span className="text-[#e63946]">QUESTIONS</span></h1>
          <p className="text-[#808080] text-sm md:text-lg mb-4 md:mb-6 px-2">Find answers to common questions about our services</p>
          
          {/* Search */}
          <div className="max-w-md mx-auto px-2">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-[#808080] pointer-events-none z-10" />
              <input
                type="text"
                placeholder="Search questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="zzz-input w-full text-sm md:text-base"
                style={{ paddingLeft: '44px' }}
              />
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        {!searchQuery && (
          <div className={`flex flex-wrap justify-center gap-1.5 md:gap-2 mb-6 md:mb-8 ${mounted ? 'animate-fade-in' : 'opacity-0'}`}>
            {faqCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => { setActiveCategory(category.id); setOpenIndex(0); }}
                className={`flex items-center gap-1.5 md:gap-2 px-2.5 md:px-4 py-1.5 md:py-2 rounded-lg md:rounded-xl text-xs md:text-base transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-[#e63946] text-white'
                    : 'bg-[#2d2d2d] text-[#b0b0b0] hover:bg-[#404040] hover:text-white'
                }`}
              >
                <category.icon className="w-3 h-3 md:w-4 md:h-4" />
                <span className="hidden sm:inline">{category.name}</span>
                <span className="sm:hidden">{category.name.slice(0, 3)}</span>
              </button>
            ))}
          </div>
        )}

        {/* FAQ List */}
        <div className="space-y-2 md:space-y-3">
          {filteredFaqs.length === 0 ? (
            <div className={`zzz-card p-6 md:p-8 text-center ${mounted ? 'animate-fade-in' : 'opacity-0'}`}>
              <p className="text-[#808080] text-sm md:text-base">No questions found matching your search.</p>
            </div>
          ) : (
            filteredFaqs.map((faq, index) => (
              <div
                key={index}
                className={`zzz-card overflow-hidden ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${0.05 + index * 0.03}s` }}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full p-3 md:p-5 flex items-center justify-between text-left hover:bg-[#2d2d2d]/50 transition-colors"
                >
                  <span className="text-white font-bold text-sm md:text-base pr-3 md:pr-4">{faq.question}</span>
                  <ChevronDown 
                    className={`w-4 h-4 md:w-5 md:h-5 text-[#e63946] flex-shrink-0 transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`} 
                  />
                </button>
                <div 
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="p-3 md:p-5 pt-0 text-[#b0b0b0] text-sm md:text-base leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Contact CTA */}
        <div className={`zzz-card p-5 md:p-8 mt-8 md:mt-10 text-center ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
          <h2 className="text-white text-lg md:text-xl font-bold mb-2">Still have questions?</h2>
          <p className="text-[#808080] text-sm md:text-base mb-4 md:mb-6">Our support team is here to help 24/7</p>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            <a href="#" className="zzz-btn zzz-btn-primary hover-lift text-sm md:text-base">
              <MessageCircle className="w-4 h-4 md:w-5 md:h-5" />
              Discord
            </a>
            <a href="mailto:bitterfamy@gmail.com" className="zzz-btn zzz-btn-secondary hover-lift text-sm md:text-base">
              <Send className="w-4 h-4 md:w-5 md:h-5" />
              Email Us
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className={`grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 mt-6 md:mt-8 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.5s' }}>
          <Link href="/terms" className="zzz-card p-3 md:p-4 text-center hover-lift group">
            <p className="text-[#b0b0b0] text-sm md:text-base group-hover:text-white transition-colors">Terms of Service</p>
          </Link>
          <Link href="/privacy" className="zzz-card p-3 md:p-4 text-center hover-lift group">
            <p className="text-[#b0b0b0] text-sm md:text-base group-hover:text-white transition-colors">Privacy Policy</p>
          </Link>
          <Link href="/contact" className="zzz-card p-3 md:p-4 text-center hover-lift group">
            <p className="text-[#b0b0b0] text-sm md:text-base group-hover:text-white transition-colors">Contact Support</p>
          </Link>
        </div>
      </div>
    </main>
  );
}
