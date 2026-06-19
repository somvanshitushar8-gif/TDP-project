import { Phone, Copy, Check, ExternalLink } from 'lucide-react';
import { EmergencyNumber } from '../data/emergencyData';
import { useState } from 'react';

interface Props {
  numbers: EmergencyNumber[];
}

const colorMap: Record<string, { bg: string; iconBg: string; text: string; hover: string; ring: string }> = {
  red: { bg: 'bg-red-50', iconBg: 'bg-red-500', text: 'text-red-700', hover: 'hover:bg-red-100', ring: 'focus:ring-red-500' },
  blue: { bg: 'bg-blue-50', iconBg: 'bg-blue-500', text: 'text-blue-700', hover: 'hover:bg-blue-100', ring: 'focus:ring-blue-500' },
  cyan: { bg: 'bg-cyan-50', iconBg: 'bg-cyan-500', text: 'text-cyan-700', hover: 'hover:bg-cyan-100', ring: 'focus:ring-cyan-500' },
  orange: { bg: 'bg-orange-50', iconBg: 'bg-orange-500', text: 'text-orange-700', hover: 'hover:bg-orange-100', ring: 'focus:ring-orange-500' },
  rose: { bg: 'bg-rose-50', iconBg: 'bg-rose-500', text: 'text-rose-700', hover: 'hover:bg-rose-100', ring: 'focus:ring-rose-500' },
  purple: { bg: 'bg-purple-50', iconBg: 'bg-purple-500', text: 'text-purple-700', hover: 'hover:bg-purple-100', ring: 'focus:ring-purple-500' },
  amber: { bg: 'bg-amber-50', iconBg: 'bg-amber-500', text: 'text-amber-700', hover: 'hover:bg-amber-100', ring: 'focus:ring-amber-500' },
  indigo: { bg: 'bg-indigo-50', iconBg: 'bg-indigo-500', text: 'text-indigo-700', hover: 'hover:bg-indigo-100', ring: 'focus:ring-indigo-500' },
  emerald: { bg: 'bg-emerald-50', iconBg: 'bg-emerald-500', text: 'text-emerald-700', hover: 'hover:bg-emerald-100', ring: 'focus:ring-emerald-500' },
  yellow: { bg: 'bg-yellow-50', iconBg: 'bg-yellow-500', text: 'text-yellow-700', hover: 'hover:bg-yellow-100', ring: 'focus:ring-yellow-500' },
};

export default function EmergencyNumbers({ numbers }: Props) {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (number: string) => {
    navigator.clipboard.writeText(number);
    setCopied(number);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <Phone className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Emergency Numbers</h2>
            <p className="text-green-100 text-sm">Save these numbers now</p>
          </div>
        </div>
      </div>

      <div className="p-4">
        {/* Priority Numbers - Large */}
        <div className="mb-4">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Priority Contacts</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {numbers.slice(0, 3).map((item) => {
              const colors = colorMap[item.color] || colorMap.red;
              return (
                <a
                  key={item.name}
                  href={`tel:${item.number}`}
                  className={`${colors.bg} rounded-xl p-4 border border-transparent ${colors.hover} transition-all cursor-pointer group`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className={`text-lg font-bold ${colors.text}`}>{item.name}</p>
                      <p className={`text-3xl font-black mt-1 ${colors.text}`}>{item.number}</p>
                      <p className="text-xs text-gray-500 mt-1">{item.description}</p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <button
                        onClick={(e) => { e.preventDefault(); handleCopy(item.number); }}
                        className={`w-9 h-9 rounded-lg flex items-center justify-center ${colors.iconBg} text-white hover:opacity-80 transition-all`}
                        aria-label={`Copy ${item.name} number`}
                      >
                        {copied === item.number ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </button>
                      <ExternalLink className="w-4 h-4 text-gray-400 self-center group-hover:text-gray-600" />
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* All Numbers Grid */}
        <div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">All Emergency Services</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {numbers.slice(3).map((item) => {
              const colors = colorMap[item.color] || colorMap.blue;
              return (
                <a
                  key={item.name}
                  href={`tel:${item.number}`}
                  className={`flex items-center gap-3 ${colors.bg} rounded-xl p-3 ${colors.hover} transition-all cursor-pointer`}
                >
                  <div className={`w-10 h-10 ${colors.iconBg} rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                    {item.number.slice(0, 3)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`font-semibold text-sm ${colors.text}`}>{item.name}</p>
                    <p className="text-xs text-gray-500 truncate">{item.description}</p>
                  </div>
                  <button
                    onClick={(e) => { e.preventDefault(); handleCopy(item.number); }}
                    className="text-gray-400 hover:text-gray-600 p-1"
                    aria-label={`Copy ${item.name} number`}
                  >
                    {copied === item.number ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
