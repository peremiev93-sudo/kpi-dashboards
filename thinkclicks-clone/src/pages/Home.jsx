import { Link } from 'react-router-dom'
import { ArrowRight, TrendingUp, Users, Target, Zap, CheckCircle, Star } from 'lucide-react'

export default function Home() {
  const services = [
    {
      icon: TrendingUp,
      title: 'SEO Optimization',
      description: 'Boost your search rankings and drive organic traffic with our proven SEO strategies.',
      features: ['Keyword Research', 'On-page SEO', 'Technical SEO', 'Link Building']
    },
    {
      icon: Users,
      title: 'Social Media Marketing',
      description: 'Build your brand presence and engage with your audience across all social platforms.',
      features: ['Content Creation', 'Community Management', 'Paid Advertising', 'Analytics']
    },
    {
      icon: Target,
      title: 'PPC Advertising',
      description: 'Get immediate results with targeted pay-per-click campaigns that convert.',
      features: ['Google Ads', 'Facebook Ads', 'Campaign Optimization', 'ROI Tracking']
    },
    {
      icon: Zap,
      title: 'Content Marketing',
      description: 'Create compelling content that attracts, engages, and converts your target audience.',
      features: ['Blog Writing', 'Video Content', 'Email Marketing', 'Brand Storytelling']
    }
  ]

  const testimonials = [
    {
      name: 'Sarah Johnson',
      company: 'TechStart Inc.',
      content: 'ThinkClicks transformed our digital presence. Our leads increased by 300% in just 6 months!',
      rating: 5
    },
    {
      name: 'Michael Chen',
      company: 'E-commerce Plus',
      content: 'Professional, results-driven, and always ahead of the curve. Highly recommend their services.',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      company: 'Local Business Co.',
      content: 'The ROI we\'ve seen from their campaigns has been incredible. Worth every penny.',
      rating: 5
    }
  ]

  const stats = [
    { number: '500+', label: 'Happy Clients' },
    { number: '98%', label: 'Success Rate' },
    { number: '250%', label: 'Average ROI' },
    { number: '24/7', label: 'Support' }
  ]

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
                Grow Your Business with
                <span className="text-yellow-400"> Smart Digital Marketing</span>
              </h1>
              <p className="text-xl text-primary-100 mb-8 leading-relaxed">
                We help businesses like yours achieve remarkable growth through data-driven 
                digital marketing strategies that deliver real results.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 bg-yellow-400 text-primary-900 font-semibold rounded-lg hover:bg-yellow-300 transition-colors duration-200"
                >
                  Get Free Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-primary-700 transition-colors duration-200"
                >
                  View Our Services
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <div className="grid grid-cols-2 gap-6">
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className="text-3xl font-bold text-yellow-400 mb-2">{stat.number}</div>
                      <div className="text-primary-100">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Digital Marketing Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From SEO to social media, we offer comprehensive digital marketing solutions 
              tailored to your business goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <div key={index} className="card hover:shadow-xl transition-shadow duration-300">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600">
              Don't just take our word for it - hear from our satisfied clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">"{testimonial.content}"</p>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Grow Your Business?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help you achieve your digital marketing goals. 
            Get a free consultation today.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center px-8 py-4 bg-yellow-400 text-primary-900 font-semibold rounded-lg hover:bg-yellow-300 transition-colors duration-200"
          >
            Start Your Success Story
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}