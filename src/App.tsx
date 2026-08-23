import React, { useState, useEffect, useRef } from 'react';
import {
  MessageSquare,
  Plus,
  SlidersHorizontal,
  Home,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Send,
  Trash2,
  Sparkles,
  Bot,
  Settings,
  Rocket
} from 'lucide-react';
import { dataAgentService } from './services/dataAgentService';
import { historyStorageService } from './services/historyStorageService';
import { DynamicSettingsModal } from './components/DynamicSettingsModal';
import { PortalDeploymentGuideModal } from './components/PortalDeploymentGuideModal';
import { ChatSession, ChatMessage, DynamicAppConfig } from './types';
import './styles/app.css';

export const App: React.FC = () => {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string>('');
  const [inputPrompt, setInputPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isDeployGuideOpen, setIsDeployGuideOpen] = useState<boolean>(false);
  const [config, setConfig] = useState<DynamicAppConfig>(dataAgentService.getConfig());

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize sessions
  useEffect(() => {
    loadSessions();
  }, []);

  const loadSessions = () => {
    const list = historyStorageService.getSessions();
    setSessions(list);
    if (list.length > 0 && (!activeSessionId || !list.find(s => s.id === activeSessionId))) {
      setActiveSessionId(list[0].id);
    }
  };

  const activeSession = sessions.find(s => s.id === activeSessionId) || sessions[0];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeSession?.messages, isLoading]);

  const handleNewChat = () => {
    const newS = historyStorageService.createNewSession('New chat');
    loadSessions();
    setActiveSessionId(newS.id);
  };

  const handleDeleteSession = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    historyStorageService.deleteSession(id);
    loadSessions();
  };

  const handleSendMessage = async (textToSend?: string) => {
    const prompt = textToSend || inputPrompt.trim();
    if (!prompt || isLoading || !activeSession) return;

    const userMessage: ChatMessage = {
      id: 'msg-' + Date.now() + '-user',
      sender: 'user',
      content: prompt,
      timestamp: new Date().toISOString()
    };

    historyStorageService.addMessageToSession(activeSession.id, userMessage);
    loadSessions();
    setInputPrompt('');
    setIsLoading(true);

    try {
      const response = await dataAgentService.queryAgent(prompt, activeSession.id);
      historyStorageService.addMessageToSession(activeSession.id, response);
      loadSessions();
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div style={{ display: 'flex', width: '100vw', height: '100vh', overflow: 'hidden', background: '#FFFFFF' }}>
      
      {/* Unified Single Sidebar (No separate icon rail) */}
      {isSidebarOpen && (
        <aside style={{
          width: '250px',
          background: 'var(--sidebar-bg)',
          borderRight: '1px solid rgba(255, 255, 255, 0.05)',
          display: 'flex',
          flexDirection: 'column',
          padding: '16px 14px',
          flexShrink: 0,
          height: '100vh',
          overflowY: 'auto'
        }}>
          {/* Top Logo & Brand Bar */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '18px',
            padding: '2px 4px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
              <div style={{
                width: '28px',
                height: '28px',
                borderRadius: '7px',
                background: 'linear-gradient(135deg, #14B8A6, #0D9488)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 10px rgba(20, 184, 166, 0.3)'
              }}>
                <Bot size={17} />
              </div>
              <span style={{ fontSize: '15px', fontWeight: 600, color: '#FFFFFF', letterSpacing: '-0.01em' }}>
                Chatbot
              </span>
            </div>

            <button
              onClick={() => setIsSidebarOpen(false)}
              title="Collapse sidebar"
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                padding: '4px',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <ChevronsLeft size={16} />
            </button>
          </div>

          {/* '+ New chat' Button */}
          <button
            onClick={handleNewChat}
            style={{
              width: '100%',
              background: 'var(--teal-btn-bg)',
              border: '1px solid var(--teal-btn-border)',
              borderRadius: '8px',
              color: '#FFFFFF',
              padding: '10px 14px',
              fontSize: '13px',
              fontWeight: 500,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '7px',
              cursor: 'pointer',
              marginBottom: '20px',
              transition: 'background 0.15s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = '#0E4857'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'var(--teal-btn-bg)'}
          >
            <Plus size={16} style={{ color: '#14B8A6' }} />
            <span>New chat</span>
          </button>

          {/* Section Header: RECENT CHATS */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 6px',
            marginBottom: '10px'
          }}>
            <span style={{
              fontSize: '11px',
              fontWeight: 600,
              color: 'var(--text-muted)',
              letterSpacing: '0.05em',
              textTransform: 'uppercase'
            }}>
              RECENT CHATS
            </span>
            <SlidersHorizontal size={13} style={{ color: 'var(--text-muted)', cursor: 'pointer' }} />
          </div>

          {/* Recent Chats List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1, overflowY: 'auto' }}>
            {sessions.map(s => {
              const isSelected = s.id === activeSessionId;
              return (
                <div
                  key={s.id}
                  onClick={() => setActiveSessionId(s.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '8px 10px',
                    borderRadius: '6px',
                    background: isSelected ? 'var(--sidebar-active)' : 'transparent',
                    color: isSelected ? '#FFFFFF' : 'var(--text-light)',
                    fontSize: '12.5px',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!isSelected) e.currentTarget.style.background = 'var(--sidebar-hover)';
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected) e.currentTarget.style.background = 'transparent';
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflow: 'hidden', flex: 1 }}>
                    <MessageSquare size={13} style={{ color: isSelected ? '#14B8A6' : 'var(--text-muted)', flexShrink: 0 }} />
                    <span style={{
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      fontSize: '12.5px'
                    }}>
                      {s.title}
                    </span>
                  </div>

                  {sessions.length > 1 && (
                    <button
                      onClick={(e) => handleDeleteSession(s.id, e)}
                      title="Delete chat"
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--text-muted)',
                        cursor: 'pointer',
                        padding: '2px',
                        opacity: isSelected ? 0.8 : 0.4
                      }}
                    >
                      <Trash2 size={12} />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom Settings Button in Sidebar */}
          <div
            onClick={() => setIsSettingsOpen(true)}
            style={{
              padding: '9px 10px',
              borderRadius: '6px',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              marginTop: 'auto',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                AGENT PUBLISH URL
              </div>
              <div style={{
                fontSize: '11px',
                color: config.isMockMode ? '#14B8A6' : '#38BDF8',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                marginTop: '2px',
                fontFamily: 'monospace',
                maxWidth: '160px'
              }}>
                {config.isMockMode ? '🧪 Dummy / Mock URL' : config.dataAgentPublishUrl}
              </div>
            </div>
            <Settings size={15} style={{ color: 'var(--text-muted)' }} />
          </div>

        </aside>
      )}

      {/* Main Workspace Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden', minWidth: 0 }}>
        
        {/* Clean Top Header (No user name, No question mark icon) */}
        <header style={{
          height: '52px',
          background: 'var(--header-bg)',
          borderBottom: '1px solid var(--header-border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 20px',
          flexShrink: 0
        }}>
          {/* Left: Breadcrumbs & Toggle Sidebar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {!isSidebarOpen && (
              <button
                onClick={() => setIsSidebarOpen(true)}
                title="Expand sidebar"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#64748B',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '4px'
                }}
              >
                <ChevronsRight size={17} />
              </button>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#64748B' }}>
              <Home size={14} style={{ color: '#64748B' }} />
              <span>Home</span>
              <ChevronRight size={13} style={{ color: '#94A3B8' }} />
              <span style={{ color: '#0F172A', fontWeight: 500 }}>Chatbot</span>
            </div>
          </div>

          {/* Right: Fabric Deployment & Config */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              onClick={() => setIsDeployGuideOpen(true)}
              title="Step-by-step deployment guide in Microsoft Fabric"
              style={{
                background: 'rgba(13, 148, 136, 0.08)',
                border: '1px solid rgba(13, 148, 136, 0.25)',
                color: '#0D9488',
                borderRadius: '6px',
                padding: '5px 12px',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              <Rocket size={13} />
              <span>Deploy to Fabric (UI)</span>
            </button>

            <button
              onClick={() => setIsSettingsOpen(true)}
              title="Configure Data Agent URL & Auth"
              style={{
                background: 'transparent',
                border: '1px solid #E2E8F0',
                color: '#475569',
                borderRadius: '6px',
                padding: '5px 10px',
                fontSize: '12px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              <Settings size={14} />
              <span>Settings</span>
            </button>
          </div>
        </header>

        {/* Chat Messages Body */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: '24px 32px',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          maxWidth: '900px',
          width: '100%',
          margin: '0 auto'
        }}>
          {(!activeSession?.messages || activeSession.messages.length === 0) ? (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '75%',
              textAlign: 'center',
              color: '#64748B'
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: 'rgba(20, 184, 166, 0.12)',
                color: '#0D9488',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '14px'
              }}>
                <Sparkles size={24} />
              </div>
              <h2 style={{ fontSize: '18px', fontWeight: 600, color: '#0F172A', marginBottom: '6px' }}>
                How can I help you today?
              </h2>
              <p style={{ fontSize: '13px', color: '#64748B', maxWidth: '440px', lineHeight: '1.5' }}>
                Ask about project budgets, hours remaining, member utilization, or query your connected Microsoft Fabric Data Agent.
              </p>

              {/* Sample quick pills */}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '20px' }}>
                {[
                  'What is the project budget spent vs remaining?',
                  'Show team member utilization across projects',
                  'Are there any projects exceeding allocated hours?'
                ].map((sample, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(sample)}
                    style={{
                      background: '#F8FAFC',
                      border: '1px solid #E2E8F0',
                      borderRadius: '20px',
                      padding: '6px 14px',
                      fontSize: '12px',
                      color: '#334155',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = '#14B8A6';
                      e.currentTarget.style.background = '#F0FDFA';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = '#E2E8F0';
                      e.currentTarget.style.background = '#F8FAFC';
                    }}
                  >
                    {sample}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            activeSession.messages.map(msg => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignSelf: isUser ? 'flex-end' : 'flex-start',
                    maxWidth: isUser ? '75%' : '88%'
                  }}
                >
                  <div style={{
                    fontSize: '11px',
                    color: '#94A3B8',
                    marginBottom: '4px',
                    alignSelf: isUser ? 'flex-end' : 'flex-start'
                  }}>
                    {isUser ? 'You' : config.agentName} • {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>

                  <div style={{
                    background: isUser ? '#0D9488' : '#F8FAFC',
                    color: isUser ? '#FFFFFF' : '#0F172A',
                    border: isUser ? 'none' : '1px solid #E2E8F0',
                    borderRadius: isUser ? '16px 16px 2px 16px' : '16px 16px 16px 2px',
                    padding: '14px 18px',
                    fontSize: '13.5px',
                    lineHeight: '1.6',
                    boxShadow: isUser ? '0 2px 8px rgba(13, 148, 136, 0.2)' : '0 1px 3px rgba(0,0,0,0.05)',
                    whiteSpace: 'pre-wrap'
                  }}>
                    {msg.content}

                    {/* Table Data */}
                    {msg.tableData && (
                      <div style={{ marginTop: '12px', overflowX: 'auto', borderRadius: '8px', border: '1px solid #E2E8F0', background: '#FFFFFF' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px', textAlign: 'left' }}>
                          <thead>
                            <tr style={{ background: '#F1F5F9', borderBottom: '1px solid #E2E8F0' }}>
                              {msg.tableData.columns.map((col, cIdx) => (
                                <th key={cIdx} style={{ padding: '7px 10px', color: '#475569', fontWeight: 600 }}>{col}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {msg.tableData.rows.map((row, rIdx) => (
                              <tr key={rIdx} style={{ borderBottom: '1px solid #F1F5F9' }}>
                                {row.map((cell, cellIdx) => (
                                  <td key={cellIdx} style={{ padding: '7px 10px', color: '#1E293B' }}>{String(cell)}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {/* Generated SQL */}
                    {msg.generatedSql && (
                      <pre style={{
                        marginTop: '10px',
                        background: '#0F172A',
                        color: '#38BDF8',
                        padding: '10px',
                        borderRadius: '6px',
                        fontSize: '11.5px',
                        fontFamily: 'monospace',
                        overflowX: 'auto'
                      }}>
                        <code>{msg.generatedSql}</code>
                      </pre>
                    )}
                  </div>
                </div>
              );
            })
          )}

          {/* Loading bubble */}
          {isLoading && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#0D9488', fontSize: '13px', padding: '10px 14px', background: '#F0FDFA', borderRadius: '12px', width: 'fit-content', border: '1px solid #CCFBF1' }}>
              <Sparkles size={14} className="animate-spin" />
              <span>Querying Fabric Data Agent...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Bottom Floating Input Bar */}
        <div style={{
          padding: '0 24px 20px 24px',
          background: 'transparent',
          display: 'flex',
          justifyContent: 'center',
          flexShrink: 0
        }}>
          <div style={{
            width: '100%',
            maxWidth: '820px',
            background: '#FFFFFF',
            border: '1px solid #CBD5E1',
            borderRadius: '30px',
            boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.08)',
            display: 'flex',
            alignItems: 'center',
            padding: '6px 8px 6px 20px',
            transition: 'border-color 0.15s ease'
          }}>
            <input
              type="text"
              value={inputPrompt}
              onChange={(e) => setInputPrompt(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about project budgets, hours remaining, member utilization..."
              disabled={isLoading}
              style={{
                flex: 1,
                border: 'none',
                outline: 'none',
                fontSize: '13.5px',
                color: '#1E293B',
                background: 'transparent',
                padding: '6px 0'
              }}
            />

            {/* Pill Send Button */}
            <button
              onClick={() => handleSendMessage()}
              disabled={!inputPrompt.trim() || isLoading}
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                background: inputPrompt.trim() && !isLoading ? '#14B8A6' : '#E2E8F0',
                border: 'none',
                color: inputPrompt.trim() && !isLoading ? '#FFFFFF' : '#94A3B8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: inputPrompt.trim() && !isLoading ? 'pointer' : 'default',
                transition: 'all 0.15s ease',
                flexShrink: 0
              }}
            >
              <Send size={15} />
            </button>
          </div>
        </div>

      </div>

      {/* Dynamic Settings Modal */}
      <DynamicSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onConfigSaved={(updated) => setConfig(updated)}
      />

      {/* Fabric UI Deployment Guide Modal */}
      <PortalDeploymentGuideModal
        isOpen={isDeployGuideOpen}
        onClose={() => setIsDeployGuideOpen(false)}
      />

    </div>
  );
};
export default App;
