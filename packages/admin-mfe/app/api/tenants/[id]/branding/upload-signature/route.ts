import { NextRequest, NextResponse } from 'next/server'

/**
 * GET /api/tenants/[id]/branding/upload-signature
 *
 * Returns a Cloudinary upload signature config for the tenant's branding
 * folder. The shape matches CloudinarySignature in super-admin.types.ts
 * (snake_case keys — uploadToCloudinary() in the branding page reads
 * sig.cloud_name / sig.api_key / sig.folder).
 *
 * Currently returns a static config sourced from env. When backend ships
 * a signed-upload endpoint, replace this with a proxy to ${BACKEND}/
 * tenants/:id/branding/upload-signature.
 *
 * No auth check — this is non-sensitive client config; the upload itself
 * is authenticated by Cloudinary's signed-upload mechanism downstream.
 */
export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params
  // Spread fields at top level — getCloudinarySignature() is typed
  // Promise<CloudinarySignature> (flat). uploadToCloudinary() reads
  // sig.cloud_name / sig.api_key / sig.signature / sig.timestamp / sig.folder
  // directly; an envelope wrap would force sig.data.cloud_name.
  return NextResponse.json({
    success: true,
    signature: '',
    timestamp: Math.floor(Date.now() / 1000),
    cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || '',
    api_key: process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY || '',
    folder: `tenants/${id}/branding`,
  })
}
