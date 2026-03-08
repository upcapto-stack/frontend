#!/usr/bin/env bash
# Deployment ke baad test: frontend kaun sa backend URL use kar raha hai.
# ALB URL CloudFormation se leta hai, /api/health hit karke backendBaseUrl dikhata hai.
# Usage: ./scripts/check-frontend-backend-url.sh

set -e
STACK=etelios-frontend
REGION=ap-south-1

ALB_DNS=$(aws cloudformation describe-stacks --stack-name "$STACK" --region "$REGION" \
  --query 'Stacks[0].Outputs[?OutputKey==`AlbDnsName`].OutputValue' --output text 2>/dev/null)

if [[ -z "$ALB_DNS" ]]; then
  echo "Error: Could not get AlbDnsName from stack $STACK (region $REGION). Check AWS credentials and stack name."
  exit 1
fi

# Prefer HTTP (ALB often no HTTPS by default)
BASE_URL="http://${ALB_DNS}"
HEALTH_URL="${BASE_URL}/api/health"

echo "Frontend ALB: $BASE_URL"
echo "Health URL:   $HEALTH_URL"
echo ""

RESP=$(curl -sS --connect-timeout 10 "$HEALTH_URL" 2>/dev/null) || true
if [[ -z "$RESP" ]]; then
  echo "Error: Could not reach $HEALTH_URL (timeout or connection failed)."
  exit 1
fi

echo "=== Backend URL (running frontend build) ==="
BACKEND_URL=$(echo "$RESP" | jq -r '.backendBaseUrl // empty')
if [[ -n "$BACKEND_URL" ]]; then
  echo "$BACKEND_URL"
else
  echo "(health response me backendBaseUrl nahi mila — purana image ho sakta hai; full response neeche)"
  echo "$RESP" | jq '.' 2>/dev/null || echo "$RESP"
fi

echo ""
echo "=== Parameter Store (agli build me use hoga) ==="
SSM_VAL=$(aws ssm get-parameter --name /etelios/frontend/NEXT_PUBLIC_API_BASE_URL --region "$REGION" --query 'Parameter.Value' --output text 2>/dev/null) || true
if [[ -n "$SSM_VAL" ]]; then
  echo "$SSM_VAL"
else
  echo "(Parameter Store read nahi ho paya — Console se check karein: Systems Manager → Parameter Store → /etelios/frontend/NEXT_PUBLIC_API_BASE_URL)"
fi
