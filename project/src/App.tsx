import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Eye, 
  Shield, 
  Zap, 
  Users, 
  Building2, 
  Factory, 
  Wifi, 
  GraduationCap,
  ChevronRight,
  CheckCircle,
  Star,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Play,
  Award,
  TrendingUp,
  Lock,
  Cpu,
  Globe
} from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'industries', 'solutions', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                <Eye className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-900">Presence AI</span>
            </div>
            
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                {[
                  { id: 'home', label: 'Home' },
                  { id: 'about', label: 'About' },
                  { id: 'industries', label: 'Industries' },
                  { id: 'solutions', label: 'Solutions' },
                  { id: 'contact', label: 'Contact' }
                ].map(item => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`px-3 py-2 text-sm font-medium transition-colors ${
                      activeSection === item.id 
                        ? 'text-blue-600 border-b-2 border-blue-600' 
                        : 'text-gray-700 hover:text-blue-600'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                Request Demo
              </button>
            </div>

            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-b">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About' },
                { id: 'industries', label: 'Industries' },
                { id: 'solutions', label: 'Solutions' },
                { id: 'contact', label: 'Contact' }
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md"
                >
                  {item.label}
                </button>
              ))}
              <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg font-medium mt-4">
                Request Demo
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-20 pb-16 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <div className="mb-6">
                <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                  <Zap className="w-4 h-4 mr-2" />
                  Next-Generation AI Recognition
                </span>
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                Transform Your Business with
                <span className="text-blue-600"> Intelligent Face Recognition</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Presence AI delivers enterprise-grade face recognition solutions that enhance security, streamline operations, and drive efficiency across Education, Telecom, Manufacturing, and Infrastructure sectors. Experience the future of AI-powered identification technology.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:shadow-lg flex items-center justify-center">
                  <Play className="w-5 h-5 mr-2" />
                  Watch Demo
                </button>
                <button 
                  onClick={() => scrollToSection('industries')}
                  className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-lg font-semibold text-lg transition-all flex items-center justify-center"
                >
                  Explore Solutions
                  <ArrowRight className="w-5 h-5 ml-2" />
                </button>
              </div>
              
              <div className="mt-12 grid grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">99.7%</div>
                  <div className="text-sm text-gray-600">Accuracy Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">500K+</div>
                  <div className="text-sm text-gray-600">Daily Recognitions</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">4</div>
                  <div className="text-sm text-gray-600">Key Industries</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 shadow-2xl">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 text-white">
                    <Shield className="w-8 h-8 mb-4" />
                    <h3 className="font-semibold mb-2">Enterprise Security</h3>
                    <p className="text-sm text-blue-100">Bank-grade encryption and compliance</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 text-white">
                    <TrendingUp className="w-8 h-8 mb-4" />
                    <h3 className="font-semibold mb-2">Real-time Analytics</h3>
                    <p className="text-sm text-blue-100">Instant insights and reporting</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 text-white">
                    <Globe className="w-8 h-8 mb-4" />
                    <h3 className="font-semibold mb-2">Global Scale</h3>
                    <p className="text-sm text-blue-100">Deploy across multiple locations</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 text-white">
                    <Cpu className="w-8 h-8 mb-4" />
                    <h3 className="font-semibold mb-2">AI-Powered</h3>
                    <p className="text-sm text-blue-100">Advanced machine learning algorithms</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">About Presence AI</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We are the trusted AI partner transforming how businesses identify, verify, and secure their operations through cutting-edge face recognition technology.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Mission & Vision</h3>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                At Presence AI, we believe that advanced artificial intelligence should seamlessly integrate into every aspect of business operations, creating safer, more efficient, and more secure environments. Our mission is to democratize access to enterprise-grade face recognition technology, making it accessible, reliable, and transformative for organizations of all sizes.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                We envision a future where AI-powered identification becomes the cornerstone of operational excellence, enhancing security without compromising user experience, streamlining processes without sacrificing accuracy, and driving innovation while maintaining the highest standards of privacy and compliance.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">Industry-leading accuracy rates exceeding 99.7%</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">GDPR and CCPA compliant with enterprise-grade security</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">Seamless integration with existing infrastructure</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">24/7 expert support and continuous innovation</span>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8">
              <h4 className="text-2xl font-bold text-gray-900 mb-6">Why Organizations Trust Presence AI</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-8 h-8 text-blue-600" />
                  </div>
                  <h5 className="font-semibold text-gray-900 mb-2">Proven Expertise</h5>
                  <p className="text-sm text-gray-600">Over a decade of AI research and development</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-8 h-8 text-green-600" />
                  </div>
                  <h5 className="font-semibold text-gray-900 mb-2">Enterprise Security</h5>
                  <p className="text-sm text-gray-600">Military-grade encryption and privacy protection</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-8 h-8 text-orange-600" />
                  </div>
                  <h5 className="font-semibold text-gray-900 mb-2">Scalable Solutions</h5>
                  <p className="text-sm text-gray-600">From single location to global deployments</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-purple-600" />
                  </div>
                  <h5 className="font-semibold text-gray-900 mb-2">Dedicated Support</h5>
                  <p className="text-sm text-gray-600">Expert guidance from implementation to optimization</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-12 text-white text-center">
            <h3 className="text-3xl font-bold mb-6">Ready to Transform Your Operations?</h3>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join hundreds of organizations that have revolutionized their security, efficiency, and user experience with Presence AI.
            </p>
            <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:shadow-lg">
              Talk to Our Experts
            </button>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section id="industries" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Industries We Serve</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Tailored face recognition solutions that address the unique challenges and requirements of your industry.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Education */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                  <GraduationCap className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Education</h3>
              </div>
              
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Challenges We Solve:</h4>
              <ul className="space-y-2 text-gray-600 mb-6">
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mt-1 mr-2 text-blue-600 flex-shrink-0" />
                  Campus security and unauthorized access prevention
                </li>
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mt-1 mr-2 text-blue-600 flex-shrink-0" />
                  Automated attendance tracking and academic integrity
                </li>
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mt-1 mr-2 text-blue-600 flex-shrink-0" />
                  Student safety monitoring and emergency response
                </li>
              </ul>
              
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Our Solution:</h4>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Presence AI's education-focused platform creates safer learning environments through intelligent campus monitoring, automated attendance systems, and seamless access control. Our solution reduces administrative overhead by 60% while enhancing security protocols and enabling educators to focus on what matters most – teaching and learning.
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span>✓ FERPA Compliant</span>
                  <span>✓ Privacy-First Design</span>
                </div>
                <button className="text-blue-600 hover:text-blue-700 font-semibold flex items-center">
                  Learn More <ArrowRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>

            {/* Telecom */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mr-4">
                  <Wifi className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Telecom</h3>
              </div>
              
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Challenges We Solve:</h4>
              <ul className="space-y-2 text-gray-600 mb-6">
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mt-1 mr-2 text-green-600 flex-shrink-0" />
                  Infrastructure security and equipment protection
                </li>
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mt-1 mr-2 text-green-600 flex-shrink-0" />
                  Technician identity verification and access control
                </li>
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mt-1 mr-2 text-green-600 flex-shrink-0" />
                  Customer service enhancement and fraud prevention
                </li>
              </ul>
              
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Our Solution:</h4>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Transform your telecom operations with intelligent identity verification systems that secure critical infrastructure, streamline technician workflows, and enhance customer experiences. Our platform reduces security incidents by 75% while enabling faster service delivery and improved operational visibility across your network.
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span>✓ 5G Ready</span>
                  <span>✓ Edge Computing</span>
                </div>
                <button className="text-green-600 hover:text-green-700 font-semibold flex items-center">
                  Learn More <ArrowRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>

            {/* Manufacturing */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mr-4">
                  <Factory className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Manufacturing</h3>
              </div>
              
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Challenges We Solve:</h4>
              <ul className="space-y-2 text-gray-600 mb-6">
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mt-1 mr-2 text-orange-600 flex-shrink-0" />
                  Workplace safety compliance and hazardous area access
                </li>
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mt-1 mr-2 text-orange-600 flex-shrink-0" />
                  Production line efficiency and workforce optimization
                </li>
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mt-1 mr-2 text-orange-600 flex-shrink-0" />
                  Quality control and equipment access management
                </li>
              </ul>
              
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Our Solution:</h4>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Revolutionize manufacturing operations with AI-powered workforce management that ensures safety compliance, optimizes production workflows, and maintains the highest quality standards. Our industrial-grade solution increases operational efficiency by 40% while reducing safety incidents and ensuring regulatory compliance.
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span>✓ Industrial Grade</span>
                  <span>✓ IoT Integration</span>
                </div>
                <button className="text-orange-600 hover:text-orange-700 font-semibold flex items-center">
                  Learn More <ArrowRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>

            {/* Infrastructure */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                  <Building2 className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Infrastructure</h3>
              </div>
              
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Challenges We Solve:</h4>
              <ul className="space-y-2 text-gray-600 mb-6">
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mt-1 mr-2 text-purple-600 flex-shrink-0" />
                  Critical facility security and perimeter protection
                </li>
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mt-1 mr-2 text-purple-600 flex-shrink-0" />
                  Multi-site access management and monitoring
                </li>
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mt-1 mr-2 text-purple-600 flex-shrink-0" />
                  Emergency response and incident management
                </li>
              </ul>
              
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Our Solution:</h4>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Secure critical infrastructure with enterprise-grade face recognition that provides comprehensive access control, real-time threat detection, and seamless integration with existing security systems. Our solution reduces security response times by 80% while providing complete visibility and control across all infrastructure assets.
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span>✓ Mission Critical</span>
                  <span>✓ High Availability</span>
                </div>
                <button className="text-purple-600 hover:text-purple-700 font-semibold flex items-center">
                  Learn More <ArrowRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>
          </div>

          <div className="text-center mt-16">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:shadow-lg">
              Discover AI Solutions for Your Industry
            </button>
          </div>
        </div>
      </section>

      {/* Solutions & Technology Section */}
      <section id="solutions" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Solutions & Technology</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Enterprise-grade face recognition technology built for scalability, accuracy, and seamless integration with your existing infrastructure.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Cpu className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Advanced AI Engine</h3>
              <p className="text-gray-600 leading-relaxed">
                Our proprietary deep learning algorithms deliver industry-leading accuracy rates of 99.7% while maintaining lightning-fast processing speeds. Built on cutting-edge neural network architectures optimized for real-world deployment scenarios.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Lock className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Enterprise Security</h3>
              <p className="text-gray-600 leading-relaxed">
                Military-grade encryption, GDPR and CCPA compliance, and privacy-by-design architecture ensure your data remains secure. Advanced threat detection and automated security protocols provide comprehensive protection.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe className="w-10 h-10 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Scalable Architecture</h3>
              <p className="text-gray-600 leading-relaxed">
                Cloud-native infrastructure that scales from single locations to global deployments. Flexible deployment options including on-premises, cloud, or hybrid configurations to meet your specific requirements.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">Core Platform Features</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-4">Recognition & Verification</h4>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">Real-time face detection and recognition with sub-second response times</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">Multi-face tracking and simultaneous identity verification</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">Liveness detection and anti-spoofing technology</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">Age, gender, and emotion analysis capabilities</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-4">Integration & Management</h4>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">RESTful APIs and SDKs for seamless system integration</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">Centralized dashboard for multi-site management and monitoring</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">Real-time alerts and customizable notification systems</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">Comprehensive reporting and analytics with exportable data</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="mt-12 text-center">
              <h4 className="text-2xl font-bold text-gray-900 mb-6">Technical Specifications</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                <div className="bg-white rounded-lg p-6 text-center shadow-lg">
                  <div className="text-3xl font-bold text-blue-600 mb-2">{'< 200ms'}</div>
                  <div className="text-sm text-gray-600">Response Time</div>
                </div>
                <div className="bg-white rounded-lg p-6 text-center shadow-lg">
                  <div className="text-3xl font-bold text-green-600 mb-2">99.99%</div>
                  <div className="text-sm text-gray-600">Uptime SLA</div>
                </div>
                <div className="bg-white rounded-lg p-6 text-center shadow-lg">
                  <div className="text-3xl font-bold text-orange-600 mb-2">10M+</div>
                  <div className="text-sm text-gray-600">Faces Database</div>
                </div>
                <div className="bg-white rounded-lg p-6 text-center shadow-lg">
                  <div className="text-3xl font-bold text-purple-600 mb-2">24/7</div>
                  <div className="text-sm text-gray-600">Support Available</div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-16">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:shadow-lg mr-4">
              Request Technical Demo
            </button>
            <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-lg font-semibold text-lg transition-all">
              Download Datasheet
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Trusted by Industry Leaders</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              See how organizations across different sectors have transformed their operations with Presence AI.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-4">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                "Presence AI transformed our campus security completely. We've seen a 70% reduction in unauthorized access incidents and our staff can focus on education rather than manual attendance tracking."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-blue-600 font-semibold">JS</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Jennifer Smith</div>
                  <div className="text-sm text-gray-600">Director of Security, Metro University</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-4">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                "The ROI has been exceptional. Our manufacturing efficiency improved by 40% and we've virtually eliminated safety compliance issues. The system pays for itself within 6 months."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-green-600 font-semibold">MR</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Michael Rodriguez</div>
                  <div className="text-sm text-gray-600">Operations Manager, TechFlow Industries</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-4">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                "Implementation was seamless and the support team is outstanding. We now have complete visibility across all our infrastructure sites with real-time monitoring and instant alerts."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-orange-600 font-semibold">AL</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Amanda Liu</div>
                  <div className="text-sm text-gray-600">IT Director, Global Telecom Solutions</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Ready to Get Started?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Transform your operations with AI-powered face recognition. Our experts are ready to help you implement the perfect solution for your business needs.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Get in Touch</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Phone</h4>
                    <p className="text-gray-600">+1 (555) 123-4567</p>
                    <p className="text-sm text-gray-500">Monday - Friday, 9AM - 6PM PST</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Email</h4>
                    <p className="text-gray-600">hello@presenceai.com</p>
                    <p className="text-sm text-gray-500">We'll respond within 24 hours</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Headquarters</h4>
                    <p className="text-gray-600">San Francisco, CA</p>
                    <p className="text-sm text-gray-500">Global support available</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Schedule a Demo</h4>
                <p className="text-gray-600 mb-4">
                  See Presence AI in action with a personalized demo tailored to your industry and use case.
                </p>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors w-full">
                  Book Demo Now
                </button>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h3>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    placeholder="john@company.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Company</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    placeholder="Your Company Name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Industry</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
                    <option>Select your industry</option>
                    <option>Education</option>
                    <option>Telecom</option>
                    <option>Manufacturing</option>
                    <option>Infrastructure</option>
                    <option>Other</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea 
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    placeholder="Tell us about your project and requirements..."
                  />
                </div>
                
                <button 
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-lg font-semibold text-lg transition-all hover:shadow-lg"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                  <Eye className="h-6 w-6 text-white" />
                </div>
                <span className="text-2xl font-bold">Presence AI</span>
              </div>
              <p className="text-gray-400 leading-relaxed max-w-md">
                Transforming businesses with intelligent face recognition technology. Secure, accurate, and scalable AI solutions for the modern enterprise.
              </p>
              <div className="mt-6">
                <p className="text-sm text-gray-500">© 2024 Presence AI. All rights reserved.</p>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Solutions</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Education</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Telecom</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Manufacturing</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Infrastructure</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>Built with cutting-edge AI technology for enterprise success</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;