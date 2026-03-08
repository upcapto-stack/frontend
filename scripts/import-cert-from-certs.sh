#!/usr/bin/env bash
# Import SSL certificate from certs/ folder into AWS ACM (ap-south-1 for frontend ALB).
#
# Prerequisites:
#   1. Put CA-issued certificate in:  certs/certificate.pem  (or certs/your.crt)
#   2. Put CA chain/bundle in:        certs/chain.pem
#   3. Private key already at:         certs/etelios-com.key
#
# Usage (from repo root):
#   ./scripts/import-cert-from-certs.sh
#   ./scripts/import-cert-from-certs.sh --region ap-south-1

set -e
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
CERTS_DIR="${CERTS_DIR:-$REPO_ROOT/certs}"

CERT="${CERTS_DIR}/certificate.pem"
KEY="${CERTS_DIR}/etelios-com.key"
CHAIN="${CERTS_DIR}/chain.pem"

# If certificate.pem not found, try common alternatives
if [[ ! -f "$CERT" ]]; then
  for f in "${CERTS_DIR}/certificate.crt" "${CERTS_DIR}/etelios_com.crt" "${CERTS_DIR}/etelios.com.crt"; do
    if [[ -f "$f" ]]; then
      CERT="$f"
      break
    fi
  done
fi

if [[ ! -f "$CERT" ]]; then
  echo "Error: Certificate file not found in certs/."
  echo "  Expected: certs/certificate.pem (or certs/certificate.crt)"
  echo "  Or place your CA-issued cert as one of: certificate.pem, certificate.crt, etelios_com.crt"
  exit 1
fi

if [[ ! -f "$KEY" ]]; then
  echo "Error: Private key not found: $KEY"
  exit 1
fi

export CERT KEY CHAIN
exec "$SCRIPT_DIR/import-cert-to-aws.sh" --region "${AWS_REGION:-ap-south-1}" "$@"
