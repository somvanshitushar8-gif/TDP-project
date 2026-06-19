import { AlertTriangle, MapPin, Clock, X, ChevronRight } from 'lucide-react';
import { Alert, riskLevelConfig } from '../data/emergencyData';

interface Props {
  alerts: Alert[];
  onDismiss: (id: string) => void;
}

export default function LandslideAlertPanel({ alerts, onDismiss }: Props) {
  const sortedAlerts = [...alerts].sort((a, b) => {
    const order: Record<string, number> = { severe: 0, high: 1, moderate: 2, low: 3 };
    return order[a.level] - order[b.level];
  });

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      <div className="bg-gradient-to-r from-red-600 to-orange-600 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <AlertTriangle className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Landslide Alerts</h2>
            <p className="text-red-100 text-sm">{alerts.length} active alerts</p>
          </div>
          <div className="ml-auto bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse">
            LIVE
          </div>
        </div>
      </div>

      <div className="p-4 space-y-3 max-h-[600px] overflow-y-auto">
        {sortedAlerts.map((alert) => {
          const config = riskLevelConfig[alert.level];
          return (
            <div
              key={alert.id}
              className={`rounded-xl border-2 ${config.border} ${config.bg} p-4 transition-all hover:shadow-md`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${config.bg} ${config.color} border ${config.border}`}>
                      {config.label}
                    </span>
                    <div className="flex items-center gap-1 text-gray-500 text-xs">
                      <MapPin className="w-3 h-3" />
                      {alert.region}
                    </div>
                  </div>
                  <h3 className="font-bold text-gray-900 mt-2">{alert.title}</h3>
                  <p className="text-sm text-gray-600 mt-1 leading-relaxed">{alert.description}</p>
                  <div className="flex items-center gap-4 mt-3 text-xs text-gray-400">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      Issued: {new Date(alert.issued).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      Expires: {new Date(alert.expires).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => onDismiss(alert.id)}
                  className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100 transition-colors"
                  aria-label="Dismiss alert"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex items-center gap-1 mt-3 text-sm font-medium text-blue-600 hover:text-blue-700 cursor-pointer">
                View Details <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
