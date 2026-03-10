#!/usr/bin/env bash
# Phase 2.3: Create SSM Parameter Store parameters for frontend build env.
# Reads env file; creates /etelios/frontend/<KEY> for each.
# Run from repo root. Requires ssm:PutParameter permission.
# Empty values are stored as "https://placeholder" — update in Console later.
#
# For app.etelios.com single-domain (no ALB in URL bar):
#   ENV_FILE=env.example.frontend-build.aws ./scripts/aws-parameter-store-setup.sh

set -e
cd "$(dirname "$0")/.."
REGION="${REGION:-ap-south-1}"
ENV_FILE="${ENV_FILE:-env.example.frontend-build}"
PREFIX="/etelios/frontend"

if [[ ! -f "$ENV_FILE" ]]; then
  echo "ERROR: $ENV_FILE not found. Run from repo root."
  exit 1
fi

echo "Creating SSM parameters in region=$REGION from $ENV_FILE ..."
while IFS= read -r line || [[ -n "$line" ]]; do
  line="${line%%#*}"
  line="${line// /}"
  [[ -z "$line" ]] && continue
  if [[ "$line" == *=* ]]; then
    key="${line%%=*}"
    value="${line#*=}"
    [[ -z "$value" ]] && value="https://placeholder"
    name="$PREFIX/$key"
    if aws ssm get-parameter --name "$name" --region "$REGION" &>/dev/null; then
      echo "  $name (exists, updating)"
      aws ssm put-parameter --name "$name" --value "$value" --type String --overwrite --region "$REGION" >/dev/null
    else
      echo "  $name (created)"
      aws ssm put-parameter --name "$name" --value "$value" --type String --region "$REGION" >/dev/null
    fi
  fi
done < "$ENV_FILE"
echo "Done. Update placeholder values in AWS Console → Systems Manager → Parameter Store if needed."
echo "Next: ECS Fargate (Phase 2.5) — see AZURE_TO_AWS_MIGRATION_STEPS.md"
echo "Or run CodeBuild with env from Parameter Store (Phase 3)."
