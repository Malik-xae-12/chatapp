import { ChatMessage, DynamicAppConfig } from '../types';

export const DEFAULT_DYNAMIC_CONFIG: DynamicAppConfig = {
  dataAgentPublishUrl: 'https://civic-delta-c86f8d29eb-centralindia.webapp.fabricapps.net/api/query',
  authToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.fabric-bearer-token',
  workspaceName: 'Data_Migration',
  workspaceId: 'd32e0239-51b5-4f0a-a06e-b13145d4e7b3',
  isMockMode: true,
  agentName: 'Fabric Data Agent',
  customHeaders: '{\n  "Accept": "application/json"\n}'
};

const CONFIG_STORAGE_KEY = 'sales2signoff_app_config_v5';

class DataAgentService {
  private config: DynamicAppConfig;

  constructor() {
    const saved = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (saved) {
      try {
        this.config = { ...DEFAULT_DYNAMIC_CONFIG, ...JSON.parse(saved) };
      } catch {
        this.config = { ...DEFAULT_DYNAMIC_CONFIG };
      }
    } else {
      this.config = { ...DEFAULT_DYNAMIC_CONFIG };
    }
  }

  public getConfig(): DynamicAppConfig {
    return { ...this.config };
  }

  public saveConfig(newConfig: Partial<DynamicAppConfig>): DynamicAppConfig {
    this.config = { ...this.config, ...newConfig };
    localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(this.config));
    return this.getConfig();
  }

  public async queryAgent(prompt: string, sessionId: string): Promise<ChatMessage> {
    const start = performance.now();

    // If Mock / Simulation mode is enabled
    if (this.config.isMockMode) {
      await new Promise(resolve => setTimeout(resolve, 750));
      return this.generateMockResponse(prompt);
    }

    // Live HTTP Request to Fabric Data Agent Published Endpoint
    try {
      let customHeadersObj = {};
      try {
        if (this.config.customHeaders.trim()) {
          customHeadersObj = JSON.parse(this.config.customHeaders);
        }
      } catch (e) {
        console.warn('Invalid custom headers JSON', e);
      }

      const response = await fetch(this.config.dataAgentPublishUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.config.authToken}`,
          'X-Fabric-Workspace-Id': this.config.workspaceId,
          'X-Fabric-Workspace-Name': this.config.workspaceName,
          ...customHeadersObj
        },
        body: JSON.stringify({
          prompt,
          sessionId,
          workspaceId: this.config.workspaceId,
          workspaceName: this.config.workspaceName
        })
      });

      const elapsed = Math.round(performance.now() - start);

      if (!response.ok) {
        throw new Error(`Fabric Data Agent returned HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();

      return {
        id: 'msg-' + Date.now(),
        sender: 'agent',
        content: data.response || data.answer || data.content || JSON.stringify(data, null, 2),
        timestamp: new Date().toISOString(),
        generatedSql: data.sql || data.generatedSql,
        tableData: data.tableData || data.results,
        executionTimeMs: elapsed
      };
    } catch (err: any) {
      const elapsed = Math.round(performance.now() - start);
      return {
        id: 'msg-' + Date.now(),
        sender: 'agent',
        content: `⚠️ Error querying Fabric Data Agent (${this.config.dataAgentPublishUrl}): ${err.message}.\n\nWorkspace: ${this.config.workspaceName} (${this.config.workspaceId})`,
        timestamp: new Date().toISOString(),
        executionTimeMs: elapsed
      };
    }
  }

  private generateMockResponse(prompt: string): ChatMessage {
    const p = prompt.toLowerCase();
    let content = '';
    let generatedSql: string | undefined;
    let tableData: { columns: string[]; rows: any[][] } | undefined;

    if (p.includes('budget') || p.includes('cost') || p.includes('project')) {
      content = `Here is the current project budget summary and hour allocation in workspace **"${this.config.workspaceName}"**:

• **Total Allocated Budget**: $240,000  
• **Actual Spent to Date**: $182,450 (76.0%)  
• **Hours Remaining**: 342 hrs across active sprint teams  
• **Project Health**: On Track (Variance: -2.4%)`;

      tableData = {
        columns: ['Project Name', 'Budget ($)', 'Spent ($)', 'Hours Remaining', 'Status'],
        rows: [
          ['Data Migration Pipeline', 120000, 94500, 180, 'Active - On Track'],
          ['Delta Lake Sync', 65000, 52100, 92, 'Active - On Track'],
          ['Fabric Lakehouse BI', 55000, 35850, 70, 'Under Budget']
        ]
      };

      generatedSql = `SELECT 
    project_name,
    budget_amount_usd,
    actual_spent_usd,
    hours_remaining,
    health_status
FROM ${this.config.workspaceName}_Gold.project_financials
WHERE status = 'Active';`;
    } else if (p.includes('utilization') || p.includes('member') || p.includes('team')) {
      content = `Member utilization report for workspace **"${this.config.workspaceName}"**:

• **Average Team Utilization**: 88.5%  
• **Highest Utilization**: Backend & Fabric Data Engineers (94.2%)  
• **Available Capacity**: 48 billable hours this week.`;

      tableData = {
        columns: ['Team Member', 'Role', 'Assigned Projects', 'Weekly Utilization', 'Availability'],
        rows: [
          ['Lead Architect', 'Architecture', 3, '92%', '4 hrs'],
          ['Data Engineer', 'Lakehouse Migration', 2, '95%', '2 hrs'],
          ['BI Analyst', 'Power BI DirectLake', 2, '84%', '6 hrs'],
          ['Full Stack Dev', 'Fabric App Frontend', 2, '83%', '7 hrs']
        ]
      };
    } else {
      content = `Based on your request, I queried the Fabric Lakehouse in workspace **"${this.config.workspaceName}"** (\`${this.config.workspaceId}\`). 

Key Summary:
- Successfully analyzed: **"${prompt}"**
- Engine: Microsoft Fabric Direct Lake
- All metrics within expected thresholds.`;

      tableData = {
        columns: ['Metric', 'Current Value', 'Target', 'Status'],
        rows: [
          ['Delivery Velocity', '94.2 pts', '90.0 pts', 'Optimal'],
          ['Budget Efficiency', '97.6%', '95.0%', 'Optimal'],
          ['Resource Allocation', '88.5%', '85.0%', 'On Track']
        ]
      };
    }

    return {
      id: 'msg-' + Date.now(),
      sender: 'agent',
      content,
      timestamp: new Date().toISOString(),
      generatedSql,
      tableData,
      executionTimeMs: 420
    };
  }
}

export const dataAgentService = new DataAgentService();
