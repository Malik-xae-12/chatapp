# Microsoft Fabric App Deployment Script for Windows PowerShell
param (
    [string]$WorkspaceName = "Enterprise Analytics Workspace",
    [string]$CapacityName = "Fabric-F64-EastUS",
    [string]$TenantId = ""
)

Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "   Microsoft Fabric App Deployment Manager (Rayfin SDK)  " -ForegroundColor Cyan
Write-Host "==========================================================" -ForegroundColor Cyan

# Step 1: Check Node & NPM
Write-Host "`n[1/5] Checking environment prerequisites..." -ForegroundColor Yellow
$nodeVersion = node -v
if ($LASTEXITCODE -ne 0) {
    Write-Error "Node.js is not found in PATH. Please install Node.js 18+."
    exit 1
}
Write-Host "Found Node.js: $nodeVersion" -ForegroundColor Green

# Step 2: Install Dependencies
Write-Host "`n[2/5] Installing project dependencies..." -ForegroundColor Yellow
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Error "npm install failed."
    exit 1
}

# Step 3: TypeScript Model Validation & Vite Build
Write-Host "`n[3/5] Compiling Rayfin TypeScript models and building frontend bundle..." -ForegroundColor Yellow
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Error "Build compilation failed."
    exit 1
}
Write-Host "Build completed successfully!" -ForegroundColor Green

# Step 4: Authentication Check
Write-Host "`n[4/5] Checking Microsoft Fabric Entra ID Authentication..." -ForegroundColor Yellow
if ($TenantId -ne "") {
    npx @microsoft/rayfin login --tenant-id $TenantId
}

# Step 5: Publish App to Fabric Workspace
Write-Host "`n[5/5] Deploying app to Microsoft Fabric Workspace: '$WorkspaceName' on capacity '$CapacityName'..." -ForegroundColor Cyan
Write-Host "Command: npx rayfin up --workspace `"$WorkspaceName`" --capacity `"$CapacityName`"" -ForegroundColor Gray

Write-Host "`nReady to deploy! Run:" -ForegroundColor Green
Write-Host "npx rayfin up --workspace `"$WorkspaceName`"" -ForegroundColor White
