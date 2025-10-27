'use client';

import { Play } from "lucide-react";
import { useState } from "react";

const Demos = () => {
  const [playingIndex, setPlayingIndex] = useState(null);

  const demos = [
    {
      title: "Hospitality",
      description: "AI voice agents handling hotel bookings and guest services",
      category: "Hotels & Restaurants",
    },
    {
      title: "Sports",
      description: "Automated appointment scheduling for sports facilities and teams",
      category: "Sports & Fitness",
    },
    {
      title: "Telecom",
      description: "Customer support and technical assistance for telecom services",
      category: "Telecommunications",
    },
    {
      title: "Education",
      description: "Handling student inquiries and administrative tasks",
      category: "Educational Institutions",
    },
    {
      title: "Healthcare",
      description: "Patient appointment scheduling and medical inquiries",
      category: "Medical Services",
    },
  ];

  const handlePlayPause = (index) => {
    if (playingIndex === index) {
      setPlayingIndex(null);
    } else {
      setPlayingIndex(index);
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            See <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">AI Voice Agents</span> in Action
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Watch real-world demonstrations of our AI voice agents across different industries
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-6xl mx-auto">
          {demos.map((demo, index) => (
            <div
              key={index}
              className="group relative bg-white border border-gray-200 rounded-xl p-4 hover:shadow-xl hover:border-purple-300 transition-all duration-300"
            >
              {/* Video placeholder with play button and wave animation */}
              <div className="relative aspect-video bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg mb-3 overflow-hidden">
                <div className="absolute inset-0 z-10 flex items-center justify-center">
                  <button
                    onClick={() => handlePlayPause(index)}
                    className="relative z-10 rounded-full w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center group-hover:scale-110 transition-all shadow-lg"
                  >
                    {playingIndex === index ? (
                      <div className="flex items-end gap-1 h-5">
                        <span className="w-1 rounded-sm bg-white animate-wave-1" style={{animation: 'wave 1s ease-in-out infinite'}}></span>
                        <span className="w-1 rounded-sm bg-white animate-wave-2" style={{animation: 'wave 1s ease-in-out 0.1s infinite'}}></span>
                        <span className="w-1 rounded-sm bg-white animate-wave-3" style={{animation: 'wave 1s ease-in-out 0.2s infinite'}}></span>
                        <span className="w-1 rounded-sm bg-white animate-wave" style={{animation: 'wave 1s ease-in-out 0.3s infinite'}}></span>
                      </div>
                    ) : (
                      <Play className="h-5 w-5 text-white ml-1" />
                    )}
                  </button>
                </div>
                {/* Decorative gradient overlay */}
                <div className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-br from-purple-600/10 to-transparent"></div>
              </div>

              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-purple-600 uppercase tracking-wide">
                  {demo.category}
                </div>
                <h3 className="text-base font-bold text-gray-900">{demo.title}</h3>
                <p className="text-sm text-gray-600 line-clamp-2">
                  {demo.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Demos;
