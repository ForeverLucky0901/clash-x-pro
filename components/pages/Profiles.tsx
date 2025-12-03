import React, { useState } from 'react';
import { Profile } from '../../types';
import { Download, RefreshCw, Trash2, Plus, Sparkles, AlertCircle } from 'lucide-react';
import { analyzeProfileConfig } from '../../services/geminiService';

interface ProfilesProps {
  profiles: Profile[];
  setProfiles: React.Dispatch<React.SetStateAction<Profile[]>>;
}

const Profiles: React.FC<ProfilesProps> = ({ profiles, setProfiles }) => {
  const [urlInput, setUrlInput] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);

  const handleAdd = async () => {
    if (!urlInput) return;
    
    setAnalyzing(true);
    setAnalysisResult(null);

    // Simulate network delay
    setTimeout(async () => {
        const newProfile: Profile = {
            id: Date.now().toString(),
            name: `Config ${profiles.length + 1}`,
            url: urlInput,
            updatedAt: new Date().toLocaleString(),
            count: Math.floor(Math.random() * 50) + 10,
        };
        
        setProfiles([...profiles, newProfile]);
        
        // Call Gemini to analyze the URL (simulating fetching content)
        // In a real app, we would fetch the text, then send to Gemini. 
        // Here we send the URL and a dummy snippet to Gemini.
        const mockSnippet = "proxies:\n  - { name: 'US Premium', type: vmess, server: 1.1.1.1, uuid: xxx }\n  - { name: 'HK Low Latency', type: trojan, server: 2.2.2.2 }";
        const result = await analyzeProfileConfig(urlInput, mockSnippet);
        setAnalysisResult(result);
        
        setAnalyzing(false);
        setUrlInput('');
    }, 1500);
  };

  return (
    <div className="h-full flex flex-col space-y-6">
       <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
           <div className="absolute top-0 right-0 p-8 opacity-10">
               <Sparkles size={120} />
           </div>
           <h2 className="text-2xl font-bold mb-2 flex items-center">
               <Sparkles className="mr-2" size={24} />
               Intelligent Import
           </h2>
           <p className="text-blue-100 text-sm mb-4 max-w-lg">
               Enter your subscription URL (Clash, V2Ray, Trojan). Our AI Assistant will validate the config, detect protocols, and optimize routing rules for you.
           </p>
           
           <div className="flex bg-white/10 backdrop-blur-md rounded-lg p-1 border border-white/20">
               <input 
                 type="text" 
                 placeholder="https://example.com/subscribe/..." 
                 className="flex-1 bg-transparent border-none text-white placeholder-blue-200 text-sm px-4 focus:outline-none w-full"
                 value={urlInput}
                 onChange={(e) => setUrlInput(e.target.value)}
               />
               <button 
                 onClick={handleAdd}
                 disabled={analyzing}
                 className="bg-white text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-md text-sm font-bold flex items-center transition-colors disabled:opacity-50"
               >
                 {analyzing ? <RefreshCw className="animate-spin" size={16} /> : <Download size={16} className="mr-1" />}
                 {analyzing ? 'Analyzing...' : 'Import'}
               </button>
           </div>
           
           {analysisResult && (
               <div className="mt-4 bg-black/20 rounded-lg p-3 text-xs text-blue-50 font-mono border border-white/10 animate-fade-in">
                   <div className="flex items-center mb-1 text-yellow-300 font-bold">
                       <Sparkles size={12} className="mr-1" /> AI Analysis
                   </div>
                   <div className="whitespace-pre-wrap leading-relaxed">
                       {analysisResult}
                   </div>
               </div>
           )}
       </div>

       <div className="flex-1 overflow-y-auto">
           <h3 className="text-sm font-bold text-gray-500 mb-3 uppercase tracking-wider">Local Profiles</h3>
           <div className="space-y-3">
               {profiles.map((profile) => (
                   <div key={profile.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 flex justify-between items-center group hover:border-blue-300 transition-colors">
                       <div className="flex items-center space-x-4">
                           <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-bold text-xs">
                               YAML
                           </div>
                           <div>
                               <h4 className="font-bold text-gray-800 text-sm">{profile.name}</h4>
                               <p className="text-xs text-gray-400 mt-0.5 truncate max-w-[200px]">{profile.url}</p>
                               <div className="flex items-center mt-2 space-x-3">
                                   <span className="text-[10px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded">{profile.count} Nodes</span>
                                   <span className="text-[10px] text-gray-400">Updated: {profile.updatedAt}</span>
                               </div>
                           </div>
                       </div>
                       
                       <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                           <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
                               <RefreshCw size={16} />
                           </button>
                           <button 
                             onClick={() => setProfiles(profiles.filter(p => p.id !== profile.id))}
                             className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                           >
                               <Trash2 size={16} />
                           </button>
                       </div>
                   </div>
               ))}
               
               {profiles.length === 0 && (
                   <div className="text-center py-10">
                       <AlertCircle size={48} className="mx-auto text-gray-200 mb-3" />
                       <p className="text-gray-400 text-sm">No profiles found. Add one above.</p>
                   </div>
               )}
           </div>
       </div>
    </div>
  );
};

export default Profiles;