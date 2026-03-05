#!/usr/bin/env bash
# Phase 2 start: verify AWS CLI then create 7 ECR repos.
# Run from repo root: ./scripts/aws-phase2-start.sh
# Ensure AWS CLI is installed and configured (aws configure) first.

set -e
cd "$(dirname "$0")/.."

echo "=== Step 1: Verify AWS CLI ==="
if ! command -v aws &>/dev/null; then
  echo "ERROR: AWS CLI not found. Install: https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html"
  echo "Then run: aws configure"
  exit 1
fi
aws sts get-caller-identity
echo ""

echo "=== Step 2: Create ECR repositories (7) ==="
./scripts/aws-phase2-setup.sh
echo ""
echo "Done. Next: Parameter Store (./scripts/aws-parameter-store-setup.sh) then ECS Fargate — see AZURE_TO_AWS_MIGRATION_STEPS.md"
