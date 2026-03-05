#!/usr/bin/env bash
# Force new deployment on all 7 Etelios frontend ECS services (pulls latest image from ECR).
# Run after CodeBuild has pushed new images. Region: ap-south-1.

set -e
CLUSTER=etelios-frontend
REGION=ap-south-1
SERVICES=(etelios-shell etelios-crm etelios-hrms etelios-inventory etelios-financial etelios-sales etelios-admin)

echo "Forcing new deployment on cluster $CLUSTER (region $REGION)..."
for svc in "${SERVICES[@]}"; do
  echo "  -> $svc"
  aws ecs update-service --cluster "$CLUSTER" --service "$svc" --force-new-deployment --region "$REGION" --output text --query 'service.serviceName'
done
echo "Done. Check ECS console for deployment progress."
