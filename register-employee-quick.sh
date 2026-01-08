#!/bin/bash
# Quick Employee Registration with pre-filled login credentials
# Modify employee details below before running

NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87 node register-employee.js \
  --email admin@etelios.com \
  --password Admin@123456 \
  --employee-id EMP-$(date +%Y%m%d%H%M%S) \
  --name "Test Employee" \
  --email test.employee@etelios.com \
  --phone "+919876543210" \
  --employee-password "Employee@123" \
  --role employee \
  --department "IT" \
  --designation "Software Developer" \
  --joining-date "$(date +%Y-%m-%d)"
