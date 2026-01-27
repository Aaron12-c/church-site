import React from 'react';
import { 
  Gift, 
  Banknote
} from 'lucide-react';

// Import the images
import image9 from '../assets/image9.jpg';
import image5 from '../assets/image5.jpg';

const Partnership = () => {
  // Bank transfer information
  const bankInfo = {
    accountName: 'Harvest Worship House Ministry',
    accountNumber: '4150034604',
    bankName: 'Fidelity Bank'
  };

  return (
    <div className="min-h-screen relative">
      {/* Background Image for entire page */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gray-900/70 z-10"></div>
        <img 
          src={image5}
          alt="Church Background"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* Hero Section with Local Image */}
      <section className="relative bg-gray-900 py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-linear-to-r from-gray-900/80 via-gray-900/70 to-gray-900/80 z-10"></div>
          <img 
            src={image9}
            alt="Harvest Worship House Ministry"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
        
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center p-3 bg-amber-500/20 rounded-2xl mb-6">
              <Gift className="h-12 w-12 text-amber-400" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Sow Into God's Kingdom
            </h1>
            <p className="text-xl md:text-2xl text-amber-300 mb-8">
              Your Seed Makes an Eternal Difference
            </p>
            <div className="max-w-2xl mx-auto">
              <p className="text-lg text-gray-200 mb-8">
                "Whoever sows generously will also reap generously. Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver."
              </p>
              <p className="text-amber-300 font-semibold">
                2 Corinthians 9:6-7
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Simple Giving Section */}
      <section className="relative py-12 md:py-16">
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Your Seed Advances God's Kingdom
            </h2>
            <p className="text-lg text-gray-200 mb-6">
              Every contribution helps us teach God's Word and make disciples. Sow generously and watch God multiply your seed.
            </p>
          </div>

          {/* Simple Call to Action */}
          <div className="bg-linear-to-r from-amber-600 to-amber-700 rounded-xl shadow-lg p-8 mb-12 text-center text-white bg-white/10 backdrop-blur-sm">
            <h3 className="text-2xl font-bold mb-6">Sow a Seed Today</h3>
            <p className="text-lg mb-8">
              Give as the Lord leads your heart. Every seed sown into this ministry helps spread the Gospel.
            </p>
            <div className="text-4xl mb-8"></div>
            <p className="text-amber-100 italic">
              "Give, and it will be given to you. A good measure, pressed down, shaken together and running over, will be poured into your lap." - Luke 6:38
            </p>
          </div>

          {/* Bank Transfer Section */}
          <div className="bg-linear-to-r from-gray-900/90 to-gray-800/90 rounded-xl shadow-lg p-8 text-white mb-12 backdrop-blur-sm">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center p-3 bg-amber-500/20 rounded-xl mb-4">
                <Banknote className="h-8 w-8 text-amber-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Sow Through Bank Transfer</h3>
              <p className="text-gray-300 mb-6">
                Transfer any amount God lays on your heart to our ministry account:
              </p>
            </div>

            <div className="bg-white/20 rounded-xl p-8 mb-8 backdrop-blur-sm">
              <div className="space-y-8">
                <div>
                  <div className="text-amber-300 mb-2 text-lg">Account Name</div>
                  <div className="font-bold text-3xl">{bankInfo.accountName}</div>
                </div>
                <div>
                  <div className="text-amber-300 mb-2 text-lg">Account Number</div>
                  <div className="font-bold text-5xl tracking-wider">{bankInfo.accountNumber}</div>
                </div>
                <div>
                  <div className="text-amber-300 mb-2 text-lg">Bank Name</div>
                  <div className="font-bold text-3xl">{bankInfo.bankName}</div>
                </div>
              </div>
            </div>

            <div className="text-center text-gray-300 bg-black/30 rounded-lg p-6 backdrop-blur-sm">
              <p className="mb-2">Thank you so much for partnering with the work of God:</p>
              <p className="font-medium text-amber-300 text-lg">God bless you </p>
              <p className="text-sm mt-4 text-gray-400">Grace be multiplied to you </p>
            </div>
          </div>

          {/* Final Encouragement */}
          <div className="bg-linear-to-r from-emerald-600/90 to-green-700/90 rounded-xl p-10 text-white text-center shadow-lg backdrop-blur-sm">
            <h3 className="text-2xl font-bold mb-6">God Will Bless Your Seed</h3>
            <p className="text-xl italic mb-8">
              "God is able to bless you abundantly, so that in all things at all times, having all that you need, you will abound in every good work."
            </p>
            <p className="font-bold text-2xl">
              2 Corinthians 9:8
            </p>
            <div className="mt-8 flex justify-center space-x-4 text-3xl">
             
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Partnership;