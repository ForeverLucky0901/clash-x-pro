import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import General from './components/pages/General';
import Proxies from './components/pages/Proxies';
import Profiles from './components/pages/Profiles';
import Logs from './components/pages/Logs';
import { Page, AppMode, ProxyGroup, Profile, LogEntry, TrafficData } from './types';

// Mock Data Generators
const generateMockProxies = (): ProxyGroup[] => [
    {
        name: 'Proxy',
        type: 'Selector',
        now: 'HK Premium 01',
        proxies: [
            { name: 'HK Premium 01', type: 'Trojan', delay: 45, udp: true },
            { name: 'HK Premium 02', type: 'Trojan', delay: 52, udp: true },
            { name: 'US Optimized', type: 'Vmess', delay: 180, udp: false },
            { name: 'JP Low Latency', type: 'Shadowsocks', delay: 88, udp: true },
            { name: 'SG Direct', type: 'Vmess', delay: 110, udp: false },
        ]
    },
    {
        name: 'Streaming',
        type: 'URLTest',
        now: 'US Netflix',
        proxies: [
            { name: 'US Netflix', type: 'Vmess', delay: 190, udp: true },
            { name: 'SG Disney+', type: 'Trojan', delay: 120, udp: true },
        ]
    },
    {
        name: 'OpenAI',
        type: 'Selector',
        now: 'US Optimized',
        proxies: [
             { name: 'US Optimized', type: 'Vmess', delay: 180, udp: false },
             { name: 'TW Commercial', type: 'Shadowsocks', delay: 65, udp: true },
        ]
    }
];

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.General);
  const [mode, setMode] = useState<AppMode>(AppMode.Rule);
  const [connected, setConnected] = useState(true);
  
  const [trafficHistory, setTrafficHistory] = useState<TrafficData[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [profiles, setProfiles] = useState<Profile[]>([
      { id: '1', name: 'Premium Provider', url: 'https://api.provider.com/clash', updatedAt: '2023-10-25', count: 45 },
      { id: '2', name: 'Free Node Collection', url: 'https://github.com/free/nodes', updatedAt: '2023-10-24', count: 12 },
  ]);
  const [proxyGroups, setProxyGroups] = useState<ProxyGroup[]>(generateMockProxies());

  // Simulation Effects
  useEffect(() => {
    const interval = setInterval(() => {
        // Traffic Simulation
        setTrafficHistory(prev => {
            const newPoint = {
                time: new Date().toLocaleTimeString('en-US', { hour12: false }),
                up: Math.floor(Math.random() * 500),
                down: Math.floor(Math.random() * 2000)
            };
            const newData = [...prev, newPoint];
            if (newData.length > 30) newData.shift();
            return newData;
        });

        // Random Log Generation
        if (Math.random() > 0.7) {
            const types: LogEntry['type'][] = ['info', 'debug', 'info', 'warning'];
            const payloads = [
                '[TCP] dial HK Premium 01 host: google.com:443',
                '[DNS] resolve domain: www.youtube.com',
                '[Rule] matched RuleSet: GlobalMedia',
                '[TCP] connection established'
            ];
            const newLog: LogEntry = {
                id: Date.now().toString() + Math.random(),
                time: new Date().toLocaleTimeString(),
                type: types[Math.floor(Math.random() * types.length)],
                payload: payloads[Math.floor(Math.random() * payloads.length)]
            };
            setLogs(prev => [...prev, newLog].slice(-100)); // Keep last 100
        }

    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const renderContent = () => {
    switch (currentPage) {
      case Page.General:
        return <General mode={mode} setMode={setMode} trafficHistory={trafficHistory} />;
      case Page.Proxies:
        return <Proxies groups={proxyGroups} />;
      case Page.Profiles:
        return <Profiles profiles={profiles} setProfiles={setProfiles} />;
      case Page.Logs:
        return <Logs logs={logs} setLogs={setLogs} />;
      case Page.Settings:
        return (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
                <div className="text-4xl mb-4">⚙️</div>
                <p>Settings are simulated in this demo.</p>
            </div>
        );
      default:
        return <General mode={mode} setMode={setMode} trafficHistory={trafficHistory} />;
    }
  };

  return (
    <div className="flex h-screen w-screen bg-white">
      <Sidebar currentPage={currentPage} setPage={setCurrentPage} connected={connected} />
      
      <main className="flex-1 bg-[#F3F4F6] p-4 overflow-hidden relative">
          <div className="h-full max-w-6xl mx-auto">
             {renderContent()}
          </div>
          
          {/* Simulated Toast for Connectivity Toggle */}
          <div className="absolute bottom-6 right-6">
             <button 
                onClick={() => setConnected(!connected)}
                className={`w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-105 active:scale-95 ${connected ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-400 hover:bg-gray-500'}`}
             >
                <div className="text-white font-bold text-xs">{connected ? 'ON' : 'OFF'}</div>
             </button>
          </div>
      </main>
    </div>
  );
};

export default App;