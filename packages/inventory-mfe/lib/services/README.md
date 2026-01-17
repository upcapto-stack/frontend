# API Services Documentation

## Overview

यह folder में सभी API services हैं जो automatically:
1. **Real API try करती हैं** अगर environment variable set है
2. **Mock data fallback** करती हैं अगर API available नहीं है
3. **Automatic error handling** करती हैं

## Configuration

सिर्फ `.env.local` file में API URL set करो:

```bash
NEXT_PUBLIC_INVENTORY_API_URL=http://your-api-url.com/inventory
```

यही बस! कोड में कहीं भी update करने की जरूरत नहीं।

## Available Services

### Analytics Service

```typescript
import { getAnalyticsData } from '@/lib/services/analytics-service';

// Automatically uses real API or mock data
const data = await getAnalyticsData();
```

## How It Works

1. **API Config** (`lib/config/api-config.ts`):
   - Environment variable check करता है
   - Real API URL या mock endpoint decide करता है

2. **API Request Wrapper** (`apiRequest`):
   - पहले real API try करता है
   - Fail होने पर automatically mock data return करता है

3. **Services** (`lib/services/*`):
   - Specific endpoints के लिए wrapper functions
   - Type-safe interfaces

## Adding New Services

1. Create service file in `lib/services/`:
```typescript
import { apiRequest } from '@/lib/config/api-config';

export async function getYourData(): Promise<YourDataType> {
  return await apiRequest<YourDataType>('/your-endpoint');
}
```

2. Use in your component:
```typescript
import { getYourData } from '@/lib/services/your-service';

const data = await getYourData();
```

## Benefits

✅ **Zero code changes** - बस env variable update करो  
✅ **Automatic fallback** - API नहीं है तो mock data  
✅ **Type safe** - TypeScript interfaces  
✅ **Centralized config** - एक जगह manage  
✅ **Easy testing** - Mock data for development

