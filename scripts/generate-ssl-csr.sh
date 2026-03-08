#!/usr/bin/env bash
# Generate new private key + CSR for *.etelios.com (BigRock SSL reissue)
# Run from project root: ./scripts/generate-ssl-csr.sh
# Output: scripts/ssl/etelios.com.key and scripts/ssl/etelios.com.csr

set -e
OUTDIR="$(dirname "$0")/ssl"
mkdir -p "$OUTDIR"
KEY="$OUTDIR/etelios.com.key"
CSR="$OUTDIR/etelios.com.csr"

echo "Generating 2048-bit RSA key and CSR for *.etelios.com..."
openssl req -new -newkey rsa:2048 -nodes \
  -keyout "$KEY" \
  -out "$CSR" \
  -subj "/C=IN/ST=State/L=City/O=Etelios/CN=*.etelios.com"

echo ""
echo "Done."
echo "  Private key (KEEP SECRET): $KEY"
echo "  CSR (paste into BigRock):  $CSR"
echo ""
echo "Next steps:"
echo "  1. Log in to BigRock → SSL → Reissue certificate"
echo "  2. Paste contents of $CSR when asked for CSR"
echo "  3. Complete domain validation"
echo "  4. Download new certificate + CA bundle from BigRock"
echo "  5. Import into AWS ACM: certificate body + $KEY + chain"
