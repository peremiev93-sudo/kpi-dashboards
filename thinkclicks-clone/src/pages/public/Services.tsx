import React from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  Code, 
  Search, 
  BarChart3, 
  Globe, 
  Smartphone,
  Mail,
  Target,
  CheckCircle,
  ArrowRight
} from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      id: 'digital-marketing',
      title: 'Digital Marketing',
      description: 'Comprehensive digital marketing strategies that drive traffic, engagement, and conversions across all digital channels.',
      icon: TrendingUp,
      color: 'blue',
      features: [
        'Social Media Marketing',
        'Pay-Per-Click Advertising',
        'Content Marketing',
        'Email Marketing',
        'Influencer Marketing',
        'Marketing Automation'
      ],
      price: 'Starting at $2,500/month'
    },
    {
      id: 'web-development',
      title: 'Web Development',
      description: 'Custom websites and web applications built with modern technologies and best practices for optimal performance.',
      icon: Code,
      color: 'green',
      features: [
        'Responsive Web Design',
        'E-commerce Development',
        'Custom Web Applications',
        'CMS Development',
        'API Integration',
        'Performance Optimization'
      ],
      price: 'Starting at $5,000'
    },
    {
      id: 'seo',
      title: 'SEO Services',
      description: 'Improve your search engine rankings and drive organic traffic with our comprehensive SEO strategies.',
      icon: Search,
      color: 'purple',
      features: [
        'Keyword Research',
        'On-Page Optimization',
        'Technical SEO',
        'Link Building',
        'Local SEO',
        'SEO Audits'
      ],
      price: 'Starting at $1,500/month'
    },
    {
      id: 'analytics',
      title: 'Analytics & Consulting',
      description: 'Data-driven insights and strategic consulting to optimize your business performance and ROI.',
      icon: BarChart3,
      color: 'orange',
      features: [
        'Google Analytics Setup',
        'Conversion Tracking',
        'Performance Reports',
        'Business Intelligence',
        'Strategic Consulting',
        'ROI Analysis'
      ],
      price: 'Starting at $1,000/month'
    },
    {
      id: 'mobile-development',
      title: 'Mobile Development',
      description: 'Native and cross-platform mobile applications that provide exceptional user experiences.',
      icon: Smartphone,
      color: 'indigo',
      features: [
        'iOS App Development',
        'Android App Development',
        'Cross-Platform Apps',
        'App Store Optimization',
        'Mobile UI/UX Design',
        'App Maintenance'
      ],
      price: 'Starting at $10,000'
    },
    {
      id: 'branding',
      title: 'Brand Strategy',
      description: 'Complete brand identity and strategy development to establish a strong market presence.',
      icon: Target,
      color: 'pink',
      features: [
        'Brand Identity Design',
        'Logo Design',
        'Brand Guidelines',
        'Marketing Materials',
        'Brand Positioning',
        'Rebranding Services'
      ],
      price: 'Starting at $3,000'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: { bg: 'bg-blue-100', text: 'text-blue-600', border: 'border-blue-200', hover: 'hover:bg-blue-50' },
      green: { bg: 'bg-green-100', text: 'text-green-600', border: 'border-green-200', hover: 'hover:bg-green-50' },
      purple: { bg: 'bg-purple-100', text: 'text-purple-600', border: 'border-purple-200', hover: 'hover:bg-purple-50' },
      orange: { bg: 'bg-orange-100', text: 'text-orange-600', border: 'border-orange-200', hover: 'hover:bg-orange-50' },
      indigo: { bg: 'bg-indigo-100', text: 'text-indigo-600', border: 'border-indigo-200', hover: 'hover:bg-indigo-50' },
      pink: { bg: 'bg-pink-100', text: 'text-pink-600', border: 'border-pink-200', hover: 'hover:bg-pink-50' }
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">Our Services</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Comprehensive digital solutions designed to help your business grow, 
              engage customers, and achieve measurable results.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What We Offer</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From strategy to execution, we provide end-to-end digital services 
              that drive growth and deliver exceptional results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const Icon = service.icon;
              const colors = getColorClasses(service.color);
              
              return (
                <div key={service.id} className={`bg-white rounded-2xl shadow-lg border-2 ${colors.border} ${colors.hover} transition-all duration-300 hover:shadow-xl`}>
                  <div className="p-8">
                    <div className={`w-16 h-16 ${colors.bg} rounded-xl flex items-center justify-center mb-6`}>
                      <Icon className={`h-8 w-8 ${colors.text}`} />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                    
                    <div className="space-y-3 mb-8">
                      {service.features.map((feature, index) => (
                        <div key={index} className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-3 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="border-t pt-6">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-lg font-semibold text-gray-900">{service.price}</span>
                      </div>
                      <Link
                        to="/contact"
                        className={`w-full inline-flex items-center justify-center px-6 py-3 ${colors.text} border-2 ${colors.border} font-semibold rounded-lg ${colors.hover} transition-colors`}
                      >
                        Get Started
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We follow a proven methodology to ensure successful project delivery and exceptional results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Discovery</h3>
              <p className="text-gray-600">
                We analyze your business, goals, and target audience to create a tailored strategy.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Strategy</h3>
              <p className="text-gray-600">
                We develop a comprehensive plan with clear objectives and measurable KPIs.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Execution</h3>
              <p className="text-gray-600">
                Our expert team implements the strategy with precision and attention to detail.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                4
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Optimization</h3>
              <p className="text-gray-600">
                We continuously monitor, analyze, and optimize for better performance and ROI.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Let's discuss your project and create a custom solution that drives results. 
            Get a free consultation and quote today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors"
            >
              <Mail className="mr-2 h-5 w-5" />
              Get Free Consultation
            </Link>
            <Link
              to="/portfolio"
              className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-colors"
            >
              <Globe className="mr-2 h-5 w-5" />
              View Our Work
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;