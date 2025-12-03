import React, { useState } from 'react';
import { ProxyGroup, ProxyNode } from '../../types';
import { Wifi, Zap, MoreHorizontal, Check } from 'lucide-react';

interface ProxiesProps {
  groups: ProxyGroup[];
}

const Proxies: React.FC<ProxiesProps> = ({ groups }) => {
  // Local state to simulate selection
  const [localGroups, setLocalGroups] = useState<ProxyGroup[]>(groups);
  const [expandedGroup, setExpandedGroup] = useState<string | null>(groups[0]?.name || null);

  const handleSelect = (groupName: string, nodeName: string) => {
    setLocalGroups(prev => prev.map(g => {
        if (g.name === groupName) return { ...g, now: nodeName };
        return g;
    }));
  };

  const toggleExpand = (name: string) => {
      setExpandedGroup(expandedGroup === name ? null : name);
  }

  const getDelayColor = (delay?: number) => {
      if (!delay) return 'text-gray-400';
      if (delay < 200) return 'text-green-500';
      if (delay < 500) return 'text-yellow-500';
      return 'text-red-500';
  };

  return (
    <div className="h-full flex flex-col space-y-4 overflow-y-auto pr-2 pb-4">
      <div className="flex justify-between items-center sticky top-0 bg-gray-100/95 backdrop-blur-sm z-10 py-2">
         <h2 className="text-xl font-bold text-gray-800">Proxy Groups</h2>
         <button className="text-xs font-medium bg-white border border-gray-200 px-3 py-1.5 rounded-md hover:bg-gray-50 shadow-sm text-blue-600 flex items-center">
            <Zap size={12} className="mr-1" /> Test Latency
         </button>
      </div>
      
      {localGroups.map((group) => (
        <div key={group.name} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div 
            className="p-4 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors"
            onClick={() => toggleExpand(group.name)}
          >
             <div className="flex items-center space-x-3">
                 <div className="bg-indigo-100 p-2 rounded-lg text-indigo-600">
                    <Wifi size={18} />
                 </div>
                 <div>
                     <h3 className="font-semibold text-gray-800">{group.name}</h3>
                     <p className="text-xs text-gray-500">{group.type} • {group.proxies.length} nodes</p>
                 </div>
             </div>
             <div className="flex items-center space-x-3">
                 <span className="text-xs text-gray-400">{group.now}</span>
                 <MoreHorizontal size={16} className="text-gray-400" />
             </div>
          </div>
          
          {expandedGroup === group.name && (
              <div className="px-4 pb-4 bg-gray-50/50 border-t border-gray-100 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 pt-4">
                {group.proxies.map((node) => (
                    <div 
                        key={node.name}
                        onClick={() => handleSelect(group.name, node.name)}
                        className={`relative p-3 rounded-lg border cursor-pointer transition-all duration-200 group
                            ${group.now === node.name 
                                ? 'bg-white border-blue-500 shadow-md ring-1 ring-blue-500/20' 
                                : 'bg-white border-gray-200 hover:border-blue-300'
                            }`}
                    >
                        <div className="flex justify-between items-start mb-2">
                            <span className="text-xs font-medium text-gray-700 truncate w-24" title={node.name}>{node.name}</span>
                            {group.now === node.name && <Check size={12} className="text-blue-500" />}
                        </div>
                        <div className="flex justify-between items-end">
                             <span className="text-[10px] text-gray-400 uppercase">{node.type}</span>
                             <span className={`text-[10px] font-bold ${getDelayColor(node.delay)}`}>
                                 {node.delay ? `${node.delay}ms` : 'Timeout'}
                             </span>
                        </div>
                    </div>
                ))}
              </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Proxies;