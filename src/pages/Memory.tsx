import React, { useState } from 'react';
import { mockMemories, mockCustomers } from '../data/mockData';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Filter, Plus, Download } from 'lucide-react';

const tagColors: Record<string, { bg: string; text: string }> = {
  VIP: { bg: '#6C47FF22', text: '#6C47FF' },
  Premium: { bg: '#00D4FF22', text: '#00D4FF' },
  Developer: { bg: '#00E5A022', text: '#00E5A0' },
  Student: { bg: '#FFB80022', text: '#FFB800' },
  Enterprise: { bg: '#FF4D6D22', text: '#FF4D6D' },
  'Returning Customer': { bg: '#6C47FF22', text: '#8A6FFF' },
  'High Priority': { bg: '#FF4D6D22', text: '#FF4D6D' },
  'Bug Reporter': { bg: '#FFB80022', text: '#FFB800' },
  'Loyal Customer': { bg: '#00E5A022', text: '#00E5A0' },
};

const Memory: React.FC = () => {
  const navigate = useNavigate();
  const { addToast } = useApp();
  const [selectedCustomer, setSelectedCustomer] = useState(mockCustomers[0]);
  const [filterCategory, setFilterCategory] = useState('All');

  const categories = ['All', 'Preferences', 'Professional Goals', 'Interests', 'Pain Points', 'Favorite Products'];
  const filteredMemories = filterCategory === 'All'
    ? mockMemories
    : mockMemories.filter(m => m.category === filterCategory);

  return (
    <div className="page-enter">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.25rem' }}>Memory Dashboard</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            AI-extracted memories with confidence scores
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn btn-secondary" onClick={() => addToast({ type: 'info', title: 'Exporting memories...' })}>
            <Download size={15} /> Export
          </button>
          <button className="btn btn-primary" onClick={() => addToast({ type: 'success', title: '🧠 Memory sync started!' })}>
            <Plus size={15} /> Add Memory
          </button>
        </div>
      </div>

      <div className="memory-grid">
        {/* Left: Customer Selector */}
        <div>
          <div className="memory-sidebar-card">
            <div style={{ fontWeight: 700, fontSize: '0.875rem', marginBottom: '1rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', fontSize: '0.7rem' }}>
              Select Customer
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {mockCustomers.map(customer => (
                <div
                  key={customer.id}
                  onClick={() => setSelectedCustomer(customer)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.75rem',
                    padding: '0.75rem', borderRadius: 'var(--radius-md)',
                    cursor: 'pointer', transition: 'var(--transition)',
                    background: selectedCustomer.id === customer.id ? 'rgba(108,71,255,0.1)' : 'transparent',
                    border: `1px solid ${selectedCustomer.id === customer.id ? 'rgba(108,71,255,0.4)' : 'transparent'}`,
                  }}
                >
                  <div className="avatar avatar-sm" style={{ background: customer.avatarColor, color: 'white' }}>{customer.avatar}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{customer.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{customer.memories} memories</div>
                  </div>
                  <div style={{ width: 8, height: 8, borderRadius: '50%' }} className={`status-${customer.status}`} />
                </div>
              ))}
            </div>
          </div>

          {/* Customer Quick Info */}
          <div className="memory-sidebar-card" style={{ marginTop: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', marginBottom: '1.25rem' }}>
              <div className="avatar avatar-lg" style={{ background: selectedCustomer.avatarColor, color: 'white' }}>{selectedCustomer.avatar}</div>
              <div>
                <div style={{ fontWeight: 800, fontSize: '1.1rem' }}>{selectedCustomer.name}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{selectedCustomer.role}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{selectedCustomer.company}</div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '0.825rem' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--primary)' }}>{selectedCustomer.memories}</div>
                <div style={{ color: 'var(--text-muted)' }}>Memories</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--accent)' }}>{selectedCustomer.conversations}</div>
                <div style={{ color: 'var(--text-muted)' }}>Convs</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontWeight: 800, fontSize: '1.25rem', color: selectedCustomer.health > 85 ? 'var(--success)' : 'var(--warning)' }}>{selectedCustomer.health}</div>
                <div style={{ color: 'var(--text-muted)' }}>Health</div>
              </div>
            </div>

            <div style={{ marginBottom: '0.75rem' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Customer Health
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${selectedCustomer.health}%`, background: selectedCustomer.health > 85 ? 'var(--success)' : 'var(--warning)' }} />
              </div>
            </div>

            {/* Tags */}
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Tags</div>
            <div className="memory-tags-cloud">
              {selectedCustomer.tags.map(tag => {
                const colors = tagColors[tag] || { bg: 'var(--bg-card)', text: 'var(--text-secondary)' };
                return (
                  <span key={tag} className="memory-tag" style={{ background: colors.bg, color: colors.text }}>
                    {tag}
                  </span>
                );
              })}
            </div>

            <button className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center', marginTop: '1rem', fontSize: '0.825rem' }} onClick={() => navigate(`/profile/${selectedCustomer.id}`)}>
              View Full Profile →
            </button>
          </div>
        </div>

        {/* Right: Memory Cards */}
        <div>
          {/* Filter Tabs */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`search-filter ${filterCategory === cat ? 'active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* AI Notes Banner */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(108,71,255,0.1), rgba(0,212,255,0.05))',
            border: '1px solid rgba(108,71,255,0.25)',
            borderRadius: 'var(--radius-lg)',
            padding: '1rem 1.25rem',
            marginBottom: '1.25rem',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '0.75rem',
          }}>
            <span style={{ fontSize: '1.25rem' }}>🧠</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.875rem', marginBottom: '0.25rem' }}>AI Notes</div>
              <div style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{selectedCustomer.aiNotes}</div>
            </div>
          </div>

          {/* Memory Category Cards */}
          <div className="memory-cards-grid">
            {filteredMemories.map((mem, i) => (
              <div key={mem.id} className="memory-category-card" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="memory-category-header">
                  <div className="memory-category-icon" style={{ background: `${mem.color}22` }}>
                    {mem.icon}
                  </div>
                  <div>
                    <div className="memory-category-title">{mem.category}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{mem.items.length} memories</div>
                  </div>
                  <span className="badge badge-success" style={{ marginLeft: 'auto' }}>Active</span>
                </div>
                <div className="memory-items">
                  {mem.items.map(item => (
                    <div key={item.label} className="memory-item">
                      <div className="memory-item-header">
                        <span className="memory-item-label">{item.label}</span>
                        <span className="memory-confidence" style={{ color: item.confidence > 90 ? 'var(--success)' : item.confidence > 75 ? 'var(--warning)' : 'var(--danger)' }}>
                          {item.confidence}%
                        </span>
                      </div>
                      <div className="memory-item-value">{item.value}</div>
                      <div className="progress-bar" style={{ height: 4 }}>
                        <div
                          className="progress-fill"
                          style={{
                            width: `${item.confidence}%`,
                            background: item.confidence > 90 ? 'var(--success)' : item.confidence > 75 ? 'var(--warning)' : 'var(--danger)',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Important Dates */}
            {filterCategory === 'All' && (
              <div className="memory-category-card">
                <div className="memory-category-header">
                  <div className="memory-category-icon" style={{ background: '#FF4D6D22' }}>📅</div>
                  <div>
                    <div className="memory-category-title">Important Dates</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{selectedCustomer.importantDates.length} dates</div>
                  </div>
                </div>
                <div className="memory-items">
                  {selectedCustomer.importantDates.length > 0 ? selectedCustomer.importantDates.map(d => (
                    <div key={d.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 0', borderBottom: '1px solid var(--border)' }}>
                      <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{d.label}</span>
                      <span style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>{d.date}</span>
                    </div>
                  )) : (
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', textAlign: 'center', padding: '1rem 0' }}>No important dates yet</div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Memory;
