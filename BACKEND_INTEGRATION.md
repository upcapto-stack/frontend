# Backend Integration Guide for LensTrack HRMS

## Overview
This document outlines the integration between the LensTrack HRMS frontend and backend API for sending notifications via Trello.

## Environment Variables Required

Add these environment variables to your `.env.local` file:

```env
# Backend API Configuration
BACKEND_API_URL=http://localhost:8000
BACKEND_API_TOKEN=your_backend_api_token_here

# Trello Integration (Backend)
TRELLO_API_KEY=your_trello_api_key
TRELLO_API_TOKEN=your_trello_api_token
TRELLO_BOARD_ID=your_trello_board_id
TRELLO_LIST_ID=your_trello_list_id

# SMS Service (Backend)
SMS_API_URL=your_sms_provider_url
SMS_API_KEY=your_sms_api_key

# Email Service (Backend)
EMAIL_API_URL=your_email_provider_url
EMAIL_API_KEY=your_email_api_key
```

## API Endpoints

### Frontend API Route
- **Endpoint**: `/api/employee/notify-credentials`
- **Method**: POST
- **Purpose**: Send temporary login credentials via SMS and Email

### Backend API Integration
- **Endpoint**: `${BACKEND_API_URL}/api/notifications/send`
- **Method**: POST
- **Purpose**: Process notifications through Trello integration

## Request Format

### Frontend to Backend API
```json
{
  "type": "employee_credentials",
  "employee": {
    "name": "John Doe",
    "mobile": "+919876543210",
    "email": "john.doe@lenstrack.com",
    "tempLoginId": "TEMP1703123456789",
    "tempPassword": "Temp@abc123"
  },
  "message": {
    "sms": "Welcome to LensTrack HRMS! Your temporary login credentials: ID: TEMP1703123456789, Password: Temp@abc123. Please change your password after first login.",
    "email": {
      "subject": "Welcome to LensTrack HRMS - Your Login Credentials",
      "body": "Dear John Doe,\n\nWelcome to LensTrack HRMS!\n\nYour temporary login credentials:\n- Login ID: TEMP1703123456789\n- Password: Temp@abc123\n\nImportant: Please change your password after first login for security.\n\nLogin URL: https://hrms.lenstrack.com\n\nNeed help? Contact HR team.\n\nBest regards,\nLensTrack HR Team"
    }
  },
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## Backend Implementation Requirements

### 1. Notification Processing
The backend should:
- Receive notification requests from frontend
- Process SMS and Email notifications
- Create Trello cards for tracking
- Log all notification activities

### 2. Trello Integration
- Create cards for each notification sent
- Track notification status (sent, failed, pending)
- Store employee onboarding progress
- Enable HR team to monitor notifications

### 3. SMS Service Integration
- Send SMS via configured provider
- Handle delivery status
- Retry failed messages
- Log SMS activities

### 4. Email Service Integration
- Send emails via configured provider
- Handle delivery status
- Retry failed emails
- Log email activities

## Response Format

### Success Response
```json
{
  "success": true,
  "message": "Notifications sent successfully",
  "data": {
    "sms": {
      "sent": true,
      "messageId": "SMS_123456789",
      "deliveryStatus": "delivered"
    },
    "email": {
      "sent": true,
      "messageId": "EMAIL_123456789",
      "deliveryStatus": "delivered"
    },
    "trello": {
      "cardId": "TRELLO_123456789",
      "cardUrl": "https://trello.com/c/123456789"
    }
  }
}
```

### Error Response
```json
{
  "error": "Failed to send notifications",
  "details": {
    "sms": "SMS service unavailable",
    "email": "Email sent successfully",
    "trello": "Card created successfully"
  }
}
```

## Testing

### 1. Frontend Testing
```bash
# Test the notification endpoint
curl -X POST http://localhost:3000/api/employee/notify-credentials \
  -H "Content-Type: application/json" \
  -d '{
    "mobile": "+919876543210",
    "email": "test@lenstrack.com",
    "tempLoginId": "TEMP123456789",
    "tempPassword": "Temp@123456",
    "employeeName": "Test Employee",
    "notificationType": "employee_credentials"
  }'
```

### 2. Backend Testing
```bash
# Test the backend notification endpoint
curl -X POST http://localhost:8000/api/notifications/send \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer your_backend_api_token" \
  -d '{
    "type": "employee_credentials",
    "employee": {
      "name": "Test Employee",
      "mobile": "+919876543210",
      "email": "test@lenstrack.com",
      "tempLoginId": "TEMP123456789",
      "tempPassword": "Temp@123456"
    }
  }'
```

## Security Considerations

1. **API Authentication**: Use secure API tokens
2. **Data Encryption**: Encrypt sensitive data in transit
3. **Rate Limiting**: Implement rate limiting for notification endpoints
4. **Logging**: Log all notification activities for audit
5. **Error Handling**: Implement proper error handling and retry mechanisms

## Monitoring and Analytics

### Trello Cards
- Track notification delivery status
- Monitor employee onboarding progress
- Generate reports on notification success rates

### Backend Logs
- Log all notification attempts
- Track delivery status
- Monitor system performance
- Generate analytics reports

## Troubleshooting

### Common Issues
1. **SMS Not Delivered**: Check SMS provider configuration
2. **Email Not Sent**: Verify email service settings
3. **Trello Card Not Created**: Check Trello API credentials
4. **Backend Connection Failed**: Verify backend API URL and token

### Debug Steps
1. Check environment variables
2. Verify backend API connectivity
3. Test individual services (SMS, Email, Trello)
4. Review application logs
5. Check network connectivity

## Support

For technical support:
- Backend API Issues: Contact backend development team
- Frontend Issues: Contact frontend development team
- Trello Integration: Contact system administrator
- SMS/Email Services: Contact service providers
