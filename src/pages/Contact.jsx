import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Navigation,
  Clock,
  Users,
  Heart,
  ArrowRight,
  Calendar,
  Church
} from 'lucide-react';
import backgroundImage from '../assets/image9.jpg';

const Contact = () => {
  const [activeTab, setActiveTab] = useState('location');

  const contactInfo = [
    {
      id: 'location',
      icon: MapPin,
      title: 'Our Location',
      details: ['Harvest Worship House', 'Solab Suites, Futa South Gate Road', 'Akure, Ondo State'],
      link: 'https://maps.google.com/?q=Solab+Suites+Futa+South+Gate+Road+Akure',
      linkText: 'View on Maps',
    },
    {
      id: 'phone',
      icon: Phone,
      title: 'Phone',
      details: ['08030635000'],
      link: 'tel:+2348030635000',
      linkText: 'Call Now',
    },
    {
      id: 'email',
      icon: Mail,
      title: 'Email',
      details: ['harvestworshiphouse12@gmail.com'],
      link: 'mailto:harvestworshiphouse12@gmail.com',
      linkText: 'Send Email',
    },
  ];

  const serviceTimes = [
    {
      day: 'Sunday',
      service: 'Worship Service',
      time: '9:00 AM - 11:00 AM',
    },
    {
      day: 'Wednesday',
      service: 'Bible Study',
      time: '5:00 PM - 6:00 PM',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100"> {/* Changed from bg-gray-50 to bg-gray-100 */}
      {/* Hero Section */}
      <div className="relative h-[40vh] bg-gray-900 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={backgroundImage}
            alt="Church congregation"
            className="w-full h-full object-cover opacity-40"
          />
        </div>
        <div className="relative h-full flex items-center justify-center text-center">
          <div className="max-w-4xl px-6">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Connect With Us
            </h1>
            <p className="text-xl text-amber-300">
              We welcome you to our community
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
        {/* Contact Cards - Simplified */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="h-8 w-8 text-amber-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Get in Touch</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Easy ways to reach out and connect with our church family
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {contactInfo.map((info) => {
            const Icon = info.icon;
            const isActive = activeTab === info.id;
            
            return (
              <div
                key={info.id}
                onClick={() => setActiveTab(info.id)}
                className={`cursor-pointer transition-all duration-300 ${
                  isActive ? 'transform -translate-y-1' : ''
                }`}
              >
                <div className={`bg-white rounded-xl shadow-sm p-6 border-2 ${
                  isActive ? 'border-amber-500' : 'border-gray-200'
                }`}>
                  <div className={`w-14 h-14 rounded-lg flex items-center justify-center mb-4 ${
                    isActive ? 'bg-amber-500' : 'bg-amber-50'
                  }`}>
                    <Icon className={`h-7 w-7 ${
                      isActive ? 'text-white' : 'text-amber-600'
                    }`} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {info.title}
                  </h3>
                  <div className="space-y-1 mb-4">
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-gray-600">{detail}</p>
                    ))}
                  </div>
                  <a
                    href={info.link}
                    target={info.id === 'location' ? '_blank' : '_self'}
                    rel={info.id === 'location' ? 'noopener noreferrer' : undefined}
                    className={`inline-flex items-center text-sm font-medium ${
                      isActive ? 'text-amber-600' : 'text-gray-700'
                    } hover:text-amber-700`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {info.linkText}
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Map Section */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="h-8 w-8 text-amber-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Find Our Location</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Visit us at our worship center in Akure
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="h-100">
              <iframe
                title="Church Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15841.077187426688!2d5.205423394995173!3d7.256905404153813!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1047896c00f8e86b%3A0x9d50d5a33232b0d2!2sFUTA%20South%20Gate!5e0!3m2!1sen!2sng!4v1701086656789!5m2!1sen!2sng"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="bg-gray-100 p-6">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">
                    Harvest Worship House
                  </h3>
                  <p className="text-gray-600">
                    Solab Suites, Futa South Gate Road, Akure
                  </p>
                </div>
                <a
                  href="https://maps.google.com/?q=Solab+Suites+Futa+South+Gate+Road+Akure"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-5 py-2.5 bg-amber-600 text-white font-medium rounded-lg hover:bg-amber-700 transition-colors"
                >
                  <Navigation className="h-4 w-4 mr-2" />
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Service Times & Quick Info */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Service Times */}
          <div className="space-y-6">
            {/* Service Times Card */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                  <Clock className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Service Times</h2>
                  <p className="text-gray-600 text-sm">Join us for worship</p>
                </div>
              </div>

              <div className="space-y-4">
                {serviceTimes.map((service, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <div>
                      <h3 className="font-bold text-gray-900">{service.day}</h3>
                      <p className="text-gray-600 text-sm">{service.service}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-amber-600">{service.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Info Card */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-gray-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Office Hours</h2>
                  <p className="text-gray-600 text-sm">When we're available</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Monday - Friday</span>
                  <span className="font-medium text-gray-900">9 AM - 5 PM</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Saturday</span>
                  <span className="font-medium text-gray-900">10 AM - 2 PM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Contact & Community */}
          <div className="space-y-6">
            {/* Quick Contact Card */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                  <Church className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Quick Contact</h2>
                  <p className="text-gray-600 text-sm">Get in touch directly</p>
                </div>
              </div>

              <div className="space-y-4">
                <a
                  href="tel:+2348030635000"
                  className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-amber-50 transition-colors group"
                >
                  <div className="w-10 h-10 bg-amber-100 rounded-md flex items-center justify-center group-hover:bg-amber-200">
                    <Phone className="h-5 w-5 text-amber-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-500 mb-1">Phone Number</p>
                    <p className="font-bold text-gray-900">08030635000</p>
                  </div>
                </a>

                <a
                  href="mailto:harvestworshiphouse12@gmail.com"
                  className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-amber-50 transition-colors group"
                >
                  <div className="w-10 h-10 bg-amber-100 rounded-md flex items-center justify-center group-hover:bg-amber-200">
                    <Mail className="h-5 w-5 text-amber-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-500 mb-1">Email Address</p>
                    <p className="font-bold text-gray-900 text-sm">harvestworshiphouse12@gmail.com</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Join Community Card */}
            <div className="bg-linear-to-br from-amber-500 to-amber-600 rounded-xl p-6 text-white shadow-sm">
              <div className="text-center">
                <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold mb-3">Join Our Community</h3>
                <p className="text-amber-100 mb-6 text-sm">
                  Experience fellowship and grow in faith with our welcoming church family
                </p>
                <button
                  onClick={() => setActiveTab('location')}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-amber-600 font-bold rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <MapPin className="h-4 w-4" />
                  Visit This Sunday
                </button>
                <p className="text-amber-200 mt-4 text-xs">
                  All are welcome • Come as you are
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Call to Action */}
        <div className="mt-12 text-center">
          <div className="bg-gray-800 rounded-xl p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-white mb-3">
              Ready to Visit?
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              We'd love to welcome you to our next service. Join us for worship, fellowship, and spiritual growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
            
              <a
                href="https://maps.google.com/?q=Solab+Suites+Futa+South+Gate+Road+Akure"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-gray-900 font-medium rounded-lg hover:bg-gray-100 transition-colors shadow-sm"
              >
                <Navigation className="h-5 w-5" />
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;