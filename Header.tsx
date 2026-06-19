import { useState } from 'react';
import { AlertTriangle, Mountain, CloudRain, Droplets, Wind, Bell, Activity } from 'lucide-react';

export default function Header() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useState(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  });

  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-red-900 via-red-800 to-orange-900 text-white">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-400 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-400 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/20">
                  <Mountain className="w-8 h-8 sm:w-10 sm:h-10 text-yellow-300" />
                </div>
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center animate-pulse">
                  <Bell className="w-3 h-3" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
                  Landslide Emergency
                </h1>
                <p className="text-red-200 text-sm sm:text-base mt-0.5">
                  Real-time Monitoring & Weather Dashboard
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/10">
              <Activity className="w-5 h-5 text-green-400 animate-pulse" />
              <div>
                <p className="text-xs text-red-200">Last Updated</p>
                <p className="text-sm font-semibold">
                  {currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { icon: AlertTriangle, label: 'Active Alerts', value: '5', color: 'text-red-300' },
              { icon: CloudRain, label: 'Rainfall Today', value: '127mm', color: 'text-blue-300' },
              { icon: Droplets, label: 'Soil Saturation', value: '78%', color: 'text-yellow-300' },
              { icon: Wind, label: 'Wind Speed', value: '45 km/h', color: 'text-white' },
            ].map((stat, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/10">
                <div className="flex items-center gap-2 mb-1">
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                  <span className="text-xs text-red-200">{stat.label}</span>
                </div>
                <p className="text-xl sm:text-2xl font-bold">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
