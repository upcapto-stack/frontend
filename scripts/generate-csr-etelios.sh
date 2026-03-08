#!/usr/bin/env bash
# Generate private key + CSR for *.etelios.com
# Run from repo root: bash scripts/generate-csr-etelios.sh
# Output: certs/etelios-com.key (private key), certs/etelios-com.csr (CSR to send to CA)

set -e
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
CERTS_DIR="$REPO_ROOT/certs"
KEY_FILE="$CERTS_DIR/etelios-com.key"
CSR_FILE="$CERTS_DIR/etelios-com.csr"

mkdir -p "$CERTS_DIR"

# Subject: CN=*.etelios.com, O=Organization, C=IN (change O/L/ST as needed)
SUBJ="/CN=*.etelios.com/O=Etelios/C=IN"
# SAN: *.etelios.com and etelios.com
SAN="subjectAltName=DNS:*.etelios.com,DNS:etelios.com"

echo "Generating RSA 2048 private key -> $KEY_FILE"
openssl genrsa -out "$KEY_FILE" 2048
chmod 600 "$KEY_FILE"

echo "Generating CSR -> $CSR_FILE"
openssl req -new -key "$KEY_FILE" -out "$CSR_FILE" -subj "$SUBJ" -addext "$SAN"

echo ""
echo "Done. Files:"
echo "  Private key: $KEY_FILE  (keep secret, do not commit)"
echo "  CSR:         $CSR_FILE  (send this to Sectigo/CA to get certificate)"
echo ""
echo "CSR content (paste this when ordering certificate):"
echo "---"
cat "$CSR_FILE"
echo "---"
