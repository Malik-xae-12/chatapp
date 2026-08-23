export interface ChatMessage {
  id: string;
  sender: 'user' | 'agent';
  content: string;
  timestamp: string;
  generatedSql?: string;
  tableData?: {
    columns: string[];
    rows: any[][];
  };
  executionTimeMs?: number;
}

export interface ChatSession {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: ChatMessage[];
}

export interface DynamicAppConfig {
  dataAgentPublishUrl: string;
  authToken: string;
  workspaceName: string;
  workspaceId: string;
  isMockMode: boolean;
  agentName: string;
  customHeaders: string;
}
