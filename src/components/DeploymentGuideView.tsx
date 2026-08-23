import React, { useState } from 'react';
import {
  Rocket,
  CheckCircle,
  Copy,
  Check,
  Terminal,
  Shield,
  Layers,
  Sparkles,
  Download,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

export const DeploymentGuideView: React.FC = () => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyCode = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const steps = [
    {
      step: 1,
      title: 'Enable Fabric Apps (Preview) in Fabric Admin Portal',
      description: 'Your Fabric tenant administrator must enable the "Fabric Apps (preview)" tenant switch.',
      code: `# Navigate to Microsoft Fabric Admin Portal:
1. Open https://app.fabric.microsoft.com
2. Click Gear Icon (Settings) -> Admin Portal -> Tenant Settings
3. Search for "Fabric Apps (preview)" -> Toggle to "Enabled"
4. Apply to Entire Organization or Selected Security Groups`,
      type: 'portal'
    },
    {
      step: 2,
      title: 'Assign Workspace to Fabric Capacity',
      description: 'Fabric Apps require a workspace backed by an active Microsoft Fabric capacity (F-SKU, Trial, or P-SKU).',
      code: `# Workspace Configuration:
Workspace Settings -> Premium / Fabric Capacity -> Select Capacity (e.g. F64 or Fabric Trial)
Assign 'Contributor' or 'Admin' role to developers deploying the application.`,
      type: 'portal'
    },
    {
      step: 3,
      title: 'Scaffold & Authenticate with Rayfin CLI',
      description: 'Rayfin is the official open-source SDK and CLI for Microsoft Fabric Apps development.',
      code: `# Install and verify Rayfin CLI in your terminal:
npm install -g @microsoft/rayfin

# Authenticate with your Microsoft Entra ID (Azure AD) account:
npx rayfin login --tenant-id <your-azure-tenant-id>`,
      type: 'bash'
    },
    {
      step: 4,
      title: 'Build & Package the Microsoft Fabric App',
      description: 'Compile TypeScript models, bundle the Fluent UI React frontend, and validate schemas.',
      code: `# Build frontend production bundle and typecheck Rayfin models:
npm run build

# Test locally with Rayfin backend simulator:
npm run dev`,
      type: 'bash'
    },
    {
      step: 5,
      title: 'Deploy to Microsoft Fabric Workspace (npx rayfin up)',
      description: 'Run the deployment command to push your app, SQL database, and GraphQL API to Fabric.',
      code: `# Deploy directly to your Fabric Workspace:
npx rayfin up --workspace "Enterprise Analytics Workspace" --capacity "Fabric-F64-EastUS"

# The CLI will provision:
# [1] Azure SQL database for entity models (AgentSession, QueryHistoryItem)
# [2] Managed GraphQL CRUD APIs with Entra ID SSO
# [3] Static web hosting with a custom published URL:
#     https://fabric-data-agent-app-ws-fabric-analytics.rayfin.windows.net`,
      type: 'bash'
    },
    {
      step: 6,
      title: 'Connect Fabric Data Agent & Publish',
      description: 'Configure your published Data Agent endpoint URL and grant OneLake permissions.',
      code: `# In Microsoft Fabric Portal:
1. Open your Data Agent item -> Click "Publish"
2. Copy the generated Published URL:
   https://api.fabric.microsoft.com/v1/workspaces/{wsId}/dataagents/{agentId}/query
3. Paste into this Fabric App's Agent Config modal
4. Grant Reader / Consumer permissions on Target Lakehouses (Gold/Silver)`,
      type: 'portal'
    }
  ];

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: 'calc(100vh - 56px)',
      background: 'var(--bg-app)',
      padding: '24px',
      overflowY: 'auto',
      gap: '24px'
    }}>
      {/* Header Banner */}
      <div className="glass-panel" style={{
        padding: '24px',
        background: 'linear-gradient(135deg, rgba(0, 120, 212, 0.15), rgba(0, 229, 255, 0.1), rgba(135, 100, 184, 0.15))',
        border: '1px solid rgba(0, 229, 255, 0.3)',
        borderRadius: '16px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Rocket size={24} style={{ color: '#00E5FF' }} />
              <h1 style={{ fontSize: '22px', fontWeight: 700, fontFamily: 'Outfit, sans-serif' }}>
                Microsoft Fabric App Deployment Center
              </h1>
            </div>
            <p style={{ fontSize: '13.5px', color: '#94A3B8', marginTop: '6px', maxWidth: '750px', lineHeight: '1.6' }}>
              Deploy this full-stack application directly inside your Microsoft Fabric workspace using the <strong>Rayfin SDK</strong> (`npx rayfin up`) or host on Azure Static Web Apps connected to your Fabric Data Agent.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <a
              href="https://learn.microsoft.com/en-us/fabric/"
              target="_blank"
              rel="noreferrer"
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--border-subtle)',
                color: '#F8FAFC',
                borderRadius: '8px',
                padding: '8px 14px',
                fontSize: '12.5px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                textDecoration: 'none'
              }}
            >
              <span>Fabric Docs</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </div>
      </div>

      {/* Deployment Flow Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {steps.map((s, idx) => (
          <div
            key={s.step}
            className="glass-panel"
            style={{
              padding: '20px',
              borderRadius: '14px',
              borderLeft: '4px solid #0078D4'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{
                  background: 'linear-gradient(135deg, #0078D4, #00E5FF)',
                  color: '#0B0F19',
                  fontWeight: 700,
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '13px',
                  flexShrink: 0
                }}>
                  {s.step}
                </span>
                <div>
                  <h2 style={{ fontSize: '15px', fontWeight: 600, color: '#F8FAFC' }}>
                    {s.title}
                  </h2>
                  <p style={{ fontSize: '12.5px', color: '#94A3B8', marginTop: '2px' }}>
                    {s.description}
                  </p>
                </div>
              </div>

              <button
                onClick={() => copyCode(s.code, idx)}
                style={{
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid var(--border-subtle)',
                  color: copiedIndex === idx ? '#10B981' : '#94A3B8',
                  borderRadius: '6px',
                  padding: '4px 10px',
                  fontSize: '11px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                {copiedIndex === idx ? <Check size={12} /> : <Copy size={12} />}
                <span>{copiedIndex === idx ? 'Copied' : 'Copy Commands'}</span>
              </button>
            </div>

            <pre style={{
              background: '#090D16',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '8px',
              padding: '12px 14px',
              fontSize: '12px',
              fontFamily: 'JetBrains Mono, monospace',
              color: '#38BDF8',
              lineHeight: '1.55',
              overflowX: 'auto',
              margin: 0
            }}>
              <code>{s.code}</code>
            </pre>
          </div>
        ))}
      </div>

      {/* Alternative Azure Deployment Option */}
      <div className="glass-panel" style={{ padding: '20px', borderRadius: '14px', border: '1px solid rgba(135, 100, 184, 0.3)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <Shield size={18} style={{ color: '#C084FC' }} />
          <h3 style={{ fontSize: '15px', fontWeight: 600, color: '#F8FAFC' }}>
            Alternative Deployment: Azure Static Web Apps + Fabric Data Agent
          </h3>
        </div>
        <p style={{ fontSize: '12.5px', color: '#94A3B8', lineHeight: '1.6' }}>
          If your organization restricts tenant-level preview features, you can deploy this frontend directly to <strong>Azure Static Web Apps</strong> or <strong>Azure Container Apps</strong>, using Azure Entra ID App Registrations to securely authenticate calls to your published Microsoft Fabric Data Agent endpoint.
        </p>

        <pre style={{
          background: '#090D16',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '8px',
          padding: '12px 14px',
          fontSize: '12px',
          fontFamily: 'JetBrains Mono, monospace',
          color: '#C084FC',
          lineHeight: '1.55',
          overflowX: 'auto',
          marginTop: '12px'
        }}>
          <code>{`# Deploy via Azure CLI:
az staticwebapp create \\
  --name "fabric-data-agent-app" \\
  --resource-group "rg-fabric-analytics" \\
  --source "https://github.com/your-org/fabric-data-agent-app" \\
  --location "eastus2" \\
  --branch "main" \\
  --app-location "/" \\
  --output-location "dist"`}</code>
        </pre>
      </div>
    </div>
  );
};
