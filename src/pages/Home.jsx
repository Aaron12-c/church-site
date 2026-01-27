import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Calendar, 
  Users, 
  BookOpen,
  Clock,
  MapPin,
  Heart,
  Sparkles
} from 'lucide-react';
import hero1 from '../assets/hero.jpg';
import hero2 from '../assets/hero2.jpg';
import hero5 from '../assets/hero5.jpg';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Hero Slides with Images
  const slides = [
    {
      image: hero1,
      title: 'Welcome to Harvest Worship House',
      subtitle: 'Where Faith Meets Family',
      description: 'A vibrant community dedicated to worship, fellowship, and transforming lives through Christ.',
      verse: 'Psalm 100:2 - "Worship the LORD with gladness; come before him with joyful songs."'
    },
    {
      image: hero2,
      title: 'Experience God\'s Transforming Power',
      subtitle: 'Growing Together in Grace',
      description: 'Discover your purpose and grow in your relationship with Jesus Christ through authentic community.',
      verse: 'Hebrews 10:25 - "Let us not give up meeting together, but encourage one another."'
    },
    {
      image: hero5,
      title: 'A Place for Everyone',
      subtitle: 'Building Lives on God\'s Word',
      description: 'From children to seniors, everyone has a place to belong and grow at Harvest Worship House.',
      verse: 'Romans 12:2 - "Be transformed by the renewing of your mind."'
    }
  ];

  // Service Times - Updated with Monthly Prayer
  const serviceTimes = [
    {
      day: 'Sunday Worship Service',
      time: '9:00 AM - 11:00 AM',
      type: 'Church Auditorium',
      icon: Users,
      description: 'Uplifting worship and biblical teaching for the whole family',
      color: 'from-blue-600 to-indigo-700',
      frequency: 'Weekly'
    },
    {
      day: 'Wednesday Bible Study',
      time: '5:00 PM - 6:00 PM',
      type: 'Church Auditorium',
      icon: BookOpen,
      description: 'Deep dive into God\'s Word with practical application',
      color: 'from-emerald-600 to-teal-700',
      frequency: 'Weekly'
    },
    {
      day: 'Monthly Prayer Service',
      time: '7:00 AM - 9:00 AM',
      type: 'Church Auditorium',
      icon: Heart,
      description: 'Corporate prayer and intercession for breakthroughs',
      color: 'from-purple-600 to-violet-700',
      frequency: 'Monthly'
    }
  ];

  // Slider Functions
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Auto-play effect
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentSlide, isAutoPlaying]);

  // Program Card Component
  const ProgramCard = ({ program }) => {
    const Icon = program.icon;
    return (
      <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100">
        <div className="flex items-start mb-4 sm:mb-6">
          <div className={`p-2 sm:p-3 bg-linear-to-br ${program.color} rounded-xl mr-3 sm:mr-4`}>
            <Icon className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1 sm:mb-2">
              <span className={`px-2 sm:px-3 py-1 text-xs font-semibold rounded-full bg-linear-to-r ${program.color} text-white`}>
                {program.frequency}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-gray-900">
              {program.day}
            </h3>
          </div>
        </div>

        <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">{program.description}</p>

        <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
          <div className="flex items-center">
            <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500 mr-2 sm:mr-3" />
            <span className="text-sm sm:text-base font-medium text-gray-900">{program.time}</span>
          </div>
          
          <div className="flex items-center">
            <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500 mr-2 sm:mr-3" />
            <span className="text-sm sm:text-base text-gray-700">{program.type}</span>
          </div>
        </div>

        <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gray-100">
          <Link
            to={program.frequency === 'Monthly' ? '/prayer' : '/sermons'}
            className={`inline-flex items-center justify-center w-full py-2 sm:py-3 bg-linear-to-r ${program.color} text-white font-semibold text-sm sm:text-base rounded-lg transition-all duration-300 hover:opacity-90 hover:shadow-lg active:scale-95`}
          >
            Join Our Service
          </Link>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-blue-50 to-white">
      {/* Hero Slider Section - Updated with lighter overlay */}
      <section className="relative h-[70vh] sm:h-screen overflow-hidden">
        <div className="relative w-full h-full">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out ${
                index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              {/* Background Image with Lighter Overlay */}
              <div className="absolute inset-0">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover brightness-95"
                />
                {/* Lighter overlay - changed from 95/90 to 80/70 */}
                <div className="absolute inset-0 bg-linear-to-r from-gray-900/80 via-gray-800/70 to-gray-900/80"></div>
                <div className="absolute inset-0 bg-linear-to-t from-gray-900/60 via-gray-900/20 to-transparent"></div>
              </div>

              {/* Content - Centered Text */}
              <div className="relative z-20 h-full flex items-center justify-center px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto text-center">
                  {/* Verse - Centered */}
                  <div className="mb-6 sm:mb-8">
                    <div className="inline-flex items-center justify-center gap-2 bg-gray-800/60 backdrop-blur-sm px-4 py-3 sm:px-6 sm:py-4 rounded-xl border border-gray-700/50">
                      <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 text-blue-300" />
                      <p className="text-gray-200 text-sm sm:text-base md:text-lg font-medium italic">
                        {slide.verse}
                      </p>
                    </div>
                  </div>

                  {/* Title and Subtitle - Centered */}
                  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
                    {slide.title}
                  </h1>
                  
                  <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-amber-200 mb-4 sm:mb-6">
                    {slide.subtitle}
                  </h2>

                  {/* Description - Centered */}
                  <p className="text-base sm:text-lg md:text-xl text-gray-200 mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed">
                    {slide.description}
                  </p>

                  {/* CTA Buttons - Centered */}
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                    <Link
                      to="/sermons"
                      className="inline-flex items-center justify-center px-5 py-3 sm:px-7 sm:py-4 md:px-9 md:py-5 bg-linear-to-r from-amber-600 to-amber-700 text-white font-semibold text-sm sm:text-base md:text-lg rounded-xl hover:from-amber-700 hover:to-amber-800 transition-all duration-300 active:scale-95 shadow-lg hover:shadow-xl"
                    >
                      <Play className="mr-2 sm:mr-3 h-4 w-4 sm:h-5 sm:w-5" />
                      <span className="whitespace-nowrap">Download Our Sermons</span>
                    </Link>
                    
                    <Link
                      to="/contact"
                      className="inline-flex items-center justify-center px-5 py-3 sm:px-7 sm:py-4 md:px-9 md:py-5 bg-transparent border-2 border-white hover:bg-white/20 text-white font-semibold text-sm sm:text-base md:text-lg rounded-xl transition-all duration-300 active:scale-95"
                    >
                      <span className="whitespace-nowrap">Come And Worship With Us</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
          className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 z-30 bg-gray-800/70 backdrop-blur-sm hover:bg-gray-800/90 text-white p-2 sm:p-3 rounded-full transition-all duration-300 active:scale-95 border border-gray-700/50"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8" />
        </button>
        
        <button
          onClick={nextSlide}
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
          className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 z-30 bg-gray-800/70 backdrop-blur-sm hover:bg-gray-800/90 text-white p-2 sm:p-3 rounded-full transition-all duration-300 active:scale-95 border border-gray-700/50"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              onMouseEnter={() => setIsAutoPlaying(false)}
              onMouseLeave={() => setIsAutoPlaying(true)}
              className={`w-8 sm:w-12 h-1.5 rounded-full transition-all duration-300 active:scale-95 ${
                index === currentSlide
                  ? 'bg-linear-to-r from-amber-400 to-amber-500'
                  : 'bg-white/40 hover:bg-white/60'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Service Times Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-16">
            <div className="inline-flex items-center justify-center p-3 sm:p-4 bg-linear-to-br from-blue-500 to-indigo-600 rounded-2xl mb-4 sm:mb-6">
              <Calendar className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-white" />
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4">
              Join Us for Our Worship Services
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-2">
              Experience meaningful worship and biblical teaching at our weekly services and monthly prayer gatherings
            </p>
          </div>

          {/* Service Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-10 sm:mb-16">
            {serviceTimes.map((service, index) => (
              <ProgramCard key={index} program={service} />
            ))}
          </div>

          {/* Service Schedule Highlight */}
          <div className="bg-linear-to-r from-blue-50 to-indigo-50 rounded-2xl p-4 sm:p-6 md:p-8 border border-blue-200">
            <div className="text-center mb-6 sm:mb-8">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2 sm:mb-4">Weekly & Monthly Schedule</h3>
              <p className="text-sm sm:text-base text-gray-600">Join our vibrant community for worship, study, and prayer</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
              <div className="bg-white rounded-xl p-4 sm:p-6 text-center shadow-md">
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-linear-to-br from-blue-100 to-indigo-100 rounded-2xl mb-3 sm:mb-4">
                  <Users className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-blue-600" />
                </div>
                <h4 className="text-base sm:text-lg font-bold text-gray-900 mb-1 sm:mb-2">Sunday Worship</h4>
                <p className="text-blue-700 font-bold text-sm sm:text-base md:text-lg">9:00 AM - 11:00 AM</p>
                <p className="text-gray-600 text-xs sm:text-sm mt-1 sm:mt-2">Church Auditorium</p>
              </div>
              
              <div className="bg-white rounded-xl p-4 sm:p-6 text-center shadow-md">
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-linear-to-br from-emerald-100 to-teal-100 rounded-2xl mb-3 sm:mb-4">
                  <BookOpen className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-emerald-600" />
                </div>
                <h4 className="text-base sm:text-lg font-bold text-gray-900 mb-1 sm:mb-2">Wednesday Bible Study</h4>
                <p className="text-emerald-700 font-bold text-sm sm:text-base md:text-lg">5:00 PM - 6:00 PM</p>
                <p className="text-gray-600 text-xs sm:text-sm mt-1 sm:mt-2">Church Auditorium</p>
              </div>
              
              <div className="bg-white rounded-xl p-4 sm:p-6 text-center shadow-md">
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-linear-to-br from-purple-100 to-violet-100 rounded-2xl mb-3 sm:mb-4">
                  <Heart className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-purple-600" />
                </div>
                <h4 className="text-base sm:text-lg font-bold text-gray-900 mb-1 sm:mb-2">Monthly Prayer</h4>
                <p className="text-purple-700 font-bold text-sm sm:text-base md:text-lg">7:00 AM - 9:00 AM</p>
                <p className="text-gray-600 text-xs sm:text-sm mt-1 sm:mt-2">Church Auditorium</p>
              </div>
            </div>
            
            {/* Special Note for Prayer Service */}
            <div className="bg-linear-to-r from-purple-50 to-violet-50 rounded-xl p-4 sm:p-6 border border-purple-200">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
                <div className="p-2 sm:p-3 bg-linear-to-r from-purple-500 to-violet-600 rounded-xl">
                  <Heart className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="text-base sm:text-lg font-bold text-purple-900 mb-1">Monthly Prayer Service Reminder</h4>
                  <p className="text-purple-800 text-sm sm:text-base">
                    Join us every <span className="font-bold">first Saturday of the month</span> from <span className="font-bold">7:00 AM to 9:00 AM</span> for corporate prayer and intercession.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-12 sm:py-16 md:py-20 px-4 bg-linear-to-r from-gray-900 via-gray-800 to-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center p-3 sm:p-4 bg-linear-to-r from-gray-700/30 to-gray-600/30 rounded-2xl mb-4 sm:mb-6 border border-gray-700/30">
            <Heart className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-white" />
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
            Ready to Worship With Us?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-6 sm:mb-8 md:mb-10 max-w-3xl mx-auto px-2">
            Whether you're exploring faith, seeking prayer, or looking for a church home, 
            there's a place for you in our family.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-6 justify-center">
            <Link
              to="/sermons"
              className="inline-flex items-center justify-center px-4 py-3 sm:px-6 sm:py-3 md:px-8 md:py-4 bg-white text-gray-900 font-semibold text-sm sm:text-base md:text-lg rounded-xl hover:bg-gray-100 transition-all duration-300 active:scale-95 shadow-lg"
            >
              Worship With Us 
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;