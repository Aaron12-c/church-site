import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Facebook, 
  Youtube, 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  Heart,
  MessageCircle,
  MessageSquare
} from 'lucide-react';
import backgroundImage from '../assets/image6.jpg';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Quick Links
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Sermons', path: '/sermons' },
    { name: 'Contact Us', path: '/contact' },
    { name: 'Partnership', path: '/partnership' },
  ];

  // Service Times - Simplified
  const serviceTimes = [
    { day: 'Sunday Worship', time: '9:00 AM - 11:00 AM' },
    { day: 'Wednesday Bible Study', time: '5:00 PM - 6:00 PM' },
    { day: 'Monthly Prayer', time: '7:00 AM - 9:00 AM' },
  ];

  // Social Media Links - Updated as requested
  const socialLinks = [
    { 
      icon: Facebook, 
      name: 'Facebook', 
      url: 'https://web.facebook.com/',
      color: 'hover:bg-blue-600'
    },
    { 
      icon: MessageCircle, 
      name: 'WhatsApp', 
      url: 'https://chat.whatsapp.com/BY6rYwHBV9D6Yligky2Mj2',
      color: 'hover:bg-green-600'
    },
    { 
      icon: MessageSquare, 
      name: 'Telegram', 
      url: 'https://t.me/worhiph',
      color: 'hover:bg-blue-500'
    },
    { 
      icon: Youtube, 
      name: 'YouTube', 
      url: 'https://www.youtube.com/channel/UCsaef8WlOqN5X3z6BmES9ng',
      color: 'hover:bg-red-600'
    },
  ];

  // Contact Information - Updated with new details
  const contactInfo = [
    {
      icon: MapPin,
      text: 'Solab Suites, Futa South Gate Road, Akure',
      link: 'https://maps.google.com/?q=Solab+Suites+Futa+South+Gate+Road+Akure'
    },
    {
      icon: Phone,
      text: '+234 803 063 5000',
    },
   
    {
      icon: Mail,
      text: 'harvestworshiphouse12@gmail.com',
    },
   
  ];

  return (
    <footer className="relative text-white overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={backgroundImage}
          alt="Church background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-gray-900 via-gray-900/95 to-gray-900/90"></div>
        <div className="absolute inset-0 bg-linear-to-r from-amber-900/10 to-blue-900/10"></div>
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10">
        {/* Top Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            
            {/* Church Info Column */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold mb-2">
                  Harvest Worship House
                </h2>
                <p className="text-amber-300 font-semibold text-lg">
                  Where Faith Meets Family
                </p>
              </div>
              <p className="text-gray-300 leading-relaxed">
                A vibrant community dedicated to worship, fellowship, and transforming lives through Christ.
              </p>
              
              {/* Social Media */}
              <div className="pt-4">
                <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
                <div className="flex space-x-3">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`bg-gray-800 p-2.5 rounded-full transition-all duration-300 transform hover:scale-110 ${social.color}`}
                      aria-label={social.name}
                      title={social.name}
                    >
                      <social.icon className="h-5 w-5" />
                    </a>
                  ))}
                </div>
                <div className="mt-3 text-sm text-gray-400">
                  <p>Click icons to join our community groups</p>
                </div>
              </div>
            </div>

            {/* Quick Links Column */}
            <div>
              <h3 className="text-xl font-bold mb-6 pb-2 border-b border-amber-600/50">
                Quick Links
              </h3>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.path}
                      className="text-gray-300 hover:text-amber-300 hover:pl-2 transition-all duration-200 flex items-center group"
                    >
                      <span className="w-1.5 h-1.5 bg-amber-600 rounded-full opacity-0 group-hover:opacity-100 mr-2 transition-opacity"></span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Service Times Column */}
            <div className="space-y-8">
              {/* Service Times */}
              <div>
                <h3 className="text-xl font-bold mb-4 flex items-center">
                  <Clock className="mr-2 h-5 w-5 text-amber-400" />
                  Service Times
                </h3>
                <ul className="space-y-3">
                  {serviceTimes.map((service, index) => (
                    <li key={index} className="flex justify-between items-center">
                      <span className="text-gray-300 font-medium">{service.day}</span>
                      <span className="text-amber-300 font-semibold">{service.time}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact Info */}
              <div>
                <h3 className="text-xl font-bold mb-4">Contact Us</h3>
                <ul className="space-y-3">
                  {contactInfo.map((info, index) => (
                    <li key={index}>
                      <a
                        href={info.link}
                        className="flex items-start text-gray-300 hover:text-amber-300 transition-colors group"
                      >
                        <info.icon className="h-5 w-5 text-amber-400 mr-3 mt-0.5 shrink-0" />
                        <span className="group-hover:underline">{info.text}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div className="bg-gray-900/80 border-t border-b border-gray-800 py-8">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <h3 className="text-xl font-bold mb-2">Stay Connected</h3>
                <p className="text-gray-300">
                  Subscribe to our newsletter for updates, events, and encouragement.
                </p>
              </div>
              <form className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="px-4 py-3 bg-white/10 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-white placeholder-gray-400 grow md:w-64"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-amber-600 text-white font-semibold rounded-lg hover:bg-amber-700 transition-colors duration-200 shadow-md hover:shadow-lg"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="py-6 md:py-8 bg-gray-900/90">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              {/* Copyright */}
              <div className="text-center md:text-left">
                <p className="text-gray-400 text-sm md:text-base">
                  © {currentYear} Harvest Worship House. All rights reserved.
                </p>
                <p className="text-gray-500 text-xs md:text-sm mt-1">
                  Solab Suites, Futa South Gate Road, Akure
                </p>
                <p className="text-gray-500 text-xs mt-1">
                  Phone: 08030635000 | Email: harvestworshiphouse12@gmail.com
                </p>
              </div>

              {/* Made with love */}
              <div className="flex items-center text-gray-400 text-sm">
                <Heart className="h-4 w-4 text-red-500 mr-1 animate-pulse" />
                Made with love for God's glory
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;