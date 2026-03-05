#!/usr/bin/env bash
# Phase 2.5: Create ECS cluster (Fargate) for Etelios frontend.
# Run from repo root. Requires ecs:CreateCluster, ecs:DescribeClusters.
# Cluster name: etelios-frontend. Region from REGION env or ap-south-1.

set -e
cd "$(dirname "$0")/.."
REGION="${REGION:-ap-south-1}"
CLUSTER_NAME="${CLUSTER_NAME:-etelios-frontend}"

echo "Creating ECS cluster '$CLUSTER_NAME' in region=$REGION ..."
status=$(aws ecs describe-clusters --clusters "$CLUSTER_NAME" --region "$REGION" --query 'clusters[0].status' --output text 2>/dev/null || true)
if [[ "$status" == "ACTIVE" ]]; then
  echo "  Cluster already exists (ACTIVE)."
else
  aws ecs create-cluster --cluster-name "$CLUSTER_NAME" --region "$REGION"
  echo "  Cluster created."
fi
echo "Done. Next: create task execution role, ALB, target groups, task definitions, and 7 services (see infra/ecs-frontend-stack.yaml or Console)."
echo "Doc: AZURE_TO_AWS_MIGRATION_STEPS.md - Step 4 (ECS Fargate setup)."
