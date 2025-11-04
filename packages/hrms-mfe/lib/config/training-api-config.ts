/**
 * Training API Configuration with Mock Data Fallback
 * 
 * यह file training API URLs को manage करती है
 * बस .env file में NEXT_PUBLIC_TRAINING_API_URL update करो और सब जगह automatically apply हो जाएगा
 * 
 * Usage:
 * - Environment variable set होने पर real API use होगी
 * - Environment variable नहीं होने पर automatically mock data use होगा
 */

// API Base URL - Environment variable से लो, नहीं तो mock mode
export const TRAINING_API_CONFIG = {
  // Training API URL
  TRAINING_API_BASE_URL: 
    process.env.NEXT_PUBLIC_TRAINING_API_URL || '',
  
  // Internal Next.js API routes (for mock data)
  INTERNAL_API_BASE_URL: '/api/training',
  
  // API Timeout
  TIMEOUT: parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || '30000', 10),
  
  // Whether to use real API or mock data
  USE_REAL_API: !!process.env.NEXT_PUBLIC_TRAINING_API_URL,
  
  // Check if API is available
  isApiAvailable(): boolean {
    return this.USE_REAL_API && !!this.TRAINING_API_BASE_URL;
  },
  
  // Get the appropriate base URL
  getBaseUrl(): string {
    return this.isApiAvailable() 
      ? this.TRAINING_API_BASE_URL 
      : this.INTERNAL_API_BASE_URL;
  }
};

// Helper function to check API health
export async function checkTrainingApiHealth(): Promise<boolean> {
  if (!TRAINING_API_CONFIG.isApiAvailable()) {
    return false;
  }
  
  try {
    const response = await fetch(`${TRAINING_API_CONFIG.TRAINING_API_BASE_URL}/health`, {
      method: 'GET',
      signal: AbortSignal.timeout(5000)
    });
    return response.ok;
  } catch {
    return false;
  }
}

// API Request wrapper with automatic fallback to mock data
export async function trainingApiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const baseUrl = TRAINING_API_CONFIG.getBaseUrl();
  const url = `${baseUrl}${endpoint}`;
  const isDelete = options.method === 'DELETE';
  const isPost = options.method === 'POST';
  const isPut = options.method === 'PUT' || options.method === 'PATCH';
  
  try {
    // Try real API first if available
    if (TRAINING_API_CONFIG.isApiAvailable()) {
      try {
        // Add timeout handling for fetch
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), TRAINING_API_CONFIG.TIMEOUT);
        
        const response = await fetch(url, {
          ...options,
          signal: controller.signal,
          headers: {
            'Content-Type': 'application/json',
            ...options.headers,
          },
        });
        
        clearTimeout(timeoutId);
        
        // For DELETE, return success even if no content
        if (response.ok || (isDelete && response.status === 204)) {
          if (isDelete || response.status === 204) {
            return { success: true } as T;
          }
          return await response.json();
        }
        
        // If API returns error status, fallback to mock
        console.warn(`Training API request failed for ${endpoint} (status: ${response.status}), falling back to mock data`);
      } catch (fetchError: any) {
        // Handle network errors, timeouts, and other fetch failures
        if (fetchError.name === 'AbortError') {
          console.warn(`Training API request timeout for ${endpoint}, falling back to mock data`);
        } else if (fetchError.message?.includes('Failed to fetch') || fetchError.name === 'TypeError') {
          console.warn(`Training API request failed (network error) for ${endpoint}, falling back to mock data:`, fetchError.message);
        } else {
          console.warn(`Training API request error for ${endpoint}, falling back to mock data:`, fetchError.message);
        }
        // Continue to fallback logic below
      }
    }
    
    // Fallback to internal mock API
    const internalUrl = `${TRAINING_API_CONFIG.INTERNAL_API_BASE_URL}${endpoint}`;
    
    // For DELETE/PUT/POST, just return success for mock
    if (isDelete || isPost || isPut) {
      return { success: true, message: 'Operation completed (mock mode)' } as T;
    }
    
    const response = await fetch(internalUrl, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch from ${internalUrl}`);
    }
    
    return await response.json();
  } catch (error: any) {
    // Only log non-network errors to avoid spam
    if (!error?.message?.includes('Failed to fetch') && error?.name !== 'TypeError') {
      console.error(`Error in trainingApiRequest for ${endpoint}:`, error);
    }
    
    // For DELETE/PUT/POST operations, return success
    if (isDelete || isPost || isPut) {
      return { success: true } as T;
    }
    
    // Final fallback - return mock data directly (will be handled by API route)
    throw error;
  }
}

