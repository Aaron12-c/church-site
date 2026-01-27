import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Calendar, MapPin } from 'lucide-react';
import hero1 from '../assets/hero.jpg';
import hero2 from '../assets/hero2.jpg';
import hero5 from '../assets/hero5.jpg';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const slides = [
    {
      image: hero1,
      title: 'Welcome to Harvest Worship House',
      subtitle: 'A Place of Divine Encounter',
      description: 'Join us for worship, fellowship, and transformation in God\'s presence.',
      cta: 'Join Our Service',
      ctaLink: '/contact',
      verse: 'Psalm 100:2 - "Worship the LORD with gladness; come before him with joyful songs."'
    },
    {
      image: hero2,
      title: 'Experience God\'s Love',
      subtitle: 'Growing Together in Faith',
      description: 'Building a community that loves God and serves people with purpose.',
      cta: 'Learn About Us',
      ctaLink: '/about',
      verse: 'Hebrews 10:25 - "Not giving up meeting together, as some are in the habit of doing, but encouraging one another."'
    },
    {
      image: hero5,
      title: 'Transforming Lives',
      subtitle: 'Through God\'s Word',
      description: 'Discover your purpose and grow in your relationship with Jesus Christ.',
      cta: 'Watch Sermons',
      ctaLink: '/sermons',
      verse: 'Romans 12:2 - "Do not conform to the pattern of this world, but be transformed by the renewing of your mind."'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentSlide, isAutoPlaying]);

  // Service information
  const serviceTimes = [
    { day: 'Sunday Morning', time: '9:00 AM - 11:00 AM', type: 'Main Service' },
    { day: 'Sunday Evening', time: '5:00 PM - 7:00 PM', type: 'Youth Service' },
    { day: 'Wednesday', time: '7:00 PM - 8:30 PM', type: 'Bible Study' },
  ];

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Slides Container */}
      <div className="relative w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            {/* Background Image with Overlay */}
            <div className="absolute inset-0">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-r from-gray-900/80 via-gray-900/60 to-gray-900/40"></div>
              <div className="absolute inset-0 bg-linear-to-t from-gray-900 via-gray-900/20 to-transparent"></div>
            </div>

            {/* Content */}
            <div className="relative z-20 h-full flex flex-col justify-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
              <div className="max-w-3xl">
                {/* Verse */}
                <div className="mb-6 md:mb-8">
                  <p className="text-amber-400 text-sm md:text-base font-medium italic">
                    {slide.verse}
                  </p>
                </div>

                {/* Title and Subtitle */}
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 md:mb-6 leading-tight">
                  {slide.title}
                </h1>
                
                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-amber-300 mb-4 md:mb-6">
                  {slide.subtitle}
                </h2>

                {/* Description */}
                <p className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-8 md:mb-10 max-w-2xl">
                  {slide.description}
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href={slide.ctaLink}
                    className="inline-flex items-center justify-center px-6 py-3 md:px-8 md:py-4 bg-amber-600 text-white font-bold text-base md:text-lg rounded-lg hover:bg-amber-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                  >
                    {slide.cta}
                  </a>
                  
                  <a
                    href="/sermons"
                    className="inline-flex items-center justify-center px-6 py-3 md:px-8 md:py-4 bg-transparent border-2 border-white text-white font-bold text-base md:text-lg rounded-lg hover:bg-white/10 transition-all duration-300"
                  >
                    <Play className="mr-2 h-5 w-5" />
                    Watch Live
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Service Times Sidebar - Desktop */}
      <div className="hidden lg:block absolute right-0 top-1/2 transform -translate-y-1/2 z-30 bg-gray-900/90 backdrop-blur-sm p-6 rounded-l-lg shadow-2xl">
        <h3 className="text-white text-xl font-bold mb-4 flex items-center">
          <Calendar className="mr-2 h-5 w-5 text-amber-400" />
          Service Times
        </h3>
        <div className="space-y-4">
          {serviceTimes.map((service, index) => (
            <div key={index} className="text-white">
              <div className="flex items-center mb-1">
                <MapPin className="h-4 w-4 text-amber-400 mr-2" />
                <span className="font-semibold text-amber-300">{service.day}</span>
              </div>
              <p className="text-lg font-bold">{service.time}</p>
              <p className="text-sm text-gray-300">{service.type}</p>
            </div>
          ))}
        </div>
        <a
          href="/contact"
          className="mt-6 block text-center py-2 px-4 bg-amber-600 text-white font-semibold rounded hover:bg-amber-700 transition-colors"
        >
          Get Directions
        </a>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-30 bg-gray-900/70 hover:bg-gray-900/90 text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6 sm:h-8 sm:w-8" />
      </button>
      
      <button
        onClick={nextSlide}
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-30 bg-gray-900/70 hover:bg-gray-900/90 text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6 sm:h-8 sm:w-8" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
            className={`h-3 w-3 sm:h-4 sm:w-4 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-amber-500 scale-125'
                : 'bg-white/50 hover:bg-white/80'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Mobile Service Times */}
      <div className="lg:hidden absolute bottom-0 left-0 right-0 bg-gray-900/90 backdrop-blur-sm z-30 p-4">
        <h3 className="text-white text-lg font-bold mb-3 flex items-center justify-center">
          <Calendar className="mr-2 h-5 w-5 text-amber-400" />
          Service Times
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {serviceTimes.map((service, index) => (
            <div key={index} className="text-center text-white p-2 bg-gray-800/50 rounded">
              <p className="font-semibold text-amber-300 text-sm">{service.day}</p>
              <p className="font-bold">{service.time}</p>
              <p className="text-xs text-gray-300">{service.type}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 right-4 z-30 hidden md:block">
        <div className="flex flex-col items-center text-white/70">
          <span className="text-sm mb-2">Scroll</span>
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-amber-400 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;