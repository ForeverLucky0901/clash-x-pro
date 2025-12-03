export enum AppMode {
  Global = 'Global',
  Rule = 'Rule',
  Direct = 'Direct',
  Script = 'Script'
}

export enum Page {
  General = 'General',
  Proxies = 'Proxies',
  Profiles = 'Profiles',
  Logs = 'Logs',
  Settings = 'Settings'
}

export interface ProxyNode {
  name: string;
  type: string;
  delay?: number; // ms
  udp: boolean;
}

export interface ProxyGroup {
  name: string;
  type: 'Selector' | 'URLTest' | 'Fallback';
  now: string; // Current selected node name
  proxies: ProxyNode[];
}

export interface Profile {
  id: string;
  name: string;
  url: string;
  updatedAt: string;
  count: number; // Node count
}

export interface LogEntry {
  id: string;
  time: string;
  type: 'info' | 'warning' | 'error' | 'debug';
  payload: string;
}

export interface TrafficData {
  time: string;
  up: number;
  down: number;
}