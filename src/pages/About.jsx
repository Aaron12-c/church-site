import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Target, 
  Heart, 
  BookOpen, 
  Quote, 
  CheckCircle,
  ArrowRight,
  Globe
} from 'lucide-react';
import backgroundImage from '../assets/image10.jpg';
import pastorImage from '../assets/pastor image.jpg';

const About = () => {
  // Church values
  const values = [
    {
      icon: BookOpen,
      title: 'Biblical Foundation',
      description: 'Teaching the whole counsel of God as revealed in Scripture.',
      color: 'text-blue-600'
    },
    {
      icon: Globe,
      title: 'Global Mission',
      description: 'Reaching every nation with the Gospel of Jesus Christ.',
      color: 'text-amber-600'
    },
    {
      icon: Users,
      title: 'Disciple Making',
      description: 'Equipping believers to make disciples who make disciples.',
      color: 'text-green-600'
    },
    {
      icon: Heart,
      title: 'Authentic Worship',
      description: 'Genuine worship that honors God and transforms lives.',
      color: 'text-red-600'
    }
  ];

  // Beliefs
  const beliefs = [
    'We believe in one God, eternally existing in three persons: Father, Son, and Holy Spirit.',
    'We believe Jesus Christ is the Son of God, born of a virgin, crucified, and resurrected.',
    'We believe the Bible is the inspired, infallible Word of God.',
    'We believe salvation comes by grace through faith in Jesus Christ.',
    'We believe in the present ministry of the Holy Spirit.',
    'We believe in the spiritual unity of believers in our Lord Jesus Christ.'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Background Image */}
      <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={backgroundImage}
            alt="Church community background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-r from-gray-900/80 via-gray-900/70 to-gray-900/60"></div>
          <div className="absolute inset-0 bg-linear-to-t from-gray-900 via-gray-900/30 to-transparent"></div>
        </div>
        
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-3xl">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 md:mb-6 leading-tight">
                About Harvest Worship House
              </h1>
              <p className="text-xl sm:text-2xl md:text-3xl text-amber-300 font-semibold mb-6 md:mb-8">
                Teaching God's Word • Making Disciples
              </p>
              <p className="text-lg md:text-xl text-gray-200 max-w-2xl">
                A ministry dedicated to teaching the whole counsel of God and making disciples of all nations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Our Mission & Vision
              </h2>
              
              <div className="mt-8">
                <div className="bg-gray-900 text-white rounded-xl p-8">
                  <div className="flex items-start mb-6">
                    <Quote className="h-8 w-8 text-amber-400 mr-3 shrink-0" />
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">Our Mission</h3>
                      <p className="text-gray-300 text-lg">
                        Teaching the whole counsel of God throughout every nation.
                      </p>
                    </div>
                  </div>
                  
                  <div className="border-t border-gray-700 pt-6">
                    <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
                    <p className="text-gray-300 text-lg">
                      Making disciples of all nations.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 space-y-4">
                <p className="text-lg text-gray-600">
                  At Harvest Worship House, we are committed to fulfilling the Great Commission 
                  by teaching God's complete Word and equipping believers to make disciples 
                  across all nations and cultures.
                </p>
                <p className="text-lg text-gray-600">
                  Our focus is on biblical truth, disciple-making, and reaching the nations 
                  with the transformative message of Jesus Christ.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-amber-50 rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Worship Services</h3>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="bg-amber-100 text-amber-800 font-bold px-4 py-2 rounded-lg mr-4">
                      Sunday
                    </div>
                    <div className="pt-1">
                      <div className="w-4 h-4 bg-amber-500 rounded-full mb-2"></div>
                      <p className="text-gray-700 font-medium">9:00 AM - 11:00 AM</p>
                      <p className="text-gray-600">Main Worship Service</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-green-100 text-green-800 font-bold px-4 py-2 rounded-lg mr-4">
                      Wednesday
                    </div>
                    <div className="pt-1">
                      <div className="w-4 h-4 bg-green-500 rounded-full mb-2"></div>
                      <p className="text-gray-700 font-medium">5:00 PM - 6:00 PM</p>
                      <p className="text-gray-600">Bible Study</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-purple-100 text-purple-800 font-bold px-4 py-2 rounded-lg mr-4">
                      Monthly
                    </div>
                    <div className="pt-1">
                      <div className="w-4 h-4 bg-purple-500 rounded-full mb-2"></div>
                      <p className="text-gray-700 font-medium">7:00 AM - 9:00 AM</p>
                      <p className="text-gray-600">Prayer Service (First Saturday)</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 pt-6 border-t border-amber-200">
                  <p className="text-gray-600">
                    Join us for biblical teaching and disciple-making worship at our Church Auditorium.
                  </p>
                </div>
              </div>
              
              {/* Decorative element */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-500/10 rounded-full -z-10"></div>
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-amber-500/10 rounded-full -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-16 md:py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              These values drive our commitment to teaching God's Word and making disciples
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={index} 
                className="bg-gray-800 rounded-xl p-6 hover:bg-gray-700 transition-all duration-300 hover:transform hover:-translate-y-1"
              >
                <div className={`mb-4 ${value.color}`}>
                  <value.icon className="h-12 w-12" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                <p className="text-gray-300">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pastor Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              From Our Pastor
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A message about our commitment to God's Word and disciple-making
            </p>
          </div>
          
          {/* Pastor Highlight */}
          <div className="bg-gray-900 rounded-2xl p-8 md:p-12">
            <div className="grid lg:grid-cols-3 gap-8 items-center">
              <div className="lg:col-span-2">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  A Message From Our Pastor
                </h3>
                <p className="text-gray-300 text-lg mb-6">
                  "At Harvest Worship House, our primary focus is teaching the whole counsel of God 
                  and making disciples of all nations. We believe every believer is called to be a 
                  disciple-maker, and every nation needs to hear the complete Gospel message."
                </p>
                <p className="text-amber-300 font-semibold text-lg">
                 Harvest Worship House
                </p>
                <div className="mt-8">
                  <Link
                    to="/sermons"
                    className="inline-flex items-center justify-center px-6 py-3 bg-amber-600 text-white font-semibold rounded-lg hover:bg-amber-700 transition-colors"
                  >
                    Listen to Biblical Teaching
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </div>
              </div>
              <div className="relative">
                <img
                  src={pastorImage}
                  alt="Pastor"
                  className="rounded-xl shadow-2xl w-full h-auto"
                />
                <div className="absolute -bottom-4 -right-4 bg-amber-600 text-white px-4 py-2 rounded-lg">
                  Pastor Ayeni Michael
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Beliefs Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              What We Believe
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
              Our doctrinal foundation for teaching God's Word and making disciples
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="space-y-6">
                {beliefs.map((belief, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-0.5 shrink-0" />
                    <p className="text-gray-700 text-lg">{belief}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-10 pt-8 border-t border-gray-200 text-center">
                <p className="text-gray-600 text-lg">
                  These foundational beliefs guide our teaching of God's Word 
                  and our mission to make disciples of all nations.
                </p>
              </div>
            </div>
            
            <div className="mt-12 grid md:grid-cols-3 gap-6">
              <div className="bg-blue-50 rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">Sunday</div>
                <p className="text-gray-700 font-semibold">9:00 AM - 11:00 AM</p>
                <p className="text-gray-600">Worship & Teaching</p>
              </div>
              
              <div className="bg-green-50 rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">Wednesday</div>
                <p className="text-gray-700 font-semibold">5:00 PM - 6:00 PM</p>
                <p className="text-gray-600">Bible Study</p>
              </div>
              
              <div className="bg-purple-50 rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">Monthly</div>
                <p className="text-gray-700 font-semibold">7:00 AM - 9:00 AM</p>
                <p className="text-gray-600">Prayer Service</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 md:py-24 bg-linear-to-r from-gray-900 via-gray-800 to-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Join Our Disciple-Making Ministry
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mb-10">
            Experience biblical teaching and join us in making disciples of all nations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/sermons"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 font-bold text-lg rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
            >
              Listen to Teaching
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-linear-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold text-lg rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Join Our Ministry
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;