import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import { Search, Bell, Sun, Moon, Plus, Command } from 'lucide-react';
import { mockNotifications } from '../../data/mockData';

const pageTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/chat': 'AI Chat',
  '/memory': 'Memory Dashboard',
  '/timeline': 'Memory Timeline',
  '/emotions': 'Emotion Analytics',
  '/analytics': 'Analytics',
  '/suggestions': 'AI Suggestions',
  '/search': 'Smart Search',
  '/files': 'Files',
  '/knowledge': 'Knowledge Base',
  '/team': 'Team Workspace',
  '/notifications': 'Notifications',
  '/settings': 'Settings',
};

const Topbar: React.FC = () => {
  const { setCommandPaletteOpen, notifications, addToast } = useApp();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);

  const currentTitle = Object.entries(pageTitles).find(([path]) =>
    location.pathname.startsWith(path)
  )?.[1] || 'MemBot AI X';

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="topbar">
      <div className="topbar-title">{currentTitle}</div>

      {/* Search */}
      <div className="topbar-search" onClick={() => setCommandPaletteOpen(true)}>
        <Search size={15} color="var(--text-muted)" />
        <span className="topbar-search-text">Search everything...</span>
        <div className="topbar-search-kbd">
          <span className="kbd">Ctrl</span>
          <span className="kbd">K</span>
        </div>
      </div>

      <div className="topbar-actions">
        {/* New Conversation */}
        <button
          className="topbar-btn tooltip"
          data-tooltip="New Conversation"
          onClick={() => {
            navigate('/chat');
            addToast({ type: 'success', title: 'New conversation started!' });
          }}
          style={{ background: 'linear-gradient(135deg, var(--primary), var(--accent))', color: 'white', border: 'none' }}
        >
          <Plus size={16} />
        </button>

        {/* Theme Toggle */}
        <button
          className="topbar-btn tooltip"
          data-tooltip={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          onClick={toggleTheme}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* Notifications */}
        <div style={{ position: 'relative' }}>
          <button
            className="topbar-btn tooltip"
            data-tooltip="Notifications"
            onClick={() => setShowNotifDropdown(!showNotifDropdown)}
          >
            <Bell size={16} />
            {unreadCount > 0 && <span className="notification-dot" />}
          </button>

          {showNotifDropdown && (
            <div style={{
              position: 'absolute',
              top: 'calc(100% + 0.5rem)',
              right: 0,
              width: 360,
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-strong)',
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-lg)',
              zIndex: 500,
              animation: 'slideDown 0.2s ease',
              overflow: 'hidden',
            }}>
              <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>Notifications</span>
                {unreadCount > 0 && (
                  <span className="badge badge-primary">{unreadCount} new</span>
                )}
              </div>
              <div style={{ maxHeight: 320, overflowY: 'auto' }}>
                {notifications.slice(0, 5).map(notif => (
                  <div
                    key={notif.id}
                    onClick={() => {
                      navigate('/notifications');
                      setShowNotifDropdown(false);
                    }}
                    style={{
                      padding: '0.875rem 1.25rem',
                      borderBottom: '1px solid var(--border)',
                      cursor: 'pointer',
                      background: notif.read ? 'transparent' : 'rgba(108,71,255,0.04)',
                      transition: 'var(--transition)',
                      display: 'flex',
                      gap: '0.75rem',
                    }}
                  >
                    <span style={{ fontSize: '1.25rem', flexShrink: 0 }}>{notif.icon}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '0.825rem', fontWeight: 600, marginBottom: '0.2rem' }}>{notif.title}</div>
                      <div style={{ fontSize: '0.775rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{notif.message}</div>
                    </div>
                    {!notif.read && <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--primary)', flexShrink: 0, marginTop: '0.25rem' }} />}
                  </div>
                ))}
              </div>
              <div style={{ padding: '0.75rem 1.25rem', textAlign: 'center' }}>
                <button
                  className="btn btn-ghost"
                  style={{ width: '100%', justifyContent: 'center', fontSize: '0.825rem' }}
                  onClick={() => { navigate('/notifications'); setShowNotifDropdown(false); }}
                >
                  View all notifications
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Avatar */}
        <div
          className="avatar avatar-sm tooltip"
          data-tooltip="My Profile"
          style={{ background: 'linear-gradient(135deg, var(--primary), var(--accent))', color: 'white', cursor: 'pointer' }}
          onClick={() => navigate('/settings')}
        >
          AX
        </div>
      </div>
    </header>
  );
};

export default Topbar;
