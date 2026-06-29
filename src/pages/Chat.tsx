import React, { useState, useRef, useEffect } from 'react';
import { mockConversations, mockChatMessages } from '../data/mockData';
import { useApp } from '../context/AppContext';
import {
  Send, Copy, Bookmark, Pin, Trash2, RefreshCw, Search,
  Plus, Folder, Star, Share2, Download, MoreHorizontal, ArrowDown,
} from 'lucide-react';

const suggestedQuestions = [
  'What are the key pain points?',
  'Draft a follow-up email',
  'Summarize this conversation',
  'What did we discuss last time?',
];

function renderMarkdown(text: string): string {
  return text
    .replace(/^## (.*$)/gm, '<h2 style="font-size:1rem;font-weight:700;margin:1rem 0 0.4rem;color:inherit">$1</h2>')
    .replace(/^### (.*$)/gm, '<h3 style="font-size:0.95rem;font-weight:600;margin:0.75rem 0 0.35rem">$1</h3>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/^- (.*$)/gm, '<li style="margin:0.2rem 0;margin-left:1rem">$1</li>')
    .replace(/^(\d+)\. (.*$)/gm, '<li style="margin:0.2rem 0;margin-left:1rem"><strong>$1.</strong> $2</li>')
    .replace(/`([^`]+)`/g, '<code style="background:rgba(0,0,0,0.3);padding:0.1rem 0.35rem;border-radius:4px;font-size:0.8em;font-family:JetBrains Mono,monospace">$1</code>')
    .replace(/> 💡 (.*$)/gm, '<div style="background:rgba(108,71,255,0.08);border:1px solid rgba(108,71,255,0.25);border-radius:8px;padding:0.75rem 1rem;margin:0.75rem 0;font-size:0.85rem;color:var(--primary-light)">💡 $1</div>')
    .replace(/\n---\n/g, '<hr style="border:none;border-top:1px solid var(--border);margin:1rem 0"/>')
    .replace(/\n\n/g, '<br/><br/>')
    .replace(/\n/g, '<br/>');
}

const Chat: React.FC = () => {
  const { addToast } = useApp();
  const [messages, setMessages] = useState(mockChatMessages);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const [activeConv, setActiveConv] = useState('conv1');
  const [bookmarked, setBookmarked] = useState<Set<string>>(new Set(['m2', 'm6']));
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, thinking]);

  const sendMessage = () => {
    if (!input.trim() || thinking) return;
    const userMsg = { id: `m${Date.now()}`, role: 'user' as const, content: input, timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }), bookmarked: false, pinned: false };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setThinking(true);

    setTimeout(() => {
      setThinking(false);
      const aiMsg = {
        id: `m${Date.now() + 1}`,
        role: 'assistant' as const,
        content: `Based on Sarah Chen's memory profile and our previous 47 conversations, here's a tailored response:\n\n**Key insight:** I've noticed her communication preference is direct and data-driven. She responds best to bullet points with metrics.\n\n- This aligns with her Q3 objective: reduce churn by 20%\n- She's currently focused on the EU market expansion\n- Her team bandwidth is a constraint — keep suggestions actionable\n\n> 💡 **Memory note:** Sarah mentioned last week that internal alignment is her biggest challenge. Frame solutions around this.`,
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        bookmarked: false,
        pinned: false,
      };
      setMessages(prev => [...prev, aiMsg]);
    }, 2000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const toggleBookmark = (id: string) => {
    setBookmarked(prev => {
      const next = new Set(prev);
      if (next.has(id)) { next.delete(id); addToast({ type: 'info', title: 'Bookmark removed' }); }
      else { next.add(id); addToast({ type: 'success', title: '🔖 Message bookmarked' }); }
      return next;
    });
  };

  const copyMessage = (content: string) => {
    navigator.clipboard.writeText(content).catch(() => {});
    addToast({ type: 'success', title: '✅ Copied to clipboard' });
  };

  return (
    <div className="chat-layout" style={{ height: 'calc(100vh - var(--topbar-height))', margin: '-2rem', overflow: 'hidden' }}>
      {/* Conversations Sidebar */}
      <div className="chat-sidebar">
        <div className="chat-sidebar-header">
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={14} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input className="input" placeholder="Search..." style={{ paddingLeft: '2.25rem', height: 36, fontSize: '0.825rem' }} />
          </div>
          <button className="btn btn-primary" style={{ padding: '0.5rem', minWidth: 36, height: 36 }}>
            <Plus size={16} />
          </button>
        </div>

        {/* Folders */}
        <div className="conv-folders">
          {['All', 'Product', 'Technical', 'Business', 'Design'].map(f => (
            <div key={f} className="folder-item">
              <Folder size={12} />
              {f}
            </div>
          ))}
        </div>

        {/* Conv List */}
        <div className="conv-list-full">
          {mockConversations.map(conv => (
            <div
              key={conv.id}
              className={`conv-list-item ${activeConv === conv.id ? 'active' : ''}`}
              onClick={() => setActiveConv(conv.id)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '0.3rem' }}>
                <div className="avatar avatar-sm" style={{ background: conv.avatarColor, color: 'white' }}>
                  {conv.customerAvatar}
                </div>
                <span className="conv-list-name">{conv.customerName}</span>
                {conv.pinned && <Pin size={10} color="var(--primary)" style={{ marginLeft: 'auto', flexShrink: 0 }} />}
              </div>
              <div className="conv-list-name" style={{ fontSize: '0.8rem', fontWeight: 600 }}>{conv.title}</div>
              <div className="conv-list-preview">{conv.preview}</div>
              <div className="conv-list-meta">
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{conv.timestamp}</span>
                <div style={{ display: 'flex', gap: '0.3rem' }}>
                  {conv.labels.map(l => (
                    <span key={l} style={{
                      fontSize: '0.6rem', fontWeight: 700,
                      padding: '0.1rem 0.4rem',
                      background: 'var(--primary-glow)',
                      color: 'var(--primary-light)',
                      borderRadius: 'var(--radius-full)',
                    }}>{l}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Main */}
      <div className="chat-main">
        {/* Chat Header */}
        <div className="chat-header">
          <div className="avatar avatar-md" style={{ background: '#6C47FF', color: 'white' }}>SC</div>
          <div className="chat-header-info">
            <div className="chat-header-title">Q3 Product Launch Strategy</div>
            <div className="chat-header-sub" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="status-dot status-online" />
              Sarah Chen · 128 memories · 47 conversations
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button className="btn btn-ghost" style={{ padding: '0.5rem', fontSize: '0.8rem' }} onClick={() => addToast({ type: 'success', title: '🔗 Share link copied!' })}>
              <Share2 size={15} />
            </button>
            <button className="btn btn-ghost" style={{ padding: '0.5rem' }} onClick={() => addToast({ type: 'info', title: '📥 Exporting chat...' })}>
              <Download size={15} />
            </button>
            <button className="btn btn-ghost" style={{ padding: '0.5rem' }}>
              <MoreHorizontal size={15} />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="chat-messages">
          {messages.map(msg => (
            <div key={msg.id} className={`message-group ${msg.role}`}>
              <div className="message-avatar" style={{
                background: msg.role === 'user'
                  ? '#6C47FF'
                  : 'linear-gradient(135deg, #00E5A0, #00D4FF)',
                color: 'white',
              }}>
                {msg.role === 'user' ? 'SC' : '🧠'}
              </div>
              <div className="message-content-wrap">
                <div className="message-meta">
                  <span style={{ fontWeight: 600 }}>{msg.role === 'user' ? 'Sarah Chen' : 'MemBot AI'}</span>
                  <span>{msg.timestamp}</span>
                  {bookmarked.has(msg.id) && <Bookmark size={12} color="var(--warning)" fill="var(--warning)" />}
                  {msg.pinned && <Pin size={12} color="var(--primary)" />}
                </div>
                <div
                  className={`message-bubble ${msg.role}`}
                  dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.content) }}
                />
                <div className="message-actions">
                  <button className="msg-action-btn tooltip" data-tooltip="Copy" onClick={() => copyMessage(msg.content)}>
                    <Copy size={12} />
                  </button>
                  <button
                    className="msg-action-btn tooltip"
                    data-tooltip={bookmarked.has(msg.id) ? 'Remove bookmark' : 'Bookmark'}
                    onClick={() => toggleBookmark(msg.id)}
                  >
                    <Bookmark size={12} fill={bookmarked.has(msg.id) ? 'var(--warning)' : 'none'} color={bookmarked.has(msg.id) ? 'var(--warning)' : undefined} />
                  </button>
                  {msg.role === 'assistant' && (
                    <button className="msg-action-btn tooltip" data-tooltip="Regenerate" onClick={() => addToast({ type: 'info', title: '🔄 Regenerating...' })}>
                      <RefreshCw size={12} />
                    </button>
                  )}
                  <button className="msg-action-btn tooltip" data-tooltip="Delete" onClick={() => {
                    setMessages(prev => prev.filter(m => m.id !== msg.id));
                    addToast({ type: 'info', title: 'Message deleted' });
                  }}>
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {thinking && (
            <div className="message-group assistant">
              <div className="message-avatar" style={{ background: 'linear-gradient(135deg, #00E5A0, #00D4FF)', color: 'white' }}>🧠</div>
              <div>
                <div className="message-meta">
                  <span style={{ fontWeight: 600 }}>MemBot AI</span>
                  <span style={{ color: 'var(--primary)', fontSize: '0.75rem' }}>analyzing memories...</span>
                </div>
                <div className="ai-thinking-bubble">
                  <div className="thinking-dot" />
                  <div className="thinking-dot" />
                  <div className="thinking-dot" />
                  <span className="ai-thinking-text">Searching 128 memories for Sarah Chen...</span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="chat-input-area">
          <div className="suggested-questions">
            {suggestedQuestions.map(q => (
              <button key={q} className="suggested-q" onClick={() => setInput(q)}>
                {q}
              </button>
            ))}
          </div>
          <div className="chat-input-box">
            <textarea
              ref={textareaRef}
              className="chat-textarea"
              placeholder="Message MemBot... (Shift+Enter for new line)"
              value={input}
              rows={1}
              onChange={e => {
                setInput(e.target.value);
                e.target.style.height = 'auto';
                e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
              }}
              onKeyDown={handleKeyDown}
            />
            <button
              className="chat-send-btn"
              onClick={sendMessage}
              disabled={!input.trim() || thinking}
            >
              <Send size={16} />
            </button>
          </div>
          <div style={{ textAlign: 'center', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            MemBot AI X remembers your customers across all sessions · Powered by AI Memory
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
