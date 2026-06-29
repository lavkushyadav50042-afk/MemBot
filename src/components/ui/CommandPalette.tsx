import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { mockCommandPaletteItems } from '../../data/mockData';
import { Search, X } from 'lucide-react';

const CommandPalette: React.FC = () => {
  const { commandPaletteOpen, setCommandPaletteOpen } = useApp();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (commandPaletteOpen) {
      inputRef.current?.focus();
      setQuery('');
      setSelected(0);
    }
  }, [commandPaletteOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(!commandPaletteOpen);
      }
      if (e.key === 'Escape') setCommandPaletteOpen(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [commandPaletteOpen, setCommandPaletteOpen]);

  if (!commandPaletteOpen) return null;

  const filtered = mockCommandPaletteItems.filter(item =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  const grouped = {
    page: filtered.filter(i => i.type === 'page'),
    customer: filtered.filter(i => i.type === 'customer'),
    action: filtered.filter(i => i.type === 'action'),
  };

  const handleSelect = (path: string) => {
    navigate(path);
    setCommandPaletteOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') setSelected(s => Math.min(s + 1, filtered.length - 1));
    if (e.key === 'ArrowUp') setSelected(s => Math.max(s - 1, 0));
    if (e.key === 'Enter' && filtered[selected]) {
      handleSelect(filtered[selected].path);
    }
  };

  return (
    <div className="command-palette-overlay" onClick={() => setCommandPaletteOpen(false)}>
      <div className="command-palette" onClick={e => e.stopPropagation()}>
        <div className="command-input-wrapper">
          <Search size={18} color="var(--text-muted)" />
          <input
            ref={inputRef}
            className="command-input"
            placeholder="Search pages, customers, actions..."
            value={query}
            onChange={e => { setQuery(e.target.value); setSelected(0); }}
            onKeyDown={handleKeyDown}
          />
          <button
            onClick={() => setCommandPaletteOpen(false)}
            style={{ background: 'none', border: '1px solid var(--border)', borderRadius: '6px', padding: '0.2rem 0.4rem', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '0.7rem' }}
          >
            ESC
          </button>
        </div>

        <div className="command-results">
          {Object.entries(grouped).map(([type, items]) =>
            items.length > 0 && (
              <div key={type}>
                <div className="command-section-label">
                  {type === 'page' ? 'Pages' : type === 'customer' ? 'Customers' : 'Actions'}
                </div>
                {items.map(item => (
                  <div
                    key={item.id}
                    className={`command-item ${filtered.indexOf(item) === selected ? 'selected' : ''}`}
                    onClick={() => handleSelect(item.path)}
                  >
                    <div className="command-item-icon">{item.icon}</div>
                    <span>{item.label}</span>
                    <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.path}</span>
                  </div>
                ))}
              </div>
            )
          )}

          {filtered.length === 0 && (
            <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              No results for "{query}"
            </div>
          )}
        </div>

        <div className="command-footer">
          <div className="command-hint">
            <span className="kbd">↑↓</span> Navigate
          </div>
          <div className="command-hint">
            <span className="kbd">↵</span> Select
          </div>
          <div className="command-hint">
            <span className="kbd">ESC</span> Close
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
