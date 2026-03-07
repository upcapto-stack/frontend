#!/usr/bin/env bash
# AWS deploy: zip source → upload to S3 → start CodeBuild → (optional) force ECS deploy.
# Run from repo root. Requires: aws cli, zip, and permissions for S3 + CodeBuild + ECS.
#
# Usage:
#   ./scripts/aws-deploy.sh              # build only
#   ./scripts/aws-deploy.sh --deploy     # build + force ECS deploy after build

set -e
REGION=ap-south-1
BUCKET=etelios-codebuild-source-383234048604
PROJECT=etelios-frontend-build
CLUSTER=etelios-frontend
SERVICES=(etelios-shell etelios-crm etelios-hrms etelios-inventory etelios-financial etelios-sales etelios-admin)
ZIP_NAME="frontend-$(date +%Y%m%d-%H%M%S).zip"

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
cd "$REPO_ROOT"

echo "=== 1. Zipping source (excluding node_modules, .git, etc.) ==="
zip -r -q "$ZIP_NAME" . \
  -x "*.git*" \
  -x "*node_modules*" \
  -x "*.next*" \
  -x "*.cursor*" \
  -x "*.mfe-*.log" \
  -x "*.pids" \
  -x "certs/*" \
  -x "playwright-report/*" \
  -x "test-results/*" \
  -x "*.zip" \
  -x ".env.local" \
  -x ".cloudflared/*" \
  -x "*.log"

echo "=== 2. Uploading to S3 ==="
aws s3 cp "$ZIP_NAME" "s3://$BUCKET/$ZIP_NAME" --region "$REGION"
rm -f "$ZIP_NAME"

echo "=== 3. Starting CodeBuild ==="
BUILD_ID=$(aws codebuild start-build \
  --project-name "$PROJECT" \
  --region "$REGION" \
  --source-type-override S3 \
  --source-location-override "$BUCKET/$ZIP_NAME" \
  --query 'build.id' --output text)
echo "Build started: $BUILD_ID"
echo "Console: https://$REGION.console.aws.amazon.com/codesuite/codebuild/projects/$PROJECT/build/$BUILD_ID"

if [[ "${1:-}" == "--deploy" ]]; then
  echo "=== 4. Waiting for build to complete (then ECS force deploy) ==="
  aws codebuild batch-get-builds --ids "$BUILD_ID" --region "$REGION" --query 'builds[0].buildStatus' --output text
  echo "Waiting for build to finish..."
  until aws codebuild batch-get-builds --ids "$BUILD_ID" --region "$REGION" --query 'builds[0].buildStatus' --output text | grep -qE 'SUCCEEDED|FAILED|STOPPED'; do sleep 30; done
  STATUS=$(aws codebuild batch-get-builds --ids "$BUILD_ID" --region "$REGION" --query 'builds[0].buildStatus' --output text)
  if [[ "$STATUS" != "SUCCEEDED" ]]; then
    echo "Build did not succeed: $STATUS. Skipping ECS deploy."
    exit 1
  fi
  echo "=== 5. Forcing ECS deploy (pull latest from ECR) ==="
  for svc in "${SERVICES[@]}"; do
    echo "  -> $svc"
    aws ecs update-service --cluster "$CLUSTER" --service "$svc" --force-new-deployment --region "$REGION" --output text --query 'service.serviceName'
  done
  echo "Done. Check ECS console for deployment progress."
else
  echo "To force ECS deploy after build finishes, run: ./scripts/ecs-force-deploy-all.sh"
fi
