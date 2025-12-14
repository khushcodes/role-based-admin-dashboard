import React, { useState } from 'react';
import { 
  Users, DollarSign, TrendingUp, Activity, Sparkles, ArrowUpRight, ArrowDownRight 
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend 
} from 'recharts';
import { MOCK_CHART_DATA } from '../constants';
import { generateDashboardInsights } from '../services/geminiService';
import ReactMarkdown from 'react-markdown'; // Actually, let's avoid adding another heavy lib if possible, but ReactMarkdown is good. I will render simple text to keep dependencies low or just split by newline. Let's just use simple parsing.

const StatCard: React.FC<{ title: string; value: string; trend: string; isUp: boolean; icon: React.ReactNode }> = ({ title, value, trend, isUp, icon }) => (
  <div className="bg-white dark:bg-darkLighter p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
    <div className="flex items-center justify-between mb-4">
      <div className="p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg text-primary">
        {icon}
      </div>
      <span className={`flex items-center text-sm font-medium ${isUp ? 'text-green-500' : 'text-red-500'}`}>
        {isUp ? <ArrowUpRight className="h-4 w-4 mr-1" /> : <ArrowDownRight className="h-4 w-4 mr-1" />}
        {trend}
      </span>
    </div>
    <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">{title}</h3>
    <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
  </div>
);

const Dashboard: React.FC = () => {
  const [insight, setInsight] = useState<string>("");
  const [loadingInsight, setLoadingInsight] = useState(false);

  const handleGenerateInsight = async () => {
    setLoadingInsight(true);
    const result = await generateDashboardInsights(MOCK_CHART_DATA);
    setInsight(result);
    setLoadingInsight(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Welcome back, here's what's happening today.</p>
        </div>
        <button 
          onClick={handleGenerateInsight}
          disabled={loadingInsight}
          className="flex items-center px-4 py-2 bg-gradient-to-r from-primary to-purple-600 text-white rounded-lg shadow-md hover:shadow-lg transition-all disabled:opacity-70"
        >
          {loadingInsight ? (
            <Activity className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <Sparkles className="h-4 w-4 mr-2" />
          )}
          {loadingInsight ? 'Analyzing...' : 'Ask AI Insights'}
        </button>
      </div>

      {insight && (
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 border border-indigo-100 dark:border-indigo-800 rounded-2xl p-6 animate-fade-in">
          <div className="flex items-center mb-3">
            <Sparkles className="h-5 w-5 text-indigo-600 dark:text-indigo-400 mr-2" />
            <h3 className="font-semibold text-indigo-900 dark:text-indigo-200">AI Executive Summary</h3>
          </div>
          <div className="prose prose-sm dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
             {insight.split('\n').map((line, i) => (
                <p key={i} className="mb-2">{line}</p>
             ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Users" value="12,345" trend="+12.5%" isUp={true} icon={<Users className="h-6 w-6" />} />
        <StatCard title="Total Revenue" value="$45,231" trend="+8.2%" isUp={true} icon={<DollarSign className="h-6 w-6" />} />
        <StatCard title="Bounce Rate" value="42.3%" trend="-2.1%" isUp={false} icon={<Activity className="h-6 w-6" />} />
        <StatCard title="Active Sessions" value="1,203" trend="+5.4%" isUp={true} icon={<TrendingUp className="h-6 w-6" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-darkLighter p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Revenue Overview</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_CHART_DATA}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} opacity={0.1} />
                <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-darkLighter p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">User Activity</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_CHART_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} opacity={0.1} />
                <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                />
                <Legend />
                <Bar dataKey="users" name="New Users" fill="#6366f1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="active" name="Active Users" fill="#cbd5e1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
