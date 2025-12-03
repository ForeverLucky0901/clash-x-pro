import React, { useEffect, useRef } from 'react';
import { LogEntry } from '../../types';
import { Trash, Pause, Play, Download } from 'lucide-react';

interface LogsProps {
  logs: LogEntry[];
  setLogs: React.Dispatch<React.SetStateAction<LogEntry[]>>;
}

const Logs: React.FC<LogsProps> = ({ logs, setLogs }) => {
  const bottomRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = React.useState(false);

  useEffect(() => {
    if (!paused && bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, paused]);

  const getTypeColor = (type: string) => {
      switch(type) {
          case 'info': return 'text-blue-400';
          case 'warning': return 'text-yellow-400';
          case 'error': return 'text-red-400';
          case 'debug': return 'text-gray-400';
          default: return 'text-white';
      }
  }

  return (
    <div className="h-full flex flex-col bg-[#1e1e1e] rounded-xl overflow-hidden shadow-inner border border-gray-700">
        <div className="bg-[#2d2d2d] px-4 py-2 flex justify-between items-center border-b border-gray-700">
            <h2 className="text-xs font-bold text-gray-300 uppercase tracking-wider">Kernel Logs</h2>
            <div className="flex space-x-2">
                <button onClick={() => setPaused(!paused)} className="p-1.5 hover:bg-gray-600 rounded text-gray-300">
                    {paused ? <Play size={14} /> : <Pause size={14} />}
                </button>
                <button onClick={() => setLogs([])} className="p-1.5 hover:bg-gray-600 rounded text-gray-300">
                    <Trash size={14} />
                </button>
            </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 font-mono text-xs space-y-1">
            {logs.map((log) => (
                <div key={log.id} className="flex space-x-3 hover:bg-[#2a2a2a] p-0.5 rounded">
                    <span className="text-gray-500 w-20 shrink-0">{log.time}</span>
                    <span className={`font-bold w-16 shrink-0 ${getTypeColor(log.type)}`}>[{log.type.toUpperCase()}]</span>
                    <span className="text-gray-300 break-all">{log.payload}</span>
                </div>
            ))}
            <div ref={bottomRef} />
        </div>
    </div>
  );
};

export default Logs;