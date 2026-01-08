# Employee Registration Script

यह script backend API के साथ login करके नया employee register करने के लिए है।

## Requirements

- Node.js 18+ (fetch API support के लिए)
- Backend API URL configured (`NEXT_PUBLIC_API_BASE_URL` environment variable)

## Setup

1. **Environment Variable Set करें:**

```bash
export NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87
```

या `.env` file में:
```
NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87
```

## Usage

### Interactive Mode (सभी fields interactively fill करें):

```bash
node register-employee.js
```

Script आपसे सभी required fields के लिए input मांगेगा:
- Login credentials (email/employee ID और password)
- Employee details (employee_id, name, email, phone, password, role, department, designation, joining_date)

### Command Line Arguments Mode (सभी values command line से pass करें):

```bash
node register-employee.js \
  --email admin@example.com \
  --password admin123 \
  --employee-id EMP-2025-001 \
  --name "John Doe" \
  --email employee@example.com \
  --phone "+919876543210" \
  --employee-password "SecurePass123" \
  --role employee \
  --department "Sales" \
  --designation "Sales Manager" \
  --joining-date "2025-01-27"
```

### Mixed Mode (कुछ fields command line से, बाकी interactive):

```bash
# Login credentials command line से, employee details interactive
node register-employee.js --email admin@example.com --password admin123
```

## Required Fields

### Login (Backend authentication के लिए):
- `email` या `email-or-employee-id`: Admin/HR user का email या employee ID
- `password`: Admin/HR user का password

### Employee Registration:
- `employee-id`: नया employee का unique ID (uppercase में convert होगा)
- `name`: Employee का full name
- `email`: Employee का email address (lowercase में convert होगा)
- `phone`: Phone number (format: +919876543210)
- `employee-password`: Employee का password (minimum 8 characters)
- `role`: Role (valid values: `superadmin`, `admin`, `hr`, `manager`, `employee`)
- `department`: Department name
- `designation`: Designation/Job title
- `joining-date`: Joining date (format: YYYY-MM-DD)

### Optional Fields:
- `stores`: Comma-separated store IDs (e.g., `--stores "store1,store2"`)
- `reporting-manager`: Reporting manager का ID
- `address`: Address object (JSON format में)
- `emergency-contact`: Emergency contact details (JSON format में)

## Examples

### Example 1: Simple Employee Registration

```bash
export NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87

node register-employee.js \
  --email admin@company.com \
  --password Admin@123 \
  --employee-id EMP-001 \
  --name "Rajesh Kumar" \
  --email rajes@company.com \
  --phone "+919876543210" \
  --employee-password "Employee@123" \
  --role employee \
  --department "Sales" \
  --designation "Sales Executive" \
  --joining-date "2025-01-27"
```

### Example 2: Manager Registration

```bash
node register-employee.js \
  --email hr@company.com \
  --password Hr@123 \
  --employee-id MGR-001 \
  --name "Priya Sharma" \
  --email priya@company.com \
  --phone "+919876543211" \
  --employee-password "Manager@123" \
  --role manager \
  --department "Sales" \
  --designation "Sales Manager" \
  --joining-date "2025-01-27" \
  --stores "backoffice"
```

## Valid Roles

Backend केवल इन 5 roles को support करता है:
- `superadmin`
- `admin`
- `hr`
- `manager`
- `employee`

## Error Handling

Script automatically handle करता है:
- Multiple endpoint attempts (अगर एक endpoint fail हो तो दूसरा try करता है)
- Authentication errors (401 Unauthorized)
- Validation errors (400 Bad Request)
- Duplicate employee errors (409 Conflict)
- Network timeouts (30 seconds)

## Output

Successful registration पर script print करेगा:
- ✅ Login successful message
- ✅ Employee registration details
- 📋 Complete registration response from backend

## Troubleshooting

### Error: "NEXT_PUBLIC_API_BASE_URL is not set"
- Solution: Environment variable set करें: `export NEXT_PUBLIC_API_BASE_URL=https://your-backend-url.com`

### Error: "Login failed"
- Check करें कि login credentials सही हैं
- Verify करें कि backend API accessible है
- Check network connectivity

### Error: "Employee already exists"
- Employee ID या email already database में exists है
- Different employee ID या email use करें

### Error: "Invalid role"
- Role must be one of: `superadmin`, `admin`, `hr`, `manager`, `employee`
- Case-insensitive है (uppercase/lowercase doesn't matter)

### Error: "Password must be at least 8 characters"
- Employee password minimum 8 characters होना चाहिए

## Notes

- Script automatically converts:
  - `employee_id` को uppercase में
  - `email` को lowercase में
  - `role` को lowercase और trimmed में
- Registration endpoint को authentication token की जरूरत हो सकती है (admin/HR role के साथ login करना जरूरी है)
- Script multiple endpoints try करता है अगर primary endpoint fail हो जाए

