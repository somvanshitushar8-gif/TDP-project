import { useState } from 'react';
import Header from './components/Header';
import LandslideAlertPanel from './components/LandslideAlertPanel';
import WeatherPanel from './components/WeatherPanel';
import EmergencyNumbers from './components/EmergencyNumbers';
import SafetyTips from './components/SafetyTips';
import RegionRiskMap from './components/RegionRiskMap';
import { alerts as initialAlerts, regions, emergencyNumbers, Alert } from './data/emergencyData';
import { Search, Mountain, CloudRain, Phone, ShieldCheck, Bell } from 'lucide-react';

type TabType = 'alerts' | 'weather' | 'regions' | 'numbers' | 'safety';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('alerts');
  const [alerts, setAlerts] = useState<Alert[]>(initialAlerts);
  const [selectedRegion, setSelectedRegion] = useState('west');
  const [city, setCity] = useState('Seattle');
  const [mobileCity, setMobileCity] = useState('');

  const handleDismissAlert = (id: string) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
  };

  const handleCitySearch = () => {
    if (mobileCity.trim()) {
      setCity(mobileCity.trim());
      setMobileCity('');
    }
  };

  const tabs: { id: TabType; label: string; icon: typeof Bell; badge?: number }[] = [
    { id: 'alerts', label: 'Alerts', icon: Bell, badge: alerts.length },
    { id: 'weather', label: 'Weather', icon: CloudRain },
    { id: 'regions', label: 'Regions', icon: Mountain },
    { id: 'numbers', label: 'Emergency', icon: Phone },
    { id: 'safety', label: 'Safety Tips', icon: ShieldCheck },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Tab Navigation */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-1 overflow-x-auto py-2 scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'bg-gray-900 text-white shadow-md'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
                {tab.badge !== undefined && (
                  <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                    activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-red-100 text-red-600'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            {(activeTab === 'alerts' || activeTab === 'weather') && (
              <LandslideAlertPanel alerts={alerts} onDismiss={handleDismissAlert} />
            )}

            {(activeTab === 'weather' || activeTab === 'alerts') && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={mobileCity}
                      onChange={(e) => setMobileCity(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleCitySearch()}
                      placeholder="Search city for weather..."
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <button
                    onClick={handleCitySearch}
                    className="px-4 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700 transition-colors"
                  >
                    Search
                  </button>
                </div>
                <WeatherPanel city={city} />
              </div>
            )}

            {activeTab === 'numbers' && (
              <EmergencyNumbers numbers={emergencyNumbers} />
            )}

            {activeTab === 'safety' && (
              <SafetyTips />
            )}
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {(activeTab === 'regions' || activeTab === 'alerts') && (
              <RegionRiskMap regions={regions} selectedRegion={selectedRegion} onSelect={setSelectedRegion} />
            )}

            {activeTab === 'weather' && (
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
                <h3 className="font-bold text-gray-800 mb-3">Weather & Landslide Risk</h3>
                <div className="space-y-3">
                  <div className="bg-white rounded-xl p-4 border border-blue-100">
                    <div className="flex items-center gap-2 mb-2">
                      <CloudRain className="w-5 h-5 text-blue-500" />
                      <p className="font-semibold text-sm text-gray-700">Rainfall Impact</p>
                    </div>
                    <p className="text-sm text-gray-600">Heavy rainfall ({'>'}100mm/24h) significantly increases landslide risk. Current conditions show elevated danger in western and northern regions.</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 border border-orange-100">
                    <div className="flex items-center gap-2 mb-2">
                      <Mountain className="w-5 h-5 text-orange-500" />
                      <p className="font-semibold text-sm text-gray-700">Topography Alert</p>
                    </div>
                    <p className="text-sm text-gray-600">Steep slopes ({'>'}30°) combined with saturated soil create critical instability. Areas with previous landslide history are at highest risk.</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 border border-green-100">
                    <div className="flex items-center gap-2 mb-2">
                      <ShieldCheck className="w-5 h-5 text-green-500" />
                      <p className="font-semibold text-sm text-gray-700">Preparedness Check</p>
                    </div>
                    <p className="text-sm text-gray-600">Ensure emergency kits are stocked, evacuation routes are clear, and all family members know the meeting point. Review safety tips regularly.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'alerts' && (
              <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 border border-red-100">
                <h3 className="font-bold text-gray-800 mb-3">Emergency Quick Actions</h3>
                <div className="space-y-2">
                  <a href="tel:911" className="flex items-center gap-3 bg-red-600 text-white rounded-xl p-4 hover:bg-red-700 transition-colors">
                    <Phone className="w-5 h-5" />
                    <div>
                      <p className="font-bold text-lg">911</p>
                      <p className="text-sm text-red-100">Emergency Services</p>
                    </div>
                  </a>
                  <a href="tel:18008278888" className="flex items-center gap-3 bg-white text-gray-800 rounded-xl p-4 border border-gray-200 hover:bg-gray-50 transition-colors">
                    <Phone className="w-5 h-5 text-blue-500" />
                    <div>
                      <p className="font-bold">1-800-827-8888</p>
                      <p className="text-sm text-gray-500">FEMA Disaster Assistance</p>
                    </div>
                  </a>
                </div>
              </div>
            )}

            {activeTab === 'safety' && (
              <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl p-6 border border-violet-100">
                <h3 className="font-bold text-gray-800 mb-3">Emergency Kit Essentials</h3>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    'Water (1 gallon/day)', 'Non-perishable food', 'First aid kit',
                    'Flashlight & batteries', 'Battery radio', 'Whistle',
                    'Dust mask', 'Moist towelettes', 'Wrench/pliers',
                    'Prescription meds', 'Important docs', 'Phone charger',
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 border border-violet-100">
                      <div className="w-2 h-2 bg-violet-400 rounded-full shrink-0" />
                      <span className="text-xs text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'numbers' && (
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
                <h3 className="font-bold text-gray-800 mb-3">International Emergency</h3>
                <div className="space-y-2">
                  {[
                    { country: 'United States', code: '911', flag: '🇺🇸' },
                    { country: 'United Kingdom', code: '999 / 112', flag: '🇬🇧' },
                    { country: 'Canada', code: '911', flag: '🇨🇦' },
                    { country: 'India', code: '112', flag: '🇮🇳' },
                    { country: 'Australia', code: '000', flag: '🇦🇺' },
                    { country: 'Japan', code: '119', flag: '🇯🇵' },
                    { country: 'Philippines', code: '911', flag: '🇵🇭' },
                    { country: 'Indonesia', code: '112', flag: '🇮🇩' },
                  ].map((item) => (
                    <div key={item.country} className="flex items-center justify-between bg-white rounded-lg px-3 py-2 border border-green-100">
                      <span className="text-sm">{item.flag} {item.country}</span>
                      <span className="text-sm font-bold text-green-700">{item.code}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile: Show all sections vertically */}
        <div className="lg:hidden mt-6 space-y-6">
          {activeTab === 'regions' && (
            <RegionRiskMap regions={regions} selectedRegion={selectedRegion} onSelect={setSelectedRegion} />
          )}
          {activeTab === 'alerts' && (
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 border border-red-100">
              <h3 className="font-bold text-gray-800 mb-3">Emergency Quick Actions</h3>
              <div className="space-y-2">
                <a href="tel:911" className="flex items-center gap-3 bg-red-600 text-white rounded-xl p-4 hover:bg-red-700 transition-colors">
                  <Phone className="w-5 h-5" />
                  <div>
                    <p className="font-bold text-lg">911</p>
                    <p className="text-sm text-red-100">Emergency Services</p>
                  </div>
                </a>
                <a href="tel:18008278888" className="flex items-center gap-3 bg-white text-gray-800 rounded-xl p-4 border border-gray-200 hover:bg-gray-50 transition-colors">
                  <Phone className="w-5 h-5 text-blue-500" />
                  <div>
                    <p className="font-bold">1-800-827-8888</p>
                    <p className="text-sm text-gray-500">FEMA Disaster Assistance</p>
                  </div>
                </a>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-12">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Mountain className="w-6 h-6 text-yellow-400" />
                <span className="font-bold">LandslideWatch</span>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">
                Real-time landslide monitoring, weather alerts, and emergency information to keep communities safe.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-3 text-gray-200">Quick Links</h4>
              <div className="space-y-1">
                {['FEMA.gov', 'Ready.gov', 'NOAA Weather', 'USGS Earthquakes'].map((link) => (
                  <p key={link} className="text-sm text-gray-400 hover:text-gray-200 cursor-pointer transition-colors">{link}</p>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-3 text-gray-200">Disclaimer</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                This dashboard provides informational alerts. Always follow official guidance from local authorities. 
                In case of emergency, call 911 immediately.
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-6 pt-4 text-center text-xs text-gray-500">
            <p>© 2025 Landslide Emergency Dashboard. Stay Safe, Stay Informed.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
