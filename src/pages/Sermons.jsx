import React from 'react';
import { 
  ExternalLink,
  MessageSquare,
  Share2,
  Heart,
  Users,
  BookOpen,
  MessageCircle,
  Youtube,
  Facebook,
  ArrowRight,
  Download
} from 'lucide-react';
import backgroundImage from '../assets/image 3.jpg';

const Sermons = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-[50vh] bg-gray-900">
        <div className="absolute inset-0">
          <img
            src={backgroundImage}
            alt="Bible and cross background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gray-900/70"></div>
        </div>
        
        <div className="relative h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
            <div className="max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Grow in God's Word
              </h1>
              <p className="text-xl md:text-2xl text-amber-300 mb-6">
                Access Biblical Teaching for Your Spiritual Journey
              </p>
              <p className="text-lg text-gray-200 mb-8">
                Join our community and stay connected with life-changing messages
              </p>
              <a
                href="https://t.me/worhiph"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-8 py-3 bg-amber-600 text-white font-medium rounded-lg hover:bg-amber-700 transition-colors text-lg"
              >
                <MessageSquare className="h-6 w-6 mr-2" />
                Get Messages on Telegram
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Telegram Download Section */}
      <div className="py-12 md:py-16 bg-linear-to-br from-amber-50 to-amber-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-amber-100 rounded-2xl">
                <MessageSquare className="h-12 w-12 text-amber-600" />
              </div>
            </div>
            
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Download All Messages on Telegram
            </h2>
            
            <div className="space-y-6 mb-8">
              <p className="text-gray-600 text-lg">
                We've moved all our sermons and teachings to our Telegram channel for easy access and instant updates.
              </p>
              
              <div className="bg-amber-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Why Telegram?</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-start">
                    <div className="p-2 bg-white rounded-lg mr-3">
                      <Download className="h-5 w-5 text-amber-600" />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">Instant Downloads</div>
                      <div className="text-gray-600 text-sm">Access all messages anytime</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="p-2 bg-white rounded-lg mr-3">
                      <MessageCircle className="h-5 w-5 text-amber-600" />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">Direct Notifications</div>
                      <div className="text-gray-600 text-sm">Get alerts for new messages</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="p-2 bg-white rounded-lg mr-3">
                      <Share2 className="h-5 w-5 text-amber-600" />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">Easy Sharing</div>
                      <div className="text-gray-600 text-sm">Share messages with friends</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="p-2 bg-white rounded-lg mr-3">
                      <BookOpen className="h-5 w-5 text-amber-600" />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">Complete Library</div>
                      <div className="text-gray-600 text-sm">All past messages available</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <a
              href="https://t.me/worhiph"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-10 py-4 bg-amber-600 text-white font-bold text-lg rounded-lg hover:bg-amber-700 transition-colors shadow-lg hover:shadow-xl"
            >
              <MessageSquare className="h-6 w-6 mr-3" />
              Join Our Telegram Channel
              <ExternalLink className="ml-3 h-5 w-5" />
            </a>
            
            <p className="text-gray-500 text-sm mt-4">
              Click above to get immediate access to all our messages
            </p>
          </div>
        </div>
      </div>

      {/* Social Media Connect Section */}
      <div className="py-12 md:py-16 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Connect With Us on Social Media
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Stay updated with our latest messages, events, and encouragement on all our platforms
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {/* Telegram Card */}
            <a
              href="https://t.me/worhiph"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-800 rounded-xl p-6 hover:bg-gray-700 transition-colors text-white text-center group"
            >
              <div className="bg-blue-500/20 p-4 rounded-2xl inline-flex mb-4">
                <MessageSquare className="h-8 w-8 text-blue-400" />
              </div>
              <h3 className="text-lg font-bold mb-2">Telegram</h3>
              <p className="text-gray-400 text-sm">All sermons & messages</p>
              <div className="mt-4 text-blue-400 group-hover:text-blue-300 font-medium flex items-center justify-center">
                Join Channel
                <ArrowRight className="ml-2 h-4 w-4" />
              </div>
            </a>

            {/* WhatsApp Card */}
            <a
              href="https://chat.whatsapp.com/BY6rYwHBV9D6Yligky2Mj2"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-800 rounded-xl p-6 hover:bg-gray-700 transition-colors text-white text-center group"
            >
              <div className="bg-green-500/20 p-4 rounded-2xl inline-flex mb-4">
                <MessageCircle className="h-8 w-8 text-green-400" />
              </div>
              <h3 className="text-lg font-bold mb-2">WhatsApp</h3>
              <p className="text-gray-400 text-sm">Community & prayer</p>
              <div className="mt-4 text-green-400 group-hover:text-green-300 font-medium flex items-center justify-center">
                Join Group
                <ArrowRight className="ml-2 h-4 w-4" />
              </div>
            </a>

            {/* YouTube Card */}
            <a
              href="https://www.youtube.com/channel/UCsaef8WlOqN5X3z6BmES9ng"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-800 rounded-xl p-6 hover:bg-gray-700 transition-colors text-white text-center group"
            >
              <div className="bg-red-500/20 p-4 rounded-2xl inline-flex mb-4">
                <Youtube className="h-8 w-8 text-red-400" />
              </div>
              <h3 className="text-lg font-bold mb-2">YouTube</h3>
              <p className="text-gray-400 text-sm">Video messages & worship</p>
              <div className="mt-4 text-red-400 group-hover:text-red-300 font-medium flex items-center justify-center">
                Subscribe
                <ArrowRight className="ml-2 h-4 w-4" />
              </div>
            </a>

            {/* Facebook Card */}
            <a
              href="https://web.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-800 rounded-xl p-6 hover:bg-gray-700 transition-colors text-white text-center group"
            >
              <div className="bg-blue-600/20 p-4 rounded-2xl inline-flex mb-4">
                <Facebook className="h-8 w-8 text-blue-500" />
              </div>
              <h3 className="text-lg font-bold mb-2">Facebook</h3>
              <p className="text-gray-400 text-sm">Updates & community</p>
              <div className="mt-4 text-blue-500 group-hover:text-blue-400 font-medium flex items-center justify-center">
                Follow Page
                <ArrowRight className="ml-2 h-4 w-4" />
              </div>
            </a>
          </div>

          <div className="bg-gray-800/50 rounded-xl p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center justify-center">
              <Heart className="h-6 w-6 text-amber-400 mr-2" />
              Why Stay Connected?
            </h3>
            <div className="space-y-4 text-gray-300 text-left">
              <div className="flex items-start">
                <div className="bg-amber-600 rounded-full p-1 mr-3 mt-1">
                  <Heart className="h-4 w-4 text-white" />
                </div>
                <p>Receive daily encouragement and biblical wisdom</p>
              </div>
              <div className="flex items-start">
                <div className="bg-amber-600 rounded-full p-1 mr-3 mt-1">
                  <Users className="h-4 w-4 text-white" />
                </div>
                <p>Join a community of believers growing together</p>
              </div>
              <div className="flex items-start">
                <div className="bg-amber-600 rounded-full p-1 mr-3 mt-1">
                  <BookOpen className="h-4 w-4 text-white" />
                </div>
                <p>Access teachings that transform your spiritual life</p>
              </div>
              <div className="flex items-start">
                <div className="bg-amber-600 rounded-full p-1 mr-3 mt-1">
                  <MessageCircle className="h-4 w-4 text-white" />
                </div>
                <p>Stay updated with events, programs, and gatherings</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Final Call to Action */}
      <div className="py-16 bg-linear-to-r from-amber-600 to-amber-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Start Your Spiritual Growth Journey Today
          </h2>
          <p className="text-xl text-amber-100 mb-10 max-w-2xl mx-auto">
            Join thousands who are growing in faith through our teachings
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              href="https://t.me/worhiph"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-10 py-4 bg-white text-amber-700 font-bold text-lg rounded-lg hover:bg-gray-100 transition-colors shadow-xl"
            >
              <MessageSquare className="h-6 w-6 mr-3" />
              Download Messages on Telegram
            </a>
            
            <p className="text-amber-200 font-medium">
              or follow us on all platforms for daily inspiration
            </p>
          </div>
          
          <div className="mt-10 flex justify-center space-x-6">
            <a href="https://web.facebook.com/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-amber-200">
              <Facebook className="h-6 w-6" />
            </a>
            <a href="https://chat.whatsapp.com/BY6rYwHBV9D6Yligky2Mj2" target="_blank" rel="noopener noreferrer" className="text-white hover:text-amber-200">
              <MessageCircle className="h-6 w-6" />
            </a>
            <a href="https://t.me/worhiph" target="_blank" rel="noopener noreferrer" className="text-white hover:text-amber-200">
              <MessageSquare className="h-6 w-6" />
            </a>
            <a href="https://www.youtube.com/channel/UCsaef8WlOqN5X3z6BmES9ng" target="_blank" rel="noopener noreferrer" className="text-white hover:text-amber-200">
              <Youtube className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sermons;