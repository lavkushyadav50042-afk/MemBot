import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard, MessageSquare, Brain, Timeline, User,
  Smile, BarChart3, Lightbulb, Search, FolderOpen,
  BookOpen, Users, Bell, Settings, ChevronLeft, ChevronRight,
} from 'lucide-react';

const navItems = [
  {
    section: 'Main',
    items: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
      { icon: MessageSquare, label: 'AI Chat', path: '/chat', badge: '3' },
      { icon: Brain, label: 'Memory', path: '/memory' },
    ],
  },
  {
    section: 'Customers',
    items: [
      { icon: User, label: 'Profile', path: '/profile/c1' },
      { icon: Timeline, label: 'Timeline', path: '/timeline' },
      { icon: Smile, label: 'Emotions', path: '/emotions' },
    ],
  },
  {
    section: 'Insights',
    items: [
      { icon: BarChart3, label: 'Analytics', path: '/analytics' },
      { icon: Lightbulb, label: 'AI Suggestions', path: '/suggestions' },
      { icon: Search, label: 'Smart Search', path: '/search' },
    ],
  },
  {
    section: 'Workspace',
    items: [
      { icon: FolderOpen, label: 'Files', path: '/files' },
      { icon: BookOpen, label: 'Knowledge Base', path: '/knowledge' },
      { icon: Users, label: 'Team', path: '/team' },
      { icon: Bell, label: 'Notifications', path: '/notifications', badge: '6' },
      { icon: Settings, label: 'Settings', path: '/settings' },
    ],
  },
];

const Sidebar: React.FC = () => {
  const { sidebarOpen, setSidebarOpen, notifications } = useApp();
  const navigate = useNavigate();
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <aside className={`sidebar ${sidebarOpen ? '' : 'collapsed'}`}>
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-icon">🧠</div>
        {sidebarOpen && <span className="logo-text">MemBot AI X</span>}
        <button className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
        </button>
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        {navItems.map(group => (
          <div key={group.section}>
            {sidebarOpen && <div className="nav-section-label">{group.section}</div>}
            {group.items.map(item => {
              const badgeCount = item.label === 'Notifications' ? unreadCount : item.badge;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                  title={!sidebarOpen ? item.label : undefined}
                >
                  <item.icon size={18} className="nav-icon" />
                  {sidebarOpen && <span className="nav-label">{item.label}</span>}
                  {sidebarOpen && badgeCount && Number(badgeCount) > 0 && (
                    <span className="nav-badge">{badgeCount}</span>
                  )}
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>

      {/* User */}
      <div className="sidebar-footer">
        <div className="sidebar-user" onClick={() => navigate('/settings')}>
          <div className="avatar avatar-sm" style={{ background: 'linear-gradient(135deg, var(--primary), var(--accent))', color: 'white' }}>
            AX
          </div>
          {sidebarOpen && (
            <div className="sidebar-user-info">
              <div className="sidebar-user-name">Alex Admin</div>
              <div className="sidebar-user-role">Administrator</div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

// Timeline icon workaround
function Timeline({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="2" x2="12" y2="6" />
      <circle cx="12" cy="9" r="2" />
      <line x1="12" y1="11" x2="12" y2="15" />
      <circle cx="12" cy="18" r="2" />
      <line x1="12" y1="20" x2="12" y2="22" />
    </svg>
  );
}

export default Sidebar;
