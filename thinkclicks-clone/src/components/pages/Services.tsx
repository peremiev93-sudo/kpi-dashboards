import React from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  Code, 
  Search, 
  Share2, 
  ArrowRight, 
  CheckCircle,
  BarChart3,
  Smartphone,
  Mail,
  PenTool
} from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      id: 'digital-marketing',
      icon: <TrendingUp className="h-12 w-12 text-primary-600" />,
      title: 'Digital Marketing',
      description: 'Comprehensive digital marketing strategies to boost your online presence and drive conversions.',
      features: [
        'Pay-Per-Click (PPC) Advertising',
        'Content Marketing',
        'Email Marketing Campaigns',
        'Marketing Automation',
        'Conversion Rate Optimization',
        'Analytics & Reporting'
      ],
      price: 'Starting at $2,500/month'
    },
    {
      id: 'web-development',
      icon: <Code className="h-12 w-12 text-primary-600" />,
      title: 'Web Development',
      description: 'Custom websites and web applications built with modern technologies and best practices.',
      features: [
        'Responsive Web Design',
        'E-commerce Development',
        'Custom Web Applications',
        'CMS Integration',
        'API Development',
        'Maintenance & Support'
      ],
      price: 'Starting at $5,000'
    },
    {
      id: 'seo',
      icon: <Search className="h-12 w-12 text-primary-600" />,
      title: 'SEO Services',
      description: 'Improve your search engine rankings and drive organic traffic to your website.',
      features: [
        'Keyword Research & Strategy',
        'On-Page Optimization',
        'Technical SEO Audit',
        'Link Building',
        'Local SEO',
        'SEO Reporting & Analytics'
      ],
      price: 'Starting at $1,500/month'
    },
    {
      id: 'social-media',
      icon: <Share2 className="h-12 w-12 text-primary-600" />,
      title: 'Social Media Management',
      description: 'Build and engage your audience across all major social media platforms.',
      features: [
        'Social Media Strategy',
        'Content Creation & Curation',
        'Community Management',
        'Social Media Advertising',
        'Influencer Partnerships',
        'Performance Analytics'
      ],
      price: 'Starting at $1,200/month'
    }
  ];

  const additionalServices = [
    {
      icon: <BarChart3 className="h-8 w-8 text-primary-600" />,
      title: 'Analytics & Reporting',
      description: 'Comprehensive data analysis and reporting to track your digital performance.'
    },
    {
      icon: <Smartphone className="h-8 w-8 text-primary-600" />,
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications for iOS and Android.'
    },
    {
      icon: <Mail className="h-8 w-8 text-primary-600" />,
      title: 'Email Marketing',
      description: 'Targeted email campaigns that nurture leads and drive conversions.'
    },
    {
      icon: <PenTool className="h-8 w-8 text-primary-600" />,
      title: 'Brand Design',
      description: 'Complete brand identity design including logos, guidelines, and collateral.'
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Services</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Comprehensive digital solutions designed to help your business grow, 
              engage customers, and achieve measurable results.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Core Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our flagship services that form the foundation of successful digital strategies
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-xl transition-shadow">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center">
                    <div className="mr-4">{service.icon}</div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
                      <p className="text-primary-600 font-semibold">{service.price}</p>
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/services/${service.id}`}
                  className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 transition-colors"
                >
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Additional Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized services to complement your digital strategy
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A proven methodology that ensures successful project delivery
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Discovery',
                description: 'We learn about your business, goals, and target audience to create a tailored strategy.'
              },
              {
                step: '02',
                title: 'Strategy',
                description: 'We develop a comprehensive plan that aligns with your objectives and budget.'
              },
              {
                step: '03',
                title: 'Execution',
                description: 'Our team implements the strategy with precision, creativity, and attention to detail.'
              },
              {
                step: '04',
                title: 'Optimization',
                description: 'We continuously monitor, analyze, and optimize to ensure maximum performance.'
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Let's discuss your project and create a custom solution that drives results for your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-yellow-400 text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-yellow-300 transition-colors inline-flex items-center justify-center"
            >
              Start Your Project
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;