#!/usr/bin/env bash
# Phase 2: Create ECR repositories and (optional) SSM parameters for Etelios frontend.
# Run after: aws configure (or SSO). Replace REGION and PREFIX as needed.
#
# Usage:
#   ./scripts/aws-phase2-setup.sh
#   REGION=ap-south-1 PREFIX=etelios ./scripts/aws-phase2-setup.sh

set -e
REGION="${REGION:-ap-south-1}"
PREFIX="${PREFIX:-etelios}"
REPOS="shell crm hrms inventory financial sales admin"

echo "Creating ECR repositories in region=$REGION with prefix=$PREFIX ..."
for name in $REPOS; do
  repo="${PREFIX}-${name}"
  aws ecr describe-repositories --repository-names "$repo" --region "$REGION" 2>/dev/null && echo "  $repo (exists)" || {
    aws ecr create-repository --repository-name "$repo" --region "$REGION" --image-scanning-configuration scanOnPush=true
    echo "  $repo (created)"
  }
done

echo ""
echo "ECR repos ready. Next: create CodeBuild env vars or SSM parameters."
echo "Parameter names (Standard): /etelios/frontend/NEXT_PUBLIC_SHELL_URL, ..._CRM_URL, ..._HRMS_URL, ..._INVENTORY_URL, ..._FINANCIAL_URL, ..._SALES_URL, ..._ADMIN_URL, ..._API_BASE_URL, (optional) ..._WS_URL"
echo "Then in CodeBuild: set IMAGE_TAG (e.g. latest or \$CODEBUILD_RESOLVED_SOURCE_VERSION) and ECR_URI_SHELL, ECR_URI_CRM, ... to full URIs like \${AWS_ACCOUNT_ID}.dkr.ecr.\${AWS_REGION}.amazonaws.com/\${PREFIX}-shell"
