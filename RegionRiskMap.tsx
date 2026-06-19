import { MapPin, CloudRain, Droplets } from 'lucide-react';
import { Region, riskLevelConfig, RiskLevel } from '../data/emergencyData';

interface Props {
  regions: Region[];
  selectedRegion: string;
  onSelect: (id: string) => void;
}

function RiskBadge({ level }: { level: RiskLevel }) {
  const dotColor = level === 'low' ? 'bg-green-400' : level === 'moderate' ? 'bg-yellow-400' : level === 'high' ? 'bg-orange-400' : 'bg-red-500';
  return (
    <div className="flex flex-col items-center mt-1">
      <div className={`w-3 h-3 rounded-full ${dotColor} ${level === 'severe' ? 'animate-ping' : ''}`} />
    </div>
  );
}

export default function RegionRiskMap({ regions, selectedRegion, onSelect }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      <div className="bg-gradient-to-r from-amber-600 to-orange-600 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <MapPin className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Regional Risk Map</h2>
            <p className="text-amber-100 text-sm">Select a region for details</p>
          </div>
        </div>
      </div>

      <div className="p-4">
        {/* Visual Map Layout */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <RegionCell region={regions.find(r => r.id === 'north')!} selected={selectedRegion === 'north'} onClick={onSelect} />
          <div />
          <RegionCell region={regions.find(r => r.id === 'east')!} selected={selectedRegion === 'east'} onClick={onSelect} />
          <RegionCell region={regions.find(r => r.id === 'west')!} selected={selectedRegion === 'west'} onClick={onSelect} />
          <RegionCell region={regions.find(r => r.id === 'central')!} selected={selectedRegion === 'central'} onClick={onSelect} />
          <RegionCell region={regions.find(r => r.id === 'south')!} selected={selectedRegion === 'south'} onClick={onSelect} />
          <RegionCell region={regions.find(r => r.id === 'coastal')!} selected={selectedRegion === 'coastal'} onClick={onSelect} />
        </div>

        {/* Selected Region Detail */}
        {(() => {
          const region = regions.find(r => r.id === selectedRegion);
          if (!region) return null;
          const config = riskLevelConfig[region.riskLevel];
          return (
            <div className={`${config.bg} border-2 ${config.border} rounded-xl p-4`}>
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                <MapPin className={`w-5 h-5 ${config.color}`} />
                <h3 className="font-bold text-gray-900">{region.name}</h3>
                <span className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${config.bg} ${config.color} border ${config.border}`}>
                  {config.label}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-4">{region.description}</p>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <CloudRain className="w-4 h-4 text-blue-500" />
                    <span className="text-xs text-gray-500">Rainfall (48h)</span>
                  </div>
                  <p className="text-xl font-bold text-gray-800">{region.rainfall}mm</p>
                  <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                    <div
                      className={`h-1.5 rounded-full ${region.rainfall > 200 ? 'bg-red-500' : region.rainfall > 100 ? 'bg-yellow-500' : 'bg-green-500'}`}
                      style={{ width: `${Math.min((region.rainfall / 400) * 100, 100)}%` }}
                    />
                  </div>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Droplets className="w-4 h-4 text-cyan-500" />
                    <span className="text-xs text-gray-500">Soil Moisture</span>
                  </div>
                  <p className="text-xl font-bold text-gray-800">{region.soilMoisture}%</p>
                  <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                    <div
                      className={`h-1.5 rounded-full ${region.soilMoisture > 80 ? 'bg-red-500' : region.soilMoisture > 50 ? 'bg-yellow-500' : 'bg-green-500'}`}
                      style={{ width: `${region.soilMoisture}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {/* Legend */}
        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
          <span className="text-gray-500 font-medium">Risk Levels:</span>
          {(['low', 'moderate', 'high', 'severe'] as const).map((level) => {
            const config = riskLevelConfig[level];
            return (
              <div key={level} className="flex items-center gap-1">
                <div className={`w-3 h-3 rounded-full ${level === 'low' ? 'bg-green-400' : level === 'moderate' ? 'bg-yellow-400' : level === 'high' ? 'bg-orange-400' : 'bg-red-500'}`} />
                <span className="text-gray-600">{config.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function RegionCell({ region, selected, onClick }: { region: Region; selected: boolean; onClick: (id: string) => void }) {
  return (
    <button
      onClick={() => onClick(region.id)}
      className={`rounded-xl p-4 cursor-pointer border-2 transition-all text-center ${
        selected
          ? 'border-blue-500 bg-blue-50 scale-105 shadow-md'
          : 'border-gray-200 hover:border-gray-300 bg-gray-50 hover:bg-gray-100'
      }`}
    >
      <div className={region.riskLevel === 'severe' ? 'animate-pulse' : ''}>
        <p className="font-bold text-sm text-gray-700">{region.name.replace(' Region', '')}</p>
        <RiskBadge level={region.riskLevel} />
      </div>
    </button>
  );
}
