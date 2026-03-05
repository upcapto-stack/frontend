#!/usr/bin/env bash
# Create CodeBuild project (run once CodeBuild permissions are available).
# Role is already created: codebuild-etelios-frontend-service-role (ECR + SSM + Logs).
# From repo root: ./scripts/aws-codebuild-create-project.sh

set -e
cd "$(dirname "$0")/.."
REGION="${AWS_REGION:-ap-south-1}"

if aws codebuild batch-get-projects --names etelios-frontend-build --region "$REGION" --query 'projects[0].name' --output text 2>/dev/null | grep -q etelios-frontend-build; then
  echo "Project etelios-frontend-build already exists."
  exit 0
fi
aws codebuild create-project --cli-input-json file://scripts/codebuild-project-input.json --region "$REGION"
echo "CodeBuild project 'etelios-frontend-build' created. Add source in Console (GitHub/CodeCommit/S3) then Start build."
echo "Or use scripts/aws-codebuild-upload-and-build.sh to zip, upload to S3, and start build."
