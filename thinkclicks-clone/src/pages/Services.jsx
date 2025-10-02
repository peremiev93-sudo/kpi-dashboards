import { CheckCircle, TrendingUp, Users, Target, Zap, BarChart, Globe, Smartphone } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: TrendingUp,
      title: 'Search Engine Optimization (SEO)',
      description: 'Improve your website\'s visibility and ranking on search engines to drive organic traffic.',
      features: [
        'Comprehensive SEO Audit',
        'Keyword Research & Strategy',
        'On-Page Optimization',
        'Technical SEO',
        'Link Building',
        'Local SEO',
        'SEO Reporting & Analytics'
      ],
      price: 'Starting at $1,500/month'
    },
    {
      icon: Users,
      title: 'Social Media Marketing',
      description: 'Build brand awareness and engage with your audience across all major social platforms.',
      features: [
        'Social Media Strategy',
        'Content Creation & Curation',
        'Community Management',
        'Social Media Advertising',
        'Influencer Marketing',
        'Social Media Analytics',
        'Brand Reputation Management'
      ],
      price: 'Starting at $1,200/month'
    },
    {
      icon: Target,
      title: 'Pay-Per-Click (PPC) Advertising',
      description: 'Drive immediate traffic and conversions with targeted advertising campaigns.',
      features: [
        'Google Ads Management',
        'Facebook & Instagram Ads',
        'LinkedIn Advertising',
        'Campaign Strategy & Setup',
        'Ad Copy & Creative Development',
        'Conversion Tracking',
        'Performance Optimization'
      ],
      price: 'Starting at $2,000/month'
    },
    {
      icon: Zap,
      title: 'Content Marketing',
      description: 'Create valuable content that attracts, engages, and converts your target audience.',
      features: [
        'Content Strategy Development',
        'Blog Writing & Management',
        'Video Content Creation',
        'Email Marketing Campaigns',
        'Infographic Design',
        'Content Distribution',
        'Performance Analytics'
      ],
      price: 'Starting at $1,800/month'
    },
    {
      icon: BarChart,
      title: 'Analytics & Reporting',
      description: 'Track, measure, and optimize your digital marketing performance with detailed insights.',
      features: [
        'Google Analytics Setup',
        'Custom Dashboard Creation',
        'Performance Tracking',
        'ROI Analysis',
        'Conversion Optimization',
        'Monthly Reporting',
        'Data-Driven Recommendations'
      ],
      price: 'Starting at $800/month'
    },
    {
      icon: Globe,
      title: 'Website Design & Development',
      description: 'Create stunning, responsive websites that convert visitors into customers.',
      features: [
        'Custom Website Design',
        'Responsive Development',
        'E-commerce Solutions',
        'CMS Integration',
        'Website Optimization',
        'Maintenance & Support',
        'Security & Performance'
      ],
      price: 'Starting at $5,000'
    }
  ]

  const process = [
    {
      step: '01',
      title: 'Discovery & Strategy',
      description: 'We analyze your business, competitors, and target audience to develop a customized strategy.'
    },
    {
      step: '02',
      title: 'Implementation',
      description: 'Our team executes the strategy using proven methodologies and best practices.'
    },
    {
      step: '03',
      title: 'Optimization',
      description: 'We continuously monitor and optimize campaigns for maximum performance and ROI.'
    },
    {
      step: '04',
      title: 'Reporting',
      description: 'Regular reports and insights help you understand the impact and plan future growth.'
    }
  ]

  return (
    <div className="py-12">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            Digital Marketing Services That Drive Results
          </h1>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto">
            From SEO to social media, we offer comprehensive digital marketing solutions 
            designed to grow your business and maximize your ROI.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <div key={index} className="card hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                      <Icon className="h-6 w-6 text-primary-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
                      <p className="text-gray-600 mb-4">{service.description}</p>
                      <div className="text-primary-600 font-semibold mb-4">{service.price}</div>
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-sm text-gray-600">
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Proven Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We follow a systematic approach to ensure your digital marketing campaigns 
              deliver measurable results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Let's discuss which services are right for your business. 
            Schedule a free consultation today.
          </p>
          <button className="btn-primary bg-yellow-400 text-primary-900 hover:bg-yellow-300">
            Get Free Consultation
          </button>
        </div>
      </section>
    </div>
  )
}