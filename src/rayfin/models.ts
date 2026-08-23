/**
 * Microsoft Fabric Apps (Preview) - Rayfin Data Models
 * 
 * Fabric Apps uses Rayfin decorators to define declarative data models.
 * When deployed via `npx rayfin up`, the Rayfin runtime in Microsoft Fabric
 * automatically provisions a SQL database, GraphQL APIs, and Entra ID SSO.
 */

// Decorator mock stubs for local bundling & Rayfin schema introspection
export function entity(target: any) { return target; }
export function uuid() { return (target: any, propertyKey: string) => {}; }
export function text() { return (target: any, propertyKey: string) => {}; }
export function json() { return (target: any, propertyKey: string) => {}; }
export function datetime() { return (target: any, propertyKey: string) => {}; }
export function number() { return (target: any, propertyKey: string) => {}; }
export function boolean() { return (target: any, propertyKey: string) => {}; }
export function index() { return (target: any, propertyKey: string) => {}; }

@entity
export class AgentSession {
  @uuid()
  id: string = '';

  @text()
  title: string = 'New Data Agent Session';

  @text()
  workspaceId: string = 'ws-fabric-analytics-01';

  @text()
  targetLakehouse: string = 'Lakehouse_Enterprise_Gold';

  @datetime()
  createdAt: string = new Date().toISOString();

  @datetime()
  updatedAt: string = new Date().toISOString();

  @text()
  agentPublishUrl: string = 'https://api.fabric.microsoft.com/v1/workspaces/ws-fabric-analytics-01/dataagents/agent-lakehouse-copilot/query';

  @json()
  tags: string[] = ['sales', 'analytics', 'copilot'];

  @number()
  messageCount: number = 0;

  @number()
  totalTokensUsed: number = 0;
}

@entity
export class QueryHistoryItem {
  @uuid()
  id: string = '';

  @uuid()
  @index()
  sessionId: string = '';

  @text()
  userPrompt: string = '';

  @text()
  agentResponse: string = '';

  @text()
  generatedSql?: string;

  @text()
  generatedDax?: string;

  @json()
  reasoningSteps: Array<{
    step: number;
    title: string;
    description: string;
    durationMs: number;
  }> = [];

  @json()
  queryResults?: {
    columns: string[];
    rows: any[][];
    totalRows: number;
  };

  @json()
  chartConfig?: {
    type: 'bar' | 'line' | 'pie' | 'doughnut';
    title: string;
    labels: string[];
    datasets: Array<{
      label: string;
      data: number[];
      backgroundColor?: string | string[];
      borderColor?: string;
    }>;
  };

  @number()
  executionTimeMs: number = 0;

  @number()
  tokensUsed: number = 0;

  @text()
  status: 'completed' | 'failed' | 'streaming' = 'completed';

  @text()
  targetTable?: string;

  @datetime()
  timestamp: string = new Date().toISOString();

  @number()
  userRating?: number; // 1 to 5 stars or 1=like, -1=dislike
}

@entity
export class DataAgentSetting {
  @uuid()
  id: string = 'default-setting';

  @text()
  agentName: string = 'Fabric Lakehouse Copilot Data Agent';

  @text()
  publishUrl: string = 'https://api.fabric.microsoft.com/v1/workspaces/ws-fabric-analytics-01/dataagents/agent-lakehouse-copilot/query';

  @text()
  workspaceId: string = 'ws-fabric-analytics-01';

  @text()
  workspaceName: string = 'Enterprise Analytics Workspace (F64)';

  @boolean()
  isMockMode: boolean = true;

  @text()
  authType: 'EntraID_SSO' | 'Bearer_Token' | 'API_Key' = 'EntraID_SSO';

  @text()
  bearerToken: string = '';

  @number()
  temperature: number = 0.2;

  @number()
  timeoutSeconds: number = 45;

  @number()
  mockLatencyMs: number = 950;

  @datetime()
  lastConnectedAt: string = new Date().toISOString();
}

@entity
export class LakehouseCatalogItem {
  @uuid()
  id: string = '';

  @text()
  tableName: string = '';

  @text()
  medallionLayer: 'Bronze' | 'Silver' | 'Gold' = 'Gold';

  @text()
  description: string = '';

  @number()
  rowCount: number = 0;

  @json()
  schemaFields: Array<{
    name: string;
    type: string;
    isPrimary?: boolean;
    description?: string;
  }> = [];

  @text()
  format: 'Delta' | 'Parquet' = 'Delta';
}
