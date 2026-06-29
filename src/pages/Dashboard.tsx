import React from 'react';
import { useNavigate } from 'react-router-dom';
import { mockConversations, mockCustomers, mockAnalytics, mockNotifications, mockAISuggestions } from '../data/mockData';
import { useApp } from '../context/AppContext';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import { TrendingUp, TrendingDown, MessageSquare, Brain, Users, Star, ArrowRight, Zap } from 'lucide-react';

const kpis = [
  { label: 'Total Conversations', value: 3842, trend: '+18.4%', up: true, icon: '💬', color: '#6C47FF', prefix: '' },
  { label: 'Active Customers', value: 1247, trend: '+12.1%', up: true, icon: '👥', color: '#00D4FF', prefix: '' },
  { label: 'Memory Events', value: 28490, trend: '+31.7%', up: true, icon: '🧠', color: '#00E5A0', prefix: '' },
  { label: 'Avg Satisfaction', value: 4.8, trend: '+0.3', up: true, icon: '⭐', color: '#FFB800', prefix: '', suffix: '/5', decimals: 1 },
];

const activityItems = [
  { icon: '💬', color: '#6C47FF', bg: 'rgba(108,71,255,0.15)', title: 'New conversation started', desc: 'Sarah Chen — Q3 Launch Strategy', time: '2 min ago' },
  { icon: '🧠', color: '#00D4FF', bg: 'rgba(0,212,255,0.15)', title: 'Memory updated', desc: '12 new entries for David Kim', time: '1 hour ago' },
  { icon: '⚠️', color: '#FFB800', bg: 'rgba(255,184,0,0.15)', title: 'Churn risk detected', desc: 'Emma Wilson — 3 signals', time: '2 hours ago' },
  { icon: '🎉', color: '#00E5A0', bg: 'rgba(0,229,160,0.15)', title: 'Milestone reached', desc: 'Marcus Johnson — 80 conversations', time: '3 hours ago' },
  { icon: '💳', color: '#FF4D6D', bg: 'rgba(255,77,109,0.15)', title: 'Plan upgraded', desc: 'Sarah Chen — Enterprise plan', time: 'Yesterday' },
];

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { addToast } = useApp();

  const getHour = () => new Date().getHours();
  const greeting = getHour() < 12 ? 'Good morning' : getHour() < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="page-enter">
      {/* Header */}
      <div className="dashboard-header">
        <div className="welcome-time">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </div>
        <h1 className="welcome-title">
          {greeting}, Alex 👋
        </h1>
        <p className="welcome-subtitle">
          Here's what's happening with your AI memory platform today.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="kpi-grid">
        {kpis.map((kpi, i) => (
          <div key={kpi.label} className="kpi-card" style={{ animationDelay: `${i * 0.1}s` }}>
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0, height: 3,
              borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0',
              background: `linear-gradient(90deg, ${kpi.color}, transparent)`,
            }} />
            <div className="kpi-icon" style={{ background: `${kpi.color}22` }}>
              <span style={{ fontSize: '1.25rem' }}>{kpi.icon}</span>
            </div>
            <div className="kpi-value" style={{ color: kpi.color }}>
              <AnimatedCounter
                value={kpi.value}
                prefix={kpi.prefix}
                suffix={(kpi as any).suffix}
                decimals={(kpi as any).decimals || 0}
              />
            </div>
            <div className="kpi-label">{kpi.label}</div>
            <div className={`kpi-trend ${kpi.up ? 'trend-up' : 'trend-down'}`}>
              {kpi.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              {kpi.trend} vs last month
            </div>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="dashboard-grid">
        {/* Conversations Chart + List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Memory Growth Chart */}
          <div className="chart-card">
            <div className="chart-card-header">
              <div>
                <div className="chart-title">Memory Growth</div>
                <div className="chart-subtitle">Total memories stored over 6 weeks</div>
              </div>
              <span className="badge badge-success">↑ +31.7%</span>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={mockAnalytics.memoryGrowth}>
                <defs>
                  <linearGradient id="memGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6C47FF" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6C47FF" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="week" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--text-primary)' }}
                  formatter={(val: number) => [val.toLocaleString(), 'Memories']}
                />
                <Area type="monotone" dataKey="memories" stroke="#6C47FF" strokeWidth={2} fill="url(#memGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Weekly Activity */}
          <div className="chart-card">
            <div className="chart-card-header">
              <div>
                <div className="chart-title">Weekly Activity</div>
                <div className="chart-subtitle">Conversations this week</div>
              </div>
              <button className="btn btn-ghost" style={{ fontSize: '0.8rem' }} onClick={() => navigate('/analytics')}>
                Full Report <ArrowRight size={14} />
              </button>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={mockAnalytics.weeklyActivity}>
                <defs>
                  <linearGradient id="convGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00D4FF" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#00D4FF" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--text-primary)' }}
                />
                <Area type="monotone" dataKey="conversations" stroke="#00D4FF" strokeWidth={2} fill="url(#convGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Recent Conversations */}
          <div className="chart-card">
            <div className="chart-card-header">
              <div className="chart-title">Recent Conversations</div>
              <button className="btn btn-ghost" style={{ fontSize: '0.8rem' }} onClick={() => navigate('/chat')}>
                View All <ArrowRight size={14} />
              </button>
            </div>
            <div className="conv-list">
              {mockConversations.slice(0, 4).map(conv => (
                <div key={conv.id} className="conv-item" onClick={() => navigate('/chat')}>
                  <div className="avatar avatar-md" style={{ background: conv.avatarColor, color: 'white' }}>
                    {conv.customerAvatar}
                  </div>
                  <div className="conv-info">
                    <div className="conv-name">{conv.customerName}</div>
                    <div className="conv-preview">{conv.title}</div>
                  </div>
                  <div className="conv-meta">
                    <div className="conv-time">{conv.timestamp}</div>
                    <div className="conv-count">{conv.messages} msgs</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Customer Health */}
          <div className="chart-card">
            <div className="chart-card-header">
              <div className="chart-title">Customer Health</div>
              <span className="badge badge-success">91.3% retained</span>
            </div>
            <PieChart width={140} height={140} style={{ margin: '0 auto' }}>
              <Pie data={mockAnalytics.customerHealth} cx={65} cy={65} innerRadius={45} outerRadius={65} dataKey="value" strokeWidth={0}>
                {mockAnalytics.customerHealth.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.75rem' }}>
              {mockAnalytics.customerHealth.map(item => (
                <div key={item.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: item.color }} />
                    <span style={{ color: 'var(--text-secondary)' }}>{item.name}</span>
                  </div>
                  <span style={{ fontWeight: 700 }}>{item.value}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Customer Health Cards */}
          <div className="chart-card">
            <div className="chart-card-header">
              <div className="chart-title">Top Customers</div>
              <button className="btn btn-ghost" style={{ fontSize: '0.8rem' }} onClick={() => navigate('/profile/c1')}>
                All <ArrowRight size={14} />
              </button>
            </div>
            <div className="health-cards">
              {mockCustomers.slice(0, 4).map(c => (
                <div key={c.id} className="health-card" onClick={() => navigate(`/profile/${c.id}`)}>
                  <div className="avatar avatar-sm" style={{ background: c.avatarColor, color: 'white' }}>{c.avatar}</div>
                  <div className="health-info">
                    <div className="health-name">{c.name}</div>
                    <div className="health-company">{c.company}</div>
                  </div>
                  <div className="health-score" style={{ color: c.health > 85 ? 'var(--success)' : c.health > 65 ? 'var(--warning)' : 'var(--danger)' }}>
                    {c.health}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Suggestions */}
          <div className="chart-card">
            <div className="chart-card-header">
              <div className="chart-title">AI Suggestions</div>
              <span className="badge badge-primary">
                <Zap size={10} /> 5 new
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {mockAISuggestions.slice(0, 3).map(s => (
                <div
                  key={s.id}
                  style={{ padding: '0.875rem', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', cursor: 'pointer', transition: 'var(--transition)' }}
                  onClick={() => {
                    navigate('/suggestions');
                    addToast({ type: 'info', title: 'AI Suggestion', message: s.title });
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                    <span style={{ fontSize: '1rem' }}>{s.icon}</span>
                    <span style={{ fontSize: '0.825rem', fontWeight: 700 }}>{s.customer}</span>
                    <span className="badge badge-success" style={{ marginLeft: 'auto', fontSize: '0.65rem', padding: '0.1rem 0.4rem' }}>
                      {s.confidence}%
                    </span>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    {s.content.slice(0, 80)}...
                  </div>
                </div>
              ))}
              <button className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center', fontSize: '0.825rem' }} onClick={() => navigate('/suggestions')}>
                View All Suggestions
              </button>
            </div>
          </div>

          {/* Activity Timeline */}
          <div className="chart-card">
            <div className="chart-card-header">
              <div className="chart-title">Recent Activity</div>
            </div>
            <div className="activity-list">
              {activityItems.map((item, i) => (
                <div key={i} className="activity-item" style={{ animationDelay: `${i * 0.05}s` }}>
                  <div className="activity-icon-wrap" style={{ background: item.bg, color: item.color }}>
                    {item.icon}
                  </div>
                  <div className="activity-content">
                    <div className="activity-title">{item.title}</div>
                    <div className="activity-desc">{item.desc}</div>
                    <div className="activity-time">{item.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
