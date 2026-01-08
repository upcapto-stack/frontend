#!/bin/bash

# Employee Registration Script - Example Command
# Replace the employee details below with actual values

NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87 node register-employee.js \
  --email admin@etelios.com \
  --password Admin@123456 \
  --employee-id EMP-001 \
  --name "Employee Name" \
  --email employee@etelios.com \
  --phone "+919876543210" \
  --employee-password "Employee@123" \
  --role employee \
  --department "Sales" \
  --designation "Sales Executive" \
  --joining-date "2025-01-27"

