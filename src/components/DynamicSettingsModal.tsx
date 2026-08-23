import React, { useState } from 'react';
import { DynamicAppConfig } from '../types';
import { dataAgentService } from '../services/dataAgentService';
import { X, Globe, Key, Check, RefreshCw, Layers, Sparkles } from 'lucide-react';

interface DynamicSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfigSaved: (config: DynamicAppConfig) => void;
}

export const DynamicSettingsModal: React.FC<DynamicSettingsModalProps> = ({
  isOpen,
  onClose,
  onConfigSaved
}) => {
  const [config, setConfig] = useState<DynamicAppConfig>(dataAgentService.getConfig());
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);

  if (!isOpen) return null;

  const handleTest = async () => {
    setIsTesting(true);
    setTestResult(null);
    try {
      if (config.isMockMode) {
        await new Promise(r => setTimeout(r, 400));
        setTestResult({ success: true, message: `Connected to Mock Engine for workspace "${config.workspaceName}"!` });
      } else {
        const res = await fetch(config.dataAgentPublishUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${config.authToken}`,
            'X-Fabric-Workspace-Id': config.workspaceId
          },
          body: JSON.stringify({ ping: true })
        });
        if (res.ok) {
          setTestResult({ success: true, message: `Live Fabric Data Agent reachable! (HTTP ${res.status})` });
        } else {
          setTestResult({ success: false, message: `Data Agent returned HTTP ${res.status}: ${res.statusText}` });
        }
      }
    } catch (e: any) {
      setTestResult({ success: false, message: e.message || 'Connection failed' });
    } finally {
      setIsTesting(false);
    }
  };

  const handleSave = () => {
    const updated = dataAgentService.saveConfig(config);
    onConfigSaved(updated);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0, 0, 0, 0.65)',
      backdropFilter: 'blur(4px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      padding: '16px'
    }}>
      <div style={{
        background: '#FFFFFF',
        borderRadius: '12px',
        width: '100%',
        maxWidth: '600px',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
        color: '#1E293B',
        border: '1px solid #E2E8F0'
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '18px 24px',
          borderBottom: '1px solid #E5E7EB',
          background: '#F8FAFC'
        }}>
          <div>
            <h2 style={{ fontSize: '17px', fontWeight: 600, color: '#0F172A' }}>
              Microsoft Fabric Data Agent Configuration
            </h2>
            <p style={{ fontSize: '12px', color: '#64748B', marginTop: '2px' }}>
              Provide your workspace details and published Data Agent URL
            </p>
          </div>
          <button
            onClick={onClose}
            style={{ background: 'transparent', border: 'none', color: '#64748B', cursor: 'pointer' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Form Body */}
        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          
          {/* Mode Switcher */}
          <div style={{
            background: config.isMockMode ? '#F0FDFA' : '#F0F9FF',
            border: `1px solid ${config.isMockMode ? '#5EEAD4' : '#7DD3FC'}`,
            borderRadius: '8px',
            padding: '12px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: config.isMockMode ? '#0F766E' : '#0369A1' }}>
                {config.isMockMode ? '🧪 Mock / Dummy URL Mode (Active)' : '⚡ Live Fabric Data Agent Endpoint (Active)'}
              </div>
              <div style={{ fontSize: '12px', color: '#64748B', marginTop: '2px' }}>
                {config.isMockMode
                  ? 'Simulates dynamic responses, budget queries, and member utilization.'
                  : 'Sends real HTTP POST queries to your published Data Agent endpoint.'}
              </div>
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
              <span style={{ fontSize: '12px', fontWeight: 500, color: '#475569' }}>Mock Mode</span>
              <input
                type="checkbox"
                checked={config.isMockMode}
                onChange={(e) => setConfig({ ...config, isMockMode: e.target.checked })}
                style={{ width: '18px', height: '18px', accentColor: '#14B8A6', cursor: 'pointer' }}
              />
            </label>
          </div>

          {/* Published URL */}
          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
              <Globe size={14} style={{ color: '#0D9488' }} />
              <span>Data Agent Publish URL</span>
            </label>
            <input
              type="text"
              value={config.dataAgentPublishUrl}
              onChange={(e) => setConfig({ ...config, dataAgentPublishUrl: e.target.value })}
              placeholder="https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataagents/{agentId}/query"
              style={{
                width: '100%',
                border: '1px solid #CBD5E1',
                borderRadius: '6px',
                padding: '9px 12px',
                fontSize: '12.5px',
                fontFamily: 'monospace',
                outline: 'none',
                color: '#0F172A',
                background: '#FFFFFF'
              }}
            />
          </div>

          {/* Auth Token */}
          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
              <Key size={14} style={{ color: '#0D9488' }} />
              <span>Authentication Token (Bearer Token / Entra ID)</span>
            </label>
            <input
              type="password"
              value={config.authToken}
              onChange={(e) => setConfig({ ...config, authToken: e.target.value })}
              placeholder="Enter Bearer token or Entra ID token..."
              style={{
                width: '100%',
                border: '1px solid #CBD5E1',
                borderRadius: '6px',
                padding: '9px 12px',
                fontSize: '13px',
                fontFamily: 'monospace',
                outline: 'none',
                color: '#0F172A'
              }}
            />
          </div>

          {/* Workspace Name & Workspace ID (Profile name removed as requested) */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                <Layers size={14} style={{ color: '#0D9488' }} />
                <span>Workspace Name</span>
              </label>
              <input
                type="text"
                value={config.workspaceName}
                onChange={(e) => setConfig({ ...config, workspaceName: e.target.value })}
                placeholder="e.g. Sales2Signoff Analytics"
                style={{
                  width: '100%',
                  border: '1px solid #CBD5E1',
                  borderRadius: '6px',
                  padding: '9px 12px',
                  fontSize: '13px',
                  outline: 'none',
                  color: '#0F172A'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                <Layers size={14} style={{ color: '#0D9488' }} />
                <span>Workspace ID</span>
              </label>
              <input
                type="text"
                value={config.workspaceId}
                onChange={(e) => setConfig({ ...config, workspaceId: e.target.value })}
                placeholder="e.g. ws-sales2signoff-01"
                style={{
                  width: '100%',
                  border: '1px solid #CBD5E1',
                  borderRadius: '6px',
                  padding: '9px 12px',
                  fontSize: '13px',
                  fontFamily: 'monospace',
                  outline: 'none',
                  color: '#0F172A'
                }}
              />
            </div>
          </div>

          {/* Test connection row */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '10px', borderTop: '1px solid #F1F5F9' }}>
            <button
              onClick={handleTest}
              disabled={isTesting}
              style={{
                background: '#F8FAFC',
                border: '1px solid #CBD5E1',
                color: '#334155',
                borderRadius: '6px',
                padding: '7px 14px',
                fontSize: '12px',
                fontWeight: 500,
                cursor: isTesting ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <RefreshCw size={13} className={isTesting ? 'animate-spin' : ''} />
              <span>{isTesting ? 'Testing...' : 'Test Connection'}</span>
            </button>

            {testResult && (
              <div style={{
                fontSize: '12px',
                color: testResult.success ? '#059669' : '#DC2626',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}>
                {testResult.success ? <Check size={14} /> : <X size={14} />}
                <span>{testResult.message}</span>
              </div>
            )}
          </div>

        </div>

        {/* Footer */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          gap: '10px',
          padding: '14px 24px',
          borderTop: '1px solid #E5E7EB',
          background: '#F8FAFC'
        }}>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: '1px solid #CBD5E1',
              color: '#64748B',
              borderRadius: '6px',
              padding: '7px 16px',
              fontSize: '13px',
              cursor: 'pointer'
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            style={{
              background: '#0D9488',
              border: 'none',
              color: '#FFFFFF',
              borderRadius: '6px',
              padding: '7px 18px',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            Save Changes
          </button>
        </div>

      </div>
    </div>
  );
};
