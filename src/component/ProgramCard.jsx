import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar,
  Clock,
  MapPin,
  Users,
  ArrowRight,
  ChevronRight,
  Heart,
  BookOpen,
  Music,
  Target,
  Star
} from 'lucide-react';
import backgroundImage from '../assets/image6.jpg';
import image1 from '../assets/image1.jpg';
import image2 from '../assets/image 2.jpg';
import image3 from '../assets/image 3.jpg';

// Program images mapping
const programImages = {
  'sunday-service': image1,
  'bible-study': image2,
  'youth-ministry': image3,
  'default': image1
};

// Icon mapping for program types
const programIcons = {
  'sunday-service': Users,
  'bible-study': BookOpen,
  'youth-ministry': Heart,
  'worship': Music,
  'outreach': Target,
  'prayer': Star
};

const ProgramCard = ({ program, variant = 'default' }) => {
  // Sample program data structure
  const programData = program || {
    id: 1,
    title: 'Sunday Worship Service',
    description: 'Join us for uplifting worship and biblical teaching every Sunday morning. Experience God\'s presence in a welcoming community.',
    type: 'sunday-service',
    time: 'Sundays 9:00 AM & 11:00 AM',
    location: 'Main Sanctuary',
    ageGroup: 'All Ages',
    category: 'Weekly Service',
    duration: '2 hours',
    leader: 'Pastor John Smith',
    capacity: '200+',
    featured: true,
    link: '/sermons',
    tags: ['Worship', 'Teaching', 'Community']
  };

  const ProgramIcon = programIcons[programData.type] || Users;
  const programImage = programImages[programData.type] || programImages.default;

  // Different variants for different uses
  const variants = {
    default: {
      container: 'bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-amber-200',
      imageHeight: 'h-48',
      contentPadding: 'p-6',
      showFullInfo: true,
      showImage: true,
      showTags: true,
      showMeta: true
    },
    compact: {
      container: 'bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100',
      imageHeight: 'h-32',
      contentPadding: 'p-4',
      showFullInfo: false,
      showImage: true,
      showTags: false,
      showMeta: true
    },
    featured: {
      container: 'bg-gradient-to-br from-amber-50 to-white rounded-2xl shadow-xl overflow-hidden border border-amber-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1',
      imageHeight: 'h-56',
      contentPadding: 'p-8',
      showFullInfo: true,
      showImage: true,
      showTags: true,
      showMeta: true
    },
    minimal: {
      container: 'bg-gray-50 rounded-lg p-4 hover:bg-white hover:shadow-md transition-all duration-300 border border-transparent hover:border-amber-200',
      imageHeight: 'hidden',
      contentPadding: 'p-0',
      showFullInfo: false,
      showImage: false,
      showTags: false,
      showMeta: false
    }
  };

  const currentVariant = variants[variant] || variants.default;

  return (
    <div className={`${currentVariant.container} group`}>
      {/* Background Image for Featured Cards */}
      {variant === 'featured' && (
        <div className="absolute inset-0 opacity-5">
          <img
            src={backgroundImage}
            alt="Pattern background"
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Card Content */}
      <div className="relative">
        {/* Program Image */}
        {currentVariant.showImage && (
          <div className={`${currentVariant.imageHeight} overflow-hidden relative`}>
            <img
              src={programImage}
              alt={programData.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            
            {/* Featured Badge */}
            {programData.featured && (
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-amber-600 text-white text-xs font-bold rounded-full uppercase tracking-wider">
                  Featured
                </span>
              </div>
            )}

            {/* Category Badge */}
            <div className="absolute top-4 right-4">
              <span className="px-3 py-1 bg-gray-900/80 text-white text-xs font-semibold rounded-full backdrop-blur-sm">
                {programData.category}
              </span>
            </div>

            {/* Age Group Badge */}
            <div className="absolute bottom-4 left-4">
              <span className="px-3 py-1 bg-white/90 text-gray-800 text-xs font-medium rounded-full">
                {programData.ageGroup}
              </span>
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
        )}

        {/* Card Body */}
        <div className={currentVariant.contentPadding}>
          {/* Header */}
          <div className="mb-4">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center">
                <div className={`p-2 rounded-lg mr-3 ${
                  variant === 'featured' ? 'bg-amber-100' : 'bg-gray-100'
                }`}>
                  <ProgramIcon className={`h-5 w-5 ${
                    variant === 'featured' ? 'text-amber-600' : 'text-gray-700'
                  }`} />
                </div>
                <h3 className={`font-bold ${
                  variant === 'featured' 
                    ? 'text-2xl text-gray-900' 
                    : variant === 'compact'
                    ? 'text-lg text-gray-900'
                    : 'text-xl text-gray-900'
                }`}>
                  {programData.title}
                </h3>
              </div>
              
              {variant === 'minimal' && (
                <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-amber-600 transition-colors" />
              )}
            </div>

            {/* Tags */}
            {currentVariant.showTags && programData.tags && (
              <div className="flex flex-wrap gap-2 mt-2">
                {programData.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Description */}
          {currentVariant.showFullInfo && (
            <p className="text-gray-600 mb-4 leading-relaxed">
              {programData.description}
            </p>
          )}

          {/* Metadata */}
          {currentVariant.showMeta && (
            <div className="space-y-3 mb-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-center text-gray-600">
                  <Clock className="h-4 w-4 mr-2 text-gray-400" />
                  <span className="text-sm font-medium">{programData.time}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                  <span className="text-sm font-medium">{programData.location}</span>
                </div>
              </div>
              
              {currentVariant.showFullInfo && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="flex items-center text-gray-600">
                      <Users className="h-4 w-4 mr-2 text-gray-400" />
                      <span className="text-sm">Leader: {programData.leader}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                      <span className="text-sm">Duration: {programData.duration}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between text-gray-600">
                    <div className="flex items-center">
                      <span className="text-sm font-medium">Capacity:</span>
                      <span className="ml-2 text-sm">{programData.capacity}</span>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <Link
              to={programData.link || '#'}
              className={`inline-flex items-center font-semibold ${
                variant === 'featured'
                  ? 'text-amber-600 hover:text-amber-700'
                  : 'text-gray-700 hover:text-amber-600'
              } transition-colors group/link`}
            >
              Learn More
              <ArrowRight className="ml-2 h-4 w-4 transform group-hover/link:translate-x-1 transition-transform" />
            </Link>
            
            {currentVariant.showFullInfo && (
              <button className="px-4 py-2 bg-gray-900 text-white text-sm font-semibold rounded-lg hover:bg-gray-800 transition-colors">
                Register Now
              </button>
            )}
          </div>

          {/* Quick Actions for Minimal Variant */}
          {variant === 'minimal' && (
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-200">
              <div className="flex items-center text-sm text-gray-500">
                <Clock className="h-3 w-3 mr-1" />
                {programData.time.split(' ')[0]} {/* Just show day */}
              </div>
              <div className="text-xs text-gray-400">
                {programData.location.split(' ')[0]} {/* Just show first word */}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Additional component for Program Grid
export const ProgramGrid = ({ programs, variant = 'default', columns = 3 }) => {
  const gridColumns = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
  };

  return (
    <div className={`grid ${gridColumns[columns]} gap-6 md:gap-8`}>
      {programs.map((program) => (
        <ProgramCard 
          key={program.id} 
          program={program} 
          variant={variant}
        />
      ))}
    </div>
  );
};

// Additional component for Featured Program
export const FeaturedProgram = ({ program }) => {
  return (
    <div className="relative rounded-3xl overflow-hidden shadow-2xl">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={backgroundImage}
          alt="Featured program background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/80 to-gray-900/60"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-amber-900/20 via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 p-8 md:p-12">
        <div className="max-w-2xl">
          {/* Featured Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-amber-600 text-white font-bold text-sm rounded-full mb-6">
            <Star className="h-3 w-3 mr-2" />
            FEATURED PROGRAM
          </div>

          {/* Title */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            {program.title}
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-200 mb-8">
            {program.description}
          </p>

          {/* Metadata */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="flex items-center">
              <Calendar className="h-5 w-5 text-amber-400 mr-3" />
              <div>
                <div className="text-sm text-gray-300">When</div>
                <div className="text-white font-semibold">{program.time}</div>
              </div>
            </div>
            <div className="flex items-center">
              <MapPin className="h-5 w-5 text-amber-400 mr-3" />
              <div>
                <div className="text-sm text-gray-300">Where</div>
                <div className="text-white font-semibold">{program.location}</div>
              </div>
            </div>
            <div className="flex items-center">
              <Users className="h-5 w-5 text-amber-400 mr-3" />
              <div>
                <div className="text-sm text-gray-300">For</div>
                <div className="text-white font-semibold">{program.ageGroup}</div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to={program.link}
              className="inline-flex items-center justify-center px-8 py-4 bg-amber-600 text-white font-bold text-lg rounded-lg hover:bg-amber-700 transition-colors shadow-lg hover:shadow-xl"
            >
              Join Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to={`/programs/${program.id}`}
              className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white text-white font-bold text-lg rounded-lg hover:bg-white/10 transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgramCard;