import React from 'react';
import { X, Layers, Globe, Key, CheckCircle2, ExternalLink } from 'lucide-react';

interface PortalDeploymentGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PortalDeploymentGuideModal: React.FC<PortalDeploymentGuideModalProps> = ({
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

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
        maxWidth: '750px',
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #0078D4, #008272)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF'
            }}>
              <Layers size={18} />
            </div>
            <div>
              <h2 style={{ fontSize: '17px', fontWeight: 700, color: '#0F172A' }}>
                How to Deploy as a Microsoft Fabric App (UI Steps)
              </h2>
              <p style={{ fontSize: '12px', color: '#64748B' }}>
                Deploy directly inside your Microsoft Fabric Workspace (app.fabric.microsoft.com)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{ background: 'transparent', border: 'none', color: '#64748B', cursor: 'pointer' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Content Body */}
        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          
          {/* Step 1 */}
          <div style={{ border: '1px solid #E2E8F0', borderRadius: '10px', padding: '16px', background: '#F8FAFC' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <span style={{ background: '#0D9488', color: '#FFFFFF', fontWeight: 700, borderRadius: '50%', width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px' }}>
                1
              </span>
              <h3 style={{ fontSize: '14.5px', fontWeight: 600, color: '#0F172A' }}>
                Enable "Fabric Apps (preview)" in Microsoft Fabric Admin Portal
              </h3>
            </div>
            <ol style={{ fontSize: '13px', color: '#475569', lineHeight: '1.7', paddingLeft: '28px' }}>
              <li>Open <strong><a href="https://app.fabric.microsoft.com" target="_blank" rel="noreferrer" style={{ color: '#0D9488' }}>app.fabric.microsoft.com</a></strong>.</li>
              <li>Click the <strong>Gear Icon (Settings)</strong> in the top right &rarr; select <strong>Admin Portal</strong>.</li>
              <li>Click <strong>Tenant Settings</strong> &rarr; scroll to <strong>Developer Settings</strong>.</li>
              <li>Find <strong>Fabric Apps (preview)</strong> &rarr; Toggle switch to <strong>Enabled</strong> &rarr; Click <strong>Apply</strong>.</li>
            </ol>
          </div>

          {/* Step 2 */}
          <div style={{ border: '1px solid #E2E8F0', borderRadius: '10px', padding: '16px', background: '#F8FAFC' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <span style={{ background: '#0D9488', color: '#FFFFFF', fontWeight: 700, borderRadius: '50%', width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px' }}>
                2
              </span>
              <h3 style={{ fontSize: '14.5px', fontWeight: 600, color: '#0F172A' }}>
                Create Fabric App in Your Fabric Workspace
              </h3>
            </div>
            <ol style={{ fontSize: '13px', color: '#475569', lineHeight: '1.7', paddingLeft: '28px' }}>
              <li>Navigate to your <strong>Workspace</strong> (e.g. <em>Enterprise Analytics Workspace</em>).</li>
              <li>Click <strong>+ New item</strong> at the top of your workspace.</li>
              <li>Select <strong>Fabric App (preview)</strong>.</li>
              <li>Give your app a name: <strong>Sales2Signoff Chatbot</strong> &rarr; Click <strong>Create</strong>.</li>
            </ol>
          </div>

          {/* Step 3 */}
          <div style={{ border: '1px solid #E2E8F0', borderRadius: '10px', padding: '16px', background: '#F8FAFC' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <span style={{ background: '#0D9488', color: '#FFFFFF', fontWeight: 700, borderRadius: '50%', width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px' }}>
                3
              </span>
              <h3 style={{ fontSize: '14.5px', fontWeight: 600, color: '#0F172A' }}>
                Get the Data Agent Publish URL from Fabric
              </h3>
            </div>
            <ol style={{ fontSize: '13px', color: '#475569', lineHeight: '1.7', paddingLeft: '28px' }}>
              <li>In your Fabric Workspace, click on your <strong>Data Agent</strong> item.</li>
              <li>In the top toolbar, click <strong>Publish</strong>.</li>
              <li>Copy the generated <strong>Published Endpoint URL</strong>:
                <div style={{ background: '#FFFFFF', border: '1px solid #CBD5E1', padding: '6px 10px', borderRadius: '6px', fontFamily: 'monospace', fontSize: '11.5px', color: '#0D9488', marginTop: '4px' }}>
                  https://api.fabric.microsoft.com/v1/workspaces/&#123;workspaceId&#125;/dataagents/&#123;agentId&#125;/query
                </div>
              </li>
              <li>In this app, click <strong>Settings</strong> and paste your published URL!</li>
            </ol>
          </div>

          {/* Step 4: Dynamic Variables */}
          <div style={{ border: '1px solid #E2E8F0', borderRadius: '10px', padding: '16px', background: '#F8FAFC' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <span style={{ background: '#0D9488', color: '#FFFFFF', fontWeight: 700, borderRadius: '50%', width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px' }}>
                4
              </span>
              <h3 style={{ fontSize: '14.5px', fontWeight: 600, color: '#0F172A' }}>
                Dynamic Variables in Fabric App
              </h3>
            </div>
            <p style={{ fontSize: '12.5px', color: '#475569', marginBottom: '8px' }}>
              All parameters are dynamically adjustable without rebuilding:
            </p>
            <ul style={{ fontSize: '12.5px', color: '#475569', lineHeight: '1.6', paddingLeft: '20px' }}>
              <li><strong>Data Agent Publish URL</strong>: Configurable in UI Settings.</li>
              <li><strong>Auth Token (Bearer Token / Entra ID)</strong>: Passed dynamically with query payloads.</li>
              <li><strong>Workspace ID</strong>: Dynamically bound to the target Fabric workspace.</li>
              <li><strong>Mock vs Live Mode</strong>: Toggle instantly in UI settings to test dummy queries or live Lakehouse queries.</li>
            </ul>
          </div>

        </div>

        {/* Footer */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          padding: '14px 24px',
          borderTop: '1px solid #E5E7EB',
          background: '#F8FAFC'
        }}>
          <button
            onClick={onClose}
            style={{
              background: '#0D9488',
              border: 'none',
              color: '#FFFFFF',
              borderRadius: '6px',
              padding: '7px 20px',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
