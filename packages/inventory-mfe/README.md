# Inventory Management Micro Frontend

This is a [Next.js](https://nextjs.org) Inventory Management System with automatic API/mock data fallback.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 2. Configure API (Optional)

Create a `.env.local` file in the root directory:

```bash
# For Real API (when backend is ready)
NEXT_PUBLIC_INVENTORY_API_URL=http://your-api-url.com/inventory

# API Timeout (optional, default: 30000ms)
NEXT_PUBLIC_API_TIMEOUT=30000
```

**Important:**
- अगर `NEXT_PUBLIC_INVENTORY_API_URL` set नहीं है, तो **automatically mock data** use होगा
- API live होने पर बस env variable update करो और restart करो
- कोड में कहीं भी change करने की जरूरत नहीं

### 3. Run Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3003](http://localhost:3003) with your browser.

## 📋 Features

✅ **Automatic API/Mock Fallback** - Real API try करता है, fail होने पर mock data  
✅ **Centralized Configuration** - सिर्फ env file में URL update करो  
✅ **Type-Safe Services** - Full TypeScript support  
✅ **Zero Code Changes** - API live होने पर सिर्फ env update

## 🔧 API Configuration

### Mock Data Mode (Default)
जब `NEXT_PUBLIC_INVENTORY_API_URL` set नहीं होता:
- Automatically mock data use होता है
- UI में indicator दिखता है "Using Mock Data"
- सभी features work करते हैं mock data के साथ

### Real API Mode
जब `NEXT_PUBLIC_INVENTORY_API_URL` set होता है:
- Real API calls होते हैं
- API fail होने पर automatically mock data fallback
- Seamless transition

### Example .env.local

```env
# Production API
NEXT_PUBLIC_INVENTORY_API_URL=https://api.production.com/inventory

# Or Local Development API
NEXT_PUBLIC_INVENTORY_API_URL=http://localhost:8000/api/inventory

# Optional: Timeout
NEXT_PUBLIC_API_TIMEOUT=30000
```

## 📁 Project Structure

```
lib/
  config/
    api-config.ts          # Centralized API configuration
  services/
    analytics-service.ts   # Analytics API service (with auto fallback)
  api/
    api-client.ts         # HTTP client wrapper
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
