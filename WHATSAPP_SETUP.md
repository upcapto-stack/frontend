# WhatsApp Business API Integration Setup

## Overview
This HRMS application integrates with WhatsApp Business API to send notifications, credentials, and updates to employees.

## Features
- ✅ Employee onboarding credentials via WhatsApp
- ✅ Attendance reminders
- ✅ Leave approval notifications
- ✅ Custom message templates
- ✅ Development mode simulation

## Setup Instructions

### 1. Facebook Business Manager Setup
1. Go to [Facebook Business Manager](https://business.facebook.com/)
2. Create a business account or use existing one
3. Add WhatsApp Business Account
4. Verify your business phone number

### 2. WhatsApp Business API Setup
1. In Facebook Business Manager, go to WhatsApp > API Setup
2. Create a new app or use existing Facebook app
3. Add WhatsApp product to your app
4. Get your credentials:
   - **Access Token**: From App Dashboard > WhatsApp > API Setup
   - **Phone Number ID**: From WhatsApp > API Setup
   - **Webhook Verify Token**: Create a custom token for webhook verification

### 3. Environment Variables
Create a `.env.local` file in your project root:

```env
# WhatsApp Business API Configuration
NEXT_PUBLIC_WHATSAPP_API_URL=https://graph.facebook.com/v18.0
NEXT_PUBLIC_WHATSAPP_ACCESS_TOKEN=your_access_token_here
NEXT_PUBLIC_WHATSAPP_PHONE_NUMBER_ID=your_phone_number_id_here

# Optional: Webhook verification
WHATSAPP_WEBHOOK_VERIFY_TOKEN=your_webhook_verify_token_here

# Development mode (simulates API calls)
NODE_ENV=development
```

### 4. Message Templates (Optional)
For production use, create approved message templates:

1. Go to WhatsApp > Message Templates
2. Create templates for:
   - Employee onboarding
   - Attendance reminders
   - Leave notifications
   - System alerts

### 5. Webhook Setup (Optional)
For receiving WhatsApp messages:

1. Set up a webhook endpoint in your app
2. Configure webhook URL in Facebook App settings
3. Verify webhook with your verify token

## Usage Examples

### Send Employee Credentials
```typescript
import { whatsappService } from '@/utils/whatsappService'

const response = await whatsappService.sendEmployeeCredentials(
  '+919876543210', // mobile number
  'EMP001',        // login ID
  'TempPass123'    // password
)
```

### Send Attendance Reminder
```typescript
const response = await whatsappService.sendAttendanceReminder(
  '+919876543210', // mobile number
  'John Doe'       // employee name
)
```

### Send Leave Approval
```typescript
const response = await whatsappService.sendLeaveApproval(
  '+919876543210', // mobile number
  'John Doe',      // employee name
  'Sick Leave',    // leave type
  'Jan 15-17, 2024' // dates
)
```

## Development Mode
In development mode (`NODE_ENV=development`), the service simulates API calls without sending real WhatsApp messages. Check the console for logged message content.

## Production Deployment
1. Set up proper environment variables
2. Configure webhook endpoints
3. Test with real WhatsApp numbers
4. Monitor API usage and costs

## Troubleshooting

### Common Issues
1. **Invalid Phone Number**: Ensure numbers include country code (e.g., +91 for India)
2. **Access Token Expired**: Refresh token in Facebook Business Manager
3. **Rate Limits**: Implement proper rate limiting for bulk messages
4. **Template Approval**: Some templates require Facebook approval

### Testing
- Use WhatsApp Business API testing tools
- Test with your own WhatsApp number first
- Verify message formatting and delivery

## Security Notes
- Never commit access tokens to version control
- Use environment variables for all sensitive data
- Implement proper error handling and logging
- Monitor API usage and costs

## Support
For WhatsApp Business API issues:
- [Facebook Developer Documentation](https://developers.facebook.com/docs/whatsapp)
- [WhatsApp Business API Support](https://business.whatsapp.com/support)
