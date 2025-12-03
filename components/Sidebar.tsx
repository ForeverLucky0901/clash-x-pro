import React from 'react';
import { Activity, Globe, Layers, FileText, Settings, Wifi } from 'lucide-react';
import { Page } from '../types';

interface SidebarProps {
  currentPage: Page;
  setPage: (page: Page) => void;
  connected: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPage, setPage, connected }) => {
  
  const navItems = [
    { page: Page.General, icon: Activity, label: '常规' },
    { page: Page.Proxies, icon: Globe, label: '代理' },
    { page: Page.Profiles, icon: Layers, label: '配置' },
    { page: Page.Logs, icon: FileText, label: '日志' },
    { page: Page.Settings, icon: Settings, label: '设置' },
  ];

  return (
    <div className="w-64 h-full bg-gray-50/90 backdrop-blur-xl border-r border-gray-200 flex flex-col pt-10">
      {/* Traffic Lights Area (Visual only) */}
      <div className="absolute top-4 left-4 flex space-x-2 group">
        <div className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors shadow-sm"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 transition-colors shadow-sm"></div>
        <div className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 transition-colors shadow-sm"></div>
      </div>

      <div className="px-6 mb-8 mt-2 flex items-center space-x-2">
         <div className={`w-2 h-2 rounded-full ${connected ? 'bg-green-500' : 'bg-red-400'} animate-pulse`}></div>
         <span className="text-xs font-medium text-gray-500 tracking-wider">CLASH VERGE</span>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.page}
            onClick={() => setPage(item.page)}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 
              ${currentPage === item.page 
                ? 'bg-blue-500 text-white shadow-md shadow-blue-200' 
                : 'text-gray-600 hover:bg-gray-200/50 hover:text-gray-900'
              }`}
          >
            <item.icon size={18} strokeWidth={currentPage === item.page ? 2.5 : 2} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center space-x-3 bg-white p-3 rounded-xl shadow-sm border border-gray-100">
          <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
            <Wifi size={16} />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-bold text-gray-700">System Proxy</span>
            <span className="text-[10px] text-gray-500">{connected ? 'On' : 'Off'}</span>
          </div>
          <div className={`ml-auto w-8 h-4 rounded-full p-0.5 transition-colors ${connected ? 'bg-green-500' : 'bg-gray-300'}`}>
             <div className={`w-3 h-3 bg-white rounded-full shadow-md transform transition-transform ${connected ? 'translate-x-4' : 'translate-x-0'}`}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;