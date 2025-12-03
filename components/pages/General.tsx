import React from 'react';
import TrafficChart from '../TrafficChart';
import { AppMode, TrafficData } from '../../types';
import { Globe, Shield, Zap, Server } from 'lucide-react';

interface GeneralProps {
  mode: AppMode;
  setMode: (mode: AppMode) => void;
  trafficHistory: TrafficData[];
}

const General: React.FC<GeneralProps> = ({ mode, setMode, trafficHistory }) => {
  const modes = [
    { id: AppMode.Global, label: 'Global', desc: 'Proxy all traffic' },
    { id: AppMode.Rule, label: 'Rule', desc: 'Smart routing' },
    { id: AppMode.Direct, label: 'Direct', desc: 'No proxy' },
    { id: AppMode.Script, label: 'Script', desc: 'Advanced logic' },
  ];

  const stats = [
    { label: 'Port', value: '7890', icon: Server, color: 'text-purple-600', bg: 'bg-purple-100' },
    { label: 'Socks5', value: '7891', icon: Shield, color: 'text-orange-600', bg: 'bg-orange-100' },
    { label: 'Redir', value: '7892', icon: Globe, color: 'text-blue-600', bg: 'bg-blue-100' },
  ];

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="flex justify-between items-end">
        <div>
           <h1 className="text-2xl font-bold text-gray-800">Hello, User</h1>
           <p className="text-sm text-gray-500 mt-1">System is running smoothly.</p>
        </div>
        <div className="flex space-x-4">
            {stats.map((stat) => (
                <div key={stat.label} className="flex items-center space-x-2 bg-white px-3 py-1.5 rounded-lg shadow-sm border border-gray-100">
                    <div className={`${stat.bg} ${stat.color} p-1 rounded-md`}>
                        <stat.icon size={14} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[10px] text-gray-400 font-medium uppercase">{stat.label}</span>
                        <span className="text-xs font-bold text-gray-700">{stat.value}</span>
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="bg-white p-1 rounded-xl shadow-sm border border-gray-200 flex">
        {modes.map((m) => (
          <button
            key={m.id}
            onClick={() => setMode(m.id)}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all duration-200 flex flex-col items-center
              ${mode === m.id 
                ? 'bg-gray-100 text-gray-900 shadow-inner' 
                : 'text-gray-500 hover:bg-gray-50'
              }`}
          >
            <span>{m.label}</span>
            <span className="text-[10px] opacity-60 font-normal">{m.desc}</span>
          </button>
        ))}
      </div>

      {/* Traffic Chart */}
      <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex flex-col min-h-0">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-sm font-semibold text-gray-700 flex items-center">
                <Zap size={16} className="mr-2 text-yellow-500" />
                Real-time Traffic
            </h2>
            <div className="flex space-x-4 text-xs font-medium">
                <span className="flex items-center text-green-600">
                    <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>
                    Upload: {trafficHistory[trafficHistory.length - 1]?.up || 0} KB/s
                </span>
                <span className="flex items-center text-blue-600">
                    <span className="w-2 h-2 rounded-full bg-blue-500 mr-2"></span>
                    Download: {trafficHistory[trafficHistory.length - 1]?.down || 0} KB/s
                </span>
            </div>
        </div>
        <div className="flex-1 w-full min-h-0">
             <TrafficChart data={trafficHistory} />
        </div>
      </div>
    </div>
  );
};

export default General;