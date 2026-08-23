# Microsoft Fabric Data Agent Chatbot App — End-to-End Deployment Guide

This guide provides a comprehensive, step-by-step walkthrough to build, configure, and deploy a custom **Microsoft Fabric Chatbot App** that connects to a **Microsoft Fabric Data Agent** in your workspace with full history persistence and dynamic configuration.

---

## 📌 Architecture Overview

```mermaid
graph TD
    A[User in Browser] -->|Natural Language Query| B[Fabric App Web Frontend]
    B -->|Authenticated REST POST| C[Fabric Data Agent Published URL]
    C -->|Schema Grounding & Direct Lake SQL| D[Fabric Lakehouse - Gold / Silver]
    D -->|Delta Lake Query Results| C
    C -->|Synthesized Answer + Tables + SQL| B
    B -->|Renders Chat UI + Table Data| A
```

* **Frontend**: React 18, TypeScript, TailwindCSS / Fluent Design, Lucide Icons, Vite.
* **Backend Platform**: **Microsoft Fabric Apps (Preview)** powered by **Rayfin SDK** (`@microsoft/rayfin-cli`).
* **Data Layer**: **Microsoft Fabric Data Agent** connected to OneLake / Direct Lake storage in your workspace.

---

## 📋 Prerequisites

Before starting, ensure you have:

1. **Node.js**: Version 18.x or higher installed ([Download Node.js](https://nodejs.org/)).
2. **Microsoft Fabric Account**: Access to [app.fabric.microsoft.com](https://app.fabric.microsoft.com) with `Contributor` or `Admin` permissions.
3. **Active Fabric Capacity**: A workspace assigned to an active Fabric capacity (F-SKU, Fabric Trial, or Power BI Premium P-SKU).

---

## 🚀 Complete Step-by-Step Deployment Walkthrough

---

### Phase 1: Microsoft Fabric Portal Setup

#### Step 1.1: Enable Fabric Apps (preview) in Tenant Admin
1. Open your browser and navigate to **[app.fabric.microsoft.com](https://app.fabric.microsoft.com)**.
2. In the top right corner, click the **Gear Icon (Settings)** ➔ select **Admin Portal**.
3. In the left navigation, click on **Tenant Settings**.
4. Scroll down to the **Developer Settings** section.
5. Find **Fabric Apps (preview)** and toggle the switch to **Enabled**.
6. Select **Apply to the entire organization** (or your specific security group) and click **Apply**.
> *Note: Tenant changes typically take 5–10 minutes to propagate.*

---

#### Step 1.2: Prepare Your Workspace
1. In the Fabric left sidebar, open your workspace (e.g., **`Data_Migration`**).
2. Note your **Workspace Name** and **Workspace ID** from your browser address bar:
   ```
   https://app.fabric.microsoft.com/groups/{WORKSPACE_ID}/...
   ```
   *(Example: `Data_Migration` with ID `d32e0239-51b5-4f0a-a06e-b13145d4e7b3`)*

---

#### Step 1.3: Create and Publish Your Fabric Data Agent
1. Inside your workspace (**`Data_Migration`**), click **+ New item** ➔ select **Data Agent**.
2. Link your Data Agent to your target Lakehouse tables (e.g., Gold financial or sales tables).
3. In the top action ribbon, click the **Publish** button.
4. Copy the generated **Published Endpoint URL**:
   ```
   https://api.fabric.microsoft.com/v1/workspaces/{WORKSPACE_ID}/dataagents/{AGENT_ID}/query
   ```

---

### Phase 2: Local Project Setup & Configuration

#### Step 2.1: Open Your Project Folder
Open your terminal (PowerShell or Command Prompt) and navigate to the project directory:
```powershell
cd d:\agent
```

#### Step 2.2: Install Project Dependencies
Install the required packages including `@microsoft/rayfin-cli`:
```powershell
npm install
```

#### Step 2.3: Verify Project Structure
Ensure your project contains the following essential files:
```
d:\agent\
├── rayfin\
│   └── rayfin.yml              # Rayfin deployment configuration
├── src\
│   ├── components\
│   │   ├── DynamicSettingsModal.tsx
│   │   └── PortalDeploymentGuideModal.tsx
│   ├── services\
│   │   ├── dataAgentService.ts # Connector to Data Agent endpoint
│   │   └── historyStorageService.ts # Session & query history persistence
│   ├── styles\
│   │   └── app.css             # Theme styling
│   ├── types\
│   │   └── index.ts            # TypeScript interfaces
│   ├── App.tsx                 # Main Chatbot interface
│   └── main.tsx                # Entry point
├── dist\                       # Built production assets (generated)
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md                   # This documentation
```

---

### Phase 3: Building & Testing Locally

#### Step 3.1: Build the Production Bundle
Compile TypeScript models and create the production distribution:
```powershell
npm run build:fabric
```
*(You will see `✓ built in ~1.5s` and output generated in `dist/`)*.

#### Step 3.2: Run Locally (Optional)
To test the UI in your local browser before publishing:
```powershell
npm run dev
```
Open **`http://127.0.0.1:3000/`** to interact with the Chatbot locally.

---

### Phase 4: Deploying to Microsoft Fabric

#### Step 4.1: Run the Rayfin Deployment Command
In your project root directory (`d:\agent`), run:
```powershell
npx rayfin up
```

#### Step 4.2: Authenticate with Microsoft Fabric (Entra ID)
1. The command will detect:
   ```
   👀 Found Rayfin project root: D:\agent
   📋 Using project name 'blank-app' from rayfin.yml configuration
   🔑 No active session found — launching login...
   ```
2. A browser window will pop up automatically. Sign in with your **Microsoft Fabric credentials**.

#### Step 4.3: Enter Workspace Name
When prompted in the terminal:
```
? Enter a Fabric workspace name to deploy to: Data_Migration
```
Type **`Data_Migration`** and press **Enter**.

#### Step 4.4: Deployment Confirmation
Rayfin will automatically:
1. Resolve your workspace ID (`d32e0239-51b5-4f0a-a06e-b13145d4e7b3`).
2. Provision/hydrate the **Rayfin Item** (`blank-app`).
3. Run `npm run build:fabric`.
4. Package and deploy static assets (`dist/`) to Microsoft Fabric cloud hosting.
5. Output your live production URLs:
   ```
   ✔ Static content deployed (3 files, 182.4 KB)
     🌐 Hosting URL: https://lithe-heron-ac4265a435-centralindia.webapp.fabricapps.net
   🎉 Project "blank-app" is now deployed to Fabric!
   ```

---

### Phase 5: Using Your Live Fabric App

#### Step 5.1: Open the App
You can access your live app through either:
* **Direct Web URL**: `https://lithe-heron-ac4265a435-centralindia.webapp.fabricapps.net`
* **Fabric Portal Item**: Open workspace **`Data_Migration`** in [app.fabric.microsoft.com](https://app.fabric.microsoft.com) and click on your **`blank-app`** item.

#### Step 5.2: Configure Dynamic Connection Variables
1. Click the **Settings (Gear Icon)** in the app header (or at the bottom of the sidebar).
2. Enter:
   * **Data Agent Publish URL**: Your copied URL from Step 1.3.
   * **Authentication Token**: Your Bearer Token / Entra ID token.
   * **Workspace Name**: `Data_Migration`
   * **Workspace ID**: `d32e0239-51b5-4f0a-a06e-b13145d4e7b3`
   * **Mock Mode Toggle**: Set to `Off` (Live Endpoint) or `On` (Simulation).
3. Click **Test Connection** ➔ Click **Save Changes**.

#### Step 5.3: Start Querying
Type any natural language prompt in the bottom input bar:
* *"What is the project budget spent vs remaining for Data Migration?"*
* *"Show team member utilization across active projects"*
* *"Analyze latest sales metrics from Gold Lakehouse"*

The agent will execute against your Fabric Lakehouse and return synthesized answers, formatted tables, and Direct Lake Spark SQL.

---

## 🛠️ Troubleshooting & Frequently Asked Questions

### 1. `npm error 404 Not Found - GET https://registry.npmjs.org/rayfin`
* **Cause**: `rayfin` is published under the Microsoft npm scope (`@microsoft/rayfin-cli`).
* **Fix**: Ensure `@microsoft/rayfin-cli` is in `package.json` devDependencies (already installed in this project). Use `npx rayfin up` or `npx @microsoft/rayfin-cli up`.

### 2. `❌ Project name not found in rayfin.yml configuration`
* **Cause**: Running the command from a directory missing the `rayfin/rayfin.yml` file.
* **Fix**: Ensure `d:\agent\rayfin\rayfin.yml` exists with `id: blank-app`.

### 3. Updating the App Code Later
Whenever you make changes to your React UI:
1. Rebuild: `npm run build:fabric`
2. Redeploy: `npx rayfin up`
Your live Fabric App URL will immediately update with the new code.
