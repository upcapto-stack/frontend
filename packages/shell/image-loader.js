/**
 * Custom Image Loader for CDN
 * Optimizes images through CDN
 */

export default function cloudinaryLoader({ src, width, quality }) {
  const CDN_URL = process.env.NEXT_PUBLIC_CDN_URL || 'https://cdn.etelios.com';
  
  // If image is already a full URL, return as is
  if (src.startsWith('http://') || src.startsWith('https://')) {
    return src;
  }
  
  // If using Cloudinary CDN
  if (CDN_URL.includes('cloudinary')) {
    const params = ['f_auto', 'c_limit', `w_${width}`, `q_${quality || 'auto'}`];
    return `${CDN_URL}/image/upload/${params.join(',')}${src}`;
  }
  
  // Generic CDN with width parameter
  const params = new URLSearchParams({
    w: width.toString(),
    q: (quality || 85).toString(),
  });
  
  return `${CDN_URL}${src}?${params.toString()}`;
}

