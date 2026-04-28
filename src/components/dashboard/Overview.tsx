import React from 'react';
import { 
  TrendingUp, 
  Package, 
  AlertCircle, 
  Activity,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { Resource, Request, ResourceType } from '../../types';
import { CHART_COLORS } from '../../constants';
import { cn } from '../../utils/cn';

const DEMAND_DATA = [
  { name: '08:00', demand: 45, supply: 60 },
  { name: '10:00', demand: 75, supply: 60 },
  { name: '12:00', demand: 90, supply: 55 },
  { name: '14:00', demand: 110, supply: 50 },
  { name: '16:00', demand: 85, supply: 55 },
  { name: '18:00', demand: 60, supply: 65 },
  { name: '20:00', demand: 40, supply: 70 },
];

interface Props {
  resources: Resource[];
  requests: Request[];
}

export default function Overview({ resources, requests }: Props) {
  const totalResources = resources.length;
  const pendingRequests = requests.filter(r => r.status === 'Pending').length;
  const criticalRequests = requests.filter(r => r.priority === 'Critical').length;
  
  const resourceDistribution = Object.values(ResourceType).map(type => ({
    name: type,
    value: resources.filter(r => r.type === type).length,
    fill: CHART_COLORS[type]
  }));

  return (
    <div className="space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Intro Section */}
      <section className="max-w-4xl">
        <h1 className="header-serif text-[110px] mb-8">
          Logistics<br />of Necessity.
        </h1>
        <p className="text-xl text-editorial-dim leading-relaxed max-w-2xl font-light">
          Advanced AI-driven resource distribution. Autonomous synchronization of global demand signals with real-time supply chain availability.
        </p>
      </section>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-editorial-border">
        <StatCard 
          title="Active Resources" 
          value={totalResources} 
          trend="+12% from avg" 
          isPositive={true} 
        />
        <StatCard 
          title="Pending Requests" 
          value={pendingRequests} 
          trend="+4 since last hour" 
          isPositive={false} 
        />
        <StatCard 
          title="Critical Alerts" 
          value={criticalRequests} 
          trend="Action Required" 
          isNeutral={true} 
        />
        <StatCard 
          title="System Efficiency" 
          value="94.2%" 
          trend="+2.1%" 
          isPositive={true} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 pt-16">
        {/* Main Chart */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h3 className="font-serif italic text-4xl">Forecasting</h3>
              <p className="mono-label mt-2">Demand vs Supply Matrix // Integrated Feedback</p>
            </div>
          </div>
          
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={DEMAND_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#444" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                  fontFamily="JetBrains Mono"
                />
                <YAxis 
                  stroke="#444" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(value) => `${value}%`}
                  fontFamily="JetBrains Mono"
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0D0D0D', border: '1px solid #333', borderRadius: '0' }}
                  itemStyle={{ fontSize: '10px', fontFamily: 'JetBrains Mono' }}
                />
                <Area type="stepAfter" dataKey="demand" stroke="#F2F2F2" fillOpacity={0.1} fill="#F2F2F2" strokeWidth={2} />
                <Area type="stepAfter" dataKey="supply" stroke="#FF3B30" fillOpacity={0.05} fill="#FF3B30" strokeWidth={1} strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-12">
          <div className="border border-editorial-border p-8">
            <h3 className="mono-label mb-8">Resource Spectrum</h3>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={resourceDistribution} layout="vertical">
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" stroke="#666" fontSize={10} width={80} axisLine={false} tickLine={false} fontFamily="JetBrains Mono" />
                  <Bar dataKey="value" radius={0} barSize={4} fill="#F2F2F2" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="border-l-4 border-editorial-accent p-8 bg-[#111]">
            <h3 className="font-serif italic text-2xl mb-4">Autonomous Intelligence</h3>
            <p className="text-sm text-editorial-dim leading-relaxed mb-6">
              VULCAN-X7 is currently processing 12 live metadata streams. Predictive confidence: 88.4%.
            </p>
            <div className="mono-label text-editorial-accent opacity-60">SYSTEM_STABLE</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ 
  title, 
  value, 
  trend, 
  isPositive, 
  isNeutral 
}: { 
  title: string; 
  value: string | number; 
  trend: string;
  isPositive?: boolean;
  isNeutral?: boolean;
}) {
  return (
    <div className="editorial-border border-r border-b p-10 hover:bg-zinc-900/40 transition-colors">
      <p className="mono-label mb-6">{title}</p>
      <div className="font-serif text-6xl tracking-tighter mb-4 italic">{value}</div>
      <div className={cn(
        "font-mono text-[10px] items-center gap-1",
        isNeutral ? "text-editorial-dim" : isPositive ? "text-green-500" : "text-editorial-accent"
      )}>
        {isPositive ? '↑ ' : isNeutral ? '→ ' : '↓ '}
        {trend}
      </div>
    </div>
  );
}

function SortedOption({ value, children }: { value: string; children: React.ReactNode }) {
  return <option value={value}>{children}</option>;
}
