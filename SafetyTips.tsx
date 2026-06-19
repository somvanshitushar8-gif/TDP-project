import { ShieldCheck, AlertTriangle, CircleHelp, ChevronDown } from 'lucide-react';
import { safetyTips } from '../data/emergencyData';
import { useState } from 'react';

const iconMap: Record<string, typeof ShieldCheck> = {
  'shield-check': ShieldCheck,
  'alert-triangle': AlertTriangle,
  'circle-help': CircleHelp,
};

export default function SafetyTips() {
  const [expanded, setExpanded] = useState<Record<number, boolean>>({ 0: true, 1: true, 2: true });

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      <div className="bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Landslide Safety Tips</h2>
            <p className="text-indigo-100 text-sm">Stay informed, stay safe</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-3">
        {safetyTips.map((section, i) => {
          const Icon = iconMap[section.icon] || ShieldCheck;
          const colors = i === 0
            ? { bg: 'bg-green-50', iconBg: 'bg-green-500', text: 'text-green-700', bullet: 'bg-green-400' }
            : i === 1
              ? { bg: 'bg-red-50', iconBg: 'bg-red-500', text: 'text-red-700', bullet: 'bg-red-400' }
              : { bg: 'bg-blue-50', iconBg: 'bg-blue-500', text: 'text-blue-700', bullet: 'bg-blue-400' };

          return (
            <div key={i} className={`rounded-xl ${colors.bg} border border-opacity-20`}>
              <button
                onClick={() => setExpanded(prev => ({ ...prev, [i]: !prev[i] }))}
                className="w-full flex items-center justify-between p-4"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 ${colors.iconBg} rounded-lg flex items-center justify-center`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <h3 className={`font-bold ${colors.text}`}>{section.category}</h3>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 transition-transform ${expanded[i] ? 'rotate-180' : ''}`}
                />
              </button>

              {expanded[i] && (
                <div className="px-4 pb-4 space-y-2">
                  {section.tips.map((tip, j) => (
                    <div key={j} className="flex items-start gap-2">
                      <div className={`w-2 h-2 ${colors.bullet} rounded-full mt-2 shrink-0`} />
                      <p className="text-sm text-gray-600 leading-relaxed">{tip}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
