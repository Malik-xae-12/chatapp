#!/usr/bin/env bash
set -e

WORKSPACE_NAME="${1:-Enterprise Analytics Workspace}"
CAPACITY_NAME="${2:-Fabric-F64-EastUS}"

echo "=========================================================="
echo "   Microsoft Fabric App Deployment Manager (Rayfin SDK)   "
echo "=========================================================="

echo -e "\n[1/4] Checking Node.js..."
node -v

echo -e "\n[2/4] Installing dependencies..."
npm install

echo -e "\n[3/4] Building production bundle..."
npm run build

echo -e "\n[4/4] Deploying to Microsoft Fabric Workspace: '$WORKSPACE_NAME'..."
echo "Running: npx rayfin up --workspace \"$WORKSPACE_NAME\" --capacity \"$CAPACITY_NAME\""
npx @microsoft/rayfin up --workspace "$WORKSPACE_NAME" --capacity "$CAPACITY_NAME"
