#!/usr/bin/env bash
# Login as admin (multi-tenant) and POST one JTS task directly to the backend gateway.
# Requires: jq, curl
#
#   export JTS_TEST_ADMIN_PASSWORD='your-password'
#   export ASSIGNEE_EMPLOYEE_ID='69c136e020e79851a6c0008e'   # HR employee _id
#   ./scripts/jts-admin-create-task-direct.sh
#
# Optional: ADMIN_EMAIL, TENANT_ID, API_BASE_URL

set -euo pipefail

API_BASE="${API_BASE_URL:-${NEXT_PUBLIC_API_BASE_URL:-https://api.etelios.com}}"
API_BASE="${API_BASE%/}"
EMAIL="${ADMIN_EMAIL:-admin@lenstrack.com}"
TENANT="${TENANT_ID:-lenstrack}"
ASSIGNEE="${ASSIGNEE_EMPLOYEE_ID:-}"

if [[ -z "${JTS_TEST_ADMIN_PASSWORD:-}" ]]; then
  echo "Set JTS_TEST_ADMIN_PASSWORD (admin password) and re-run." >&2
  exit 1
fi
if [[ -z "$ASSIGNEE" ]]; then
  echo "Set ASSIGNEE_EMPLOYEE_ID (Mongo _id from HR employees) and re-run." >&2
  exit 1
fi

echo "→ POST $API_BASE/api/auth/login"
LOGIN_JSON="$(curl -sS -X POST "$API_BASE/api/auth/login" \
  -H "Content-Type: application/json" \
  -d "$(jq -n --arg e "$EMAIL" --arg p "$JTS_TEST_ADMIN_PASSWORD" --arg t "$TENANT" '{email:$e,password:$p,tenantId:$t}')")"

if ! echo "$LOGIN_JSON" | jq -e . >/dev/null 2>&1; then
  echo "Login returned non-JSON (wrong API host, gateway HTML error, or bad request). First bytes:" >&2
  echo "$LOGIN_JSON" | head -c 400 >&2
  echo "" >&2
  exit 1
fi

TOKEN="$(echo "$LOGIN_JSON" | jq -r '.accessToken // .data.accessToken // .token // empty')"
if [[ -z "$TOKEN" || "$TOKEN" == "null" ]]; then
  echo "Login failed (no accessToken). Response:" >&2
  echo "$LOGIN_JSON" | jq . >&2
  exit 1
fi

TITLE="Direct-backend task $(date -u +%Y-%m-%dT%H:%M:%SZ)"
BODY="$(jq -n \
  --arg title "$TITLE" \
  --arg desc "Created by scripts/jts-admin-create-task-direct.sh" \
  --arg assignee "$ASSIGNEE" \
  '{title:$title,description:$desc,priority:"MEDIUM",assignedToEmployeeId:$assignee,source:"MANAGER",requiresApproval:false}')"

echo "→ POST $API_BASE/api/jts/tasks"
curl -sS -w "\nHTTP %{http_code}\n" -X POST "$API_BASE/api/jts/tasks" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -H "X-Tenant-Id: $TENANT" \
  -d "$BODY"

echo ""
