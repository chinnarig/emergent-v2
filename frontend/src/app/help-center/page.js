'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Search, BookOpen, Video, MessageCircle, HelpCircle, FileText, Zap, Phone, Settings, CreditCard } from 'lucide-react';
import { useState } from 'react';

export default function HelpCenter() {
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    {
      icon: Zap,
      title: "Getting Started",
      description: "Learn the basics of setting up your AI voice agents",
      articles: 12,
      color: "from-purple-600 to-blue-600"
    },
    {
      icon: Phone,
      title: "Voice Agent Setup",
      description: "Configure and customize your voice agents",
      articles: 18,
      color: "from-blue-600 to-cyan-600"
    },
    {
      icon: Settings,
      title: "Integrations",
      description: "Connect Zlavox with your favorite tools",
      articles: 15,
      color: "from-cyan-600 to-teal-600"
    },
    {
      icon: CreditCard,
      title: "Billing & Plans",
      description: "Manage your subscription and billing",
      articles: 8,
      color: "from-teal-600 to-green-600"
    },
    {
      icon: MessageCircle,
      title: "Troubleshooting",
      description: "Common issues and how to resolve them",
      articles: 20,
      color: "from-orange-600 to-red-600"
    },
    {
      icon: FileText,
      title: "API Documentation",
      description: "Technical documentation for developers",
      articles: 25,
      color: "from-purple-600 to-pink-600"
    }
  ];

  const popularArticles = [
    {
      title: "How to create your first AI voice agent",
      category: "Getting Started",
      readTime: "5 min read"
    },
    {
      title: "Integrating Zlavox with your CRM",
      category: "Integrations",
      readTime: "8 min read"
    },
    {
      title: "Understanding call analytics and metrics",
      category: "Voice Agent Setup",
      readTime: "6 min read"
    },
    {
      title: "Customizing voice agent personality",
      category: "Voice Agent Setup",
      readTime: "7 min read"
    },
    {
      title: "Troubleshooting call quality issues",
      category: "Troubleshooting",
      readTime: "4 min read"
    },
    {
      title: "Managing multiple voice agents",
      category: "Getting Started",
      readTime: "5 min read"
    }
  ];

  const quickGuides = [
    {
      icon: BookOpen,
      title: "Documentation",
      description: "Comprehensive guides and API references"
    },
    {
      icon: Video,
      title: "Video Tutorials",
      description: "Step-by-step video walkthroughs"
    },
    {
      icon: MessageCircle,
      title: "Community Forum",
      description: "Connect with other Zlavox users"
    },
    {
      icon: HelpCircle,
      title: "Contact Support",
      description: "Get help from our support team"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-16">
        {/* Hero Section with Search */}
        <section className="py-16 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                How can we help you?
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Search our knowledge base or browse categories below
              </p>
              
              {/* Search Bar */}
              <div className="relative max-w-2xl mx-auto">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search for help articles, guides, and more..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 shadow-lg focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Quick Access Links */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-4 gap-6">
                {quickGuides.map((guide, index) => (
                  <a
                    key={index}
                    href="#"
                    className="flex flex-col items-center p-6 bg-white rounded-xl border border-gray-200 hover:border-purple-600 hover:shadow-lg transition-all group"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <guide.icon className="w-6 h-6 text-purple-600" />
                    </div>
                    <h3 className="font-semibold mb-2 text-center">{guide.title}</h3>
                    <p className="text-sm text-gray-600 text-center">{guide.description}</p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Help Categories */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">
                Browse by Category
              </h2>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categories.map((category, index) => (
                  <a
                    key={index}
                    href="#"
                    className="bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all group border border-gray-200"
                  >
                    <div className={`w-14 h-14 bg-gradient-to-br ${category.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                      <category.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-purple-600 transition-colors">
                      {category.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{category.description}</p>
                    <span className="text-sm text-gray-500">{category.articles} articles</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Popular Articles */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">
                Popular Articles
              </h2>
              
              <div className="space-y-4">
                {popularArticles.map((article, index) => (
                  <a
                    key={index}
                    href="#"
                    className="block bg-white rounded-xl p-6 border border-gray-200 hover:border-purple-600 hover:shadow-lg transition-all group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-2 group-hover:text-purple-600 transition-colors">
                          {article.title}
                        </h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span className="px-3 py-1 bg-purple-100 text-purple-600 rounded-full">
                            {article.category}
                          </span>
                          <span>{article.readTime}</span>
                        </div>
                      </div>
                      <svg className="w-6 h-6 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Still Need Help */}
        <section className="py-20 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Still need help?
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Our support team is here to assist you 24/7
              </p>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <MessageCircle className="w-10 h-10 text-purple-600 mb-4 mx-auto" />
                  <h3 className="font-semibold mb-2">Live Chat</h3>
                  <p className="text-sm text-gray-600 mb-4">Chat with our support team in real-time</p>
                  <button className="text-purple-600 font-semibold hover:underline">Start Chat</button>
                </div>
                
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <svg className="w-10 h-10 text-purple-600 mb-4 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <h3 className="font-semibold mb-2">Email Support</h3>
                  <p className="text-sm text-gray-600 mb-4">Send us an email and we'll respond within 24 hours</p>
                  <button className="text-purple-600 font-semibold hover:underline">Send Email</button>
                </div>
                
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <Phone className="w-10 h-10 text-purple-600 mb-4 mx-auto" />
                  <h3 className="font-semibold mb-2">Phone Support</h3>
                  <p className="text-sm text-gray-600 mb-4">Call us for immediate assistance</p>
                  <button className="text-purple-600 font-semibold hover:underline">Call Now</button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
