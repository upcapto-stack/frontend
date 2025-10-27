# Azure Deployment Guide for HRMS Frontend

## 🚀 Complete Azure Deployment Process

### Prerequisites
1. **Azure Account**: Active Azure subscription
2. **Azure CLI**: Installed and configured
3. **GitHub Repository**: Your code pushed to GitHub
4. **Backend API**: Running and accessible

### Step 1: Backend Connection Setup

#### 1.1 Configure Environment Variables
Create `.env.local` file for local development:
```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001
NEXT_PUBLIC_HRMS_API_URL=http://localhost:3001/api/hrms
NEXT_PUBLIC_CRM_API_URL=http://localhost:3001/api/crm
NEXT_PUBLIC_INVENTORY_API_URL=http://localhost:3001/api/inventory
NEXT_PUBLIC_FINANCE_API_URL=http://localhost:3001/api/finance
```

#### 1.2 Update API Configuration
The API configuration is already set up in `src/config/api.ts`. Update the production URLs with your actual backend endpoints.

### Step 2: Azure Setup

#### 2.1 Install Azure CLI
```bash
# macOS
brew install azure-cli

# Or download from: https://docs.microsoft.com/en-us/cli/azure/install-azure-cli
```

#### 2.2 Login to Azure
```bash
az login
```

#### 2.3 Create Resource Group
```bash
az group create --name hrms-frontend-rg --location "East US"
```

### Step 3: Deploy to Azure Static Web Apps

#### 3.1 Create Static Web App
```bash
az staticwebapp create \
    --name hrms-frontend-app \
    --resource-group hrms-frontend-rg \
    --source https://github.com/yourusername/hrms-frontend \
    --location "East US" \
    --branch main \
    --app-location "/" \
    --output-location "out"
```

#### 3.2 Get Deployment Token
```bash
az staticwebapp secrets list \
    --name hrms-frontend-app \
    --resource-group hrms-frontend-rg \
    --query properties.apiKey -o tsv
```

#### 3.3 Add GitHub Secret
1. Go to your GitHub repository
2. Navigate to Settings > Secrets and variables > Actions
3. Add new secret: `AZURE_STATIC_WEB_APPS_API_TOKEN`
4. Paste the deployment token from step 3.2

### Step 4: Configure Backend APIs

#### 4.1 Update Production Environment Variables
In Azure Static Web Apps, go to Configuration and add:
```
NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.azurewebsites.net
NEXT_PUBLIC_HRMS_API_URL=https://your-backend-api.azurewebsites.net/api/hrms
NEXT_PUBLIC_CRM_API_URL=https://your-backend-api.azurewebsites.net/api/crm
NEXT_PUBLIC_INVENTORY_API_URL=https://your-backend-api.azurewebsites.net/api/inventory
NEXT_PUBLIC_FINANCE_API_URL=https://your-backend-api.azurewebsites.net/api/finance
```

#### 4.2 CORS Configuration
Ensure your backend allows CORS from your Azure domain:
```javascript
// Backend CORS configuration
const corsOptions = {
  origin: [
    'https://hrms-frontend-app.azurestaticapps.net',
    'http://localhost:3000' // for development
  ],
  credentials: true
};
```

### Step 5: Deploy Using GitHub Actions

#### 5.1 Push to GitHub
```bash
git add .
git commit -m "Add Azure deployment configuration"
git push origin main
```

#### 5.2 Monitor Deployment
- Go to GitHub Actions tab in your repository
- Watch the "Azure Static Web Apps CI/CD" workflow
- Check for any errors and fix them

### Step 6: Alternative Deployment Methods

#### 6.1 Using Azure Container Instances
```bash
# Build Docker image
docker build -t hrms-frontend .

# Tag for Azure Container Registry
docker tag hrms-frontend yourregistry.azurecr.io/hrms-frontend:latest

# Push to registry
docker push yourregistry.azurecr.io/hrms-frontend:latest

# Deploy to Container Instance
az container create \
    --resource-group hrms-frontend-rg \
    --name hrms-frontend-container \
    --image yourregistry.azurecr.io/hrms-frontend:latest \
    --dns-name-label hrms-frontend-app \
    --ports 3000
```

#### 6.2 Using Azure App Service
```bash
# Create App Service plan
az appservice plan create \
    --name hrms-frontend-plan \
    --resource-group hrms-frontend-rg \
    --sku B1 \
    --is-linux

# Create web app
az webapp create \
    --resource-group hrms-frontend-rg \
    --plan hrms-frontend-plan \
    --name hrms-frontend-app \
    --runtime "NODE|18-lts"
```

### Step 7: Testing and Verification

#### 7.1 Test API Connections
1. Open your deployed app
2. Check browser console for API errors
3. Test login functionality
4. Verify all modules are loading correctly

#### 7.2 Performance Testing
```bash
# Install lighthouse for performance testing
npm install -g lighthouse

# Test performance
lighthouse https://hrms-frontend-app.azurestaticapps.net
```

### Step 8: Monitoring and Maintenance

#### 8.1 Set up Application Insights
```bash
az monitor app-insights component create \
    --app hrms-frontend-insights \
    --location "East US" \
    --resource-group hrms-frontend-rg
```

#### 8.2 Configure Alerts
Set up alerts for:
- High error rates
- Slow response times
- High CPU/memory usage

### Troubleshooting

#### Common Issues:
1. **CORS Errors**: Update backend CORS configuration
2. **API Timeout**: Check backend availability and network
3. **Build Failures**: Check GitHub Actions logs
4. **Environment Variables**: Verify all required variables are set

#### Debug Commands:
```bash
# Check Azure Static Web App status
az staticwebapp show --name hrms-frontend-app --resource-group hrms-frontend-rg

# View deployment logs
az staticwebapp logs --name hrms-frontend-app --resource-group hrms-frontend-rg

# Test API endpoints
curl -X GET https://your-backend-api.azurewebsites.net/api/health
```

### Final Checklist
- [ ] Backend API is deployed and accessible
- [ ] CORS is configured for Azure domain
- [ ] Environment variables are set in Azure
- [ ] GitHub Actions workflow is running successfully
- [ ] Application is accessible at Azure URL
- [ ] All modules are loading correctly
- [ ] Authentication is working
- [ ] API calls are successful

### Support
If you encounter issues:
1. Check Azure Static Web Apps logs
2. Review GitHub Actions workflow logs
3. Test API endpoints independently
4. Verify environment variables
5. Check browser console for errors

Your HRMS frontend should now be successfully deployed to Azure! 🎉
