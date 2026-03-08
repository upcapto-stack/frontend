#!/usr/bin/env bash
# Import BigRock SSL cert into AWS Certificate Manager (ACM)
#
# Before running:
#   1. Place your downloaded certificate as:  scripts/ssl/certificate.pem
#   2. Place the CA bundle/chain as:          scripts/ssl/chain.pem
#   3. Private key is already at:             scripts/ssl/etelios.com.key
#
# Optional: set AWS_REGION or pass --region.
# For ALB in ap-south-1 (etelios-frontend-alb): use --region ap-south-1
#
# Usage:
#   ./scripts/import-cert-to-aws.sh                    # use defaults
#   ./scripts/import-cert-to-aws.sh --region eu-west-1
#   CERT=./my.crt CHAIN=./ca.pem ./scripts/import-cert-to-aws.sh

set -e
SCRIPT_DIR="$(dirname "$0")"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
SSL_DIR="${SSL_DIR:-$SCRIPT_DIR/ssl}"
CERTS_DIR="${CERTS_DIR:-$REPO_ROOT/certs}"

# Prefer certs/ folder if certificate.pem exists there; else scripts/ssl/
if [[ -z "${CERT}" && -f "$CERTS_DIR/certificate.pem" ]]; then
  CERT_FILE="$CERTS_DIR/certificate.pem"
  KEY_FILE="${KEY:-$CERTS_DIR/etelios-com.key}"
  CHAIN_FILE="${CHAIN:-$CERTS_DIR/chain.pem}"
else
  CERT_FILE="${CERT:-$SSL_DIR/certificate.pem}"
  KEY_FILE="${KEY:-$SSL_DIR/etelios.com.key}"
  CHAIN_FILE="${CHAIN:-$SSL_DIR/chain.pem}"
fi
REGION="${AWS_REGION:-ap-south-1}"

while [[ $# -gt 0 ]]; do
  case $1 in
    --region) REGION="$2"; shift 2 ;;
    --cert)   CERT_FILE="$2"; shift 2 ;;
    --key)    KEY_FILE="$2"; shift 2 ;;
    --chain)  CHAIN_FILE="$2"; shift 2 ;;
    *) echo "Unknown option: $1"; exit 1 ;;
  esac
done

echo "Using:"
echo "  Certificate: $CERT_FILE"
echo "  Private key: $KEY_FILE"
echo "  Chain:       $CHAIN_FILE"
echo "  Region:      $REGION"
echo ""

for f in "$CERT_FILE" "$KEY_FILE"; do
  if [[ ! -f "$f" ]]; then
    echo "Error: required file not found: $f"
    exit 1
  fi
done

echo "Importing certificate into AWS ACM..."
if [[ -f "$CHAIN_FILE" ]]; then
  aws acm import-certificate \
    --region "$REGION" \
    --certificate "fileb://$CERT_FILE" \
    --private-key "fileb://$KEY_FILE" \
    --certificate-chain "fileb://$CHAIN_FILE" \
    --output json
else
  echo "Warning: chain file not found ($CHAIN_FILE). Importing without chain (may work for some CAs)."
  aws acm import-certificate \
    --region "$REGION" \
    --certificate "fileb://$CERT_FILE" \
    --private-key "fileb://$KEY_FILE" \
    --output json
fi

echo ""
echo "Done. Attach the new certificate ARN to your ALB/CloudFront distribution."
