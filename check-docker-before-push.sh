#!/bin/bash

# Docker Pre-Push Check Script
# Ye script check karega ki sab kuch Docker mein sahi se chal raha hai

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Counter for issues
ISSUES=0

print_header() {
    echo -e "\n${CYAN}════════════════════════════════════════${NC}"
    echo -e "${CYAN}$1${NC}"
    echo -e "${CYAN}════════════════════════════════════════${NC}\n"
}

print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
    ((ISSUES++))
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

# Step 1: Check if Docker is running
print_header "Step 1: Docker Service Check"
if ! docker info > /dev/null 2>&1; then
    print_error "Docker service is NOT running!"
    print_info "Please start Docker Desktop or Docker daemon"
    exit 1
else
    print_success "Docker service is running"
fi

# Step 2: Check Docker Compose
print_header "Step 2: Docker Compose Check"
if ! command -v docker-compose &> /dev/null && ! docker compose version &> /dev/null; then
    print_error "Docker Compose is not available"
    exit 1
else
    print_success "Docker Compose is available"
fi

# Step 3: Check if containers exist and are running
print_header "Step 3: Container Status Check"

# Define expected containers
CONTAINERS=(
    "etelios-shell:3000"
    "etelios-crm:3001"
    "etelios-hrms:3002"
    "etelios-inventory:3003"
    "etelios-financial:3004"
    "etelios-sales:3005"
    "etelios-admin:3006"
)

# Check production containers first, then dev containers
CONTAINER_FOUND=false

for container_info in "${CONTAINERS[@]}"; do
    IFS=':' read -r container_name port <<< "$container_info"
    
    # Check for production container
    if docker ps --format '{{.Names}}' | grep -q "^${container_name}-prod$"; then
        CONTAINER_FOUND=true
        STATUS=$(docker inspect --format='{{.State.Status}}' "${container_name}-prod" 2>/dev/null)
        if [ "$STATUS" == "running" ]; then
            print_success "$container_name (prod) is running on port $port"
        else
            print_error "$container_name (prod) is not running (Status: $STATUS)"
        fi
    # Check for regular container
    elif docker ps --format '{{.Names}}' | grep -q "^${container_name}$"; then
        CONTAINER_FOUND=true
        STATUS=$(docker inspect --format='{{.State.Status}}' "$container_name" 2>/dev/null)
        if [ "$STATUS" == "running" ]; then
            print_success "$container_name is running on port $port"
        else
            print_error "$container_name is not running (Status: $STATUS)"
        fi
    else
        print_warning "$container_name container not found (might not be started)"
    fi
done

if [ "$CONTAINER_FOUND" == false ]; then
    print_warning "No containers found. Maybe you need to start them first?"
    print_info "Run: docker-compose up -d (for dev) or docker-compose -f docker-compose.prod.yml up -d (for prod)"
fi

# Step 4: Check if ports are accessible
print_header "Step 4: Port Accessibility Check"

for container_info in "${CONTAINERS[@]}"; do
    IFS=':' read -r container_name port <<< "$container_info"
    
    # Try to connect to the port
    if timeout 2 bash -c "echo > /dev/tcp/localhost/$port" 2>/dev/null; then
        print_success "Port $port is accessible"
        
        # Try HTTP health check if curl is available
        if command -v curl &> /dev/null; then
            HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" "http://localhost:$port" --max-time 3 2>/dev/null || echo "000")
            if [ "$HTTP_CODE" == "200" ] || [ "$HTTP_CODE" == "302" ] || [ "$HTTP_CODE" == "404" ]; then
                print_success "  └─ HTTP response: $HTTP_CODE"
            else
                print_warning "  └─ HTTP response: $HTTP_CODE (might still be starting)"
            fi
        fi
    else
        print_error "Port $port is NOT accessible"
    fi
done

# Step 5: Check container health (if healthcheck is configured)
print_header "Step 5: Container Health Check"

for container_info in "${CONTAINERS[@]}"; do
    IFS=':' read -r container_name port <<< "$container_info"
    
    # Check production container first
    if docker ps --format '{{.Names}}' | grep -q "^${container_name}-prod$"; then
        HEALTH=$(docker inspect --format='{{.State.Health.Status}}' "${container_name}-prod" 2>/dev/null || echo "none")
        if [ "$HEALTH" == "healthy" ]; then
            print_success "$container_name (prod): Health check passing"
        elif [ "$HEALTH" == "unhealthy" ]; then
            print_error "$container_name (prod): Health check failing"
        elif [ "$HEALTH" == "none" ]; then
            print_info "$container_name (prod): No health check configured"
        else
            print_warning "$container_name (prod): Health check $HEALTH"
        fi
    # Check regular container
    elif docker ps --format '{{.Names}}' | grep -q "^${container_name}$"; then
        HEALTH=$(docker inspect --format='{{.State.Health.Status}}' "$container_name" 2>/dev/null || echo "none")
        if [ "$HEALTH" == "healthy" ]; then
            print_success "$container_name: Health check passing"
        elif [ "$HEALTH" == "unhealthy" ]; then
            print_error "$container_name: Health check failing"
        elif [ "$HEALTH" == "none" ]; then
            print_info "$container_name: No health check configured"
        else
            print_warning "$container_name: Health check $HEALTH"
        fi
    fi
done

# Step 6: Check for critical errors in logs
print_header "Step 6: Log Error Check (Last 50 lines)"

ERROR_PATTERNS=("Error" "error" "ERROR" "Exception" "Failed" "failed" "FATAL" "fatal")

for container_info in "${CONTAINERS[@]}"; do
    IFS=':' read -r container_name port <<< "$container_info"
    
    # Check production container first
    if docker ps --format '{{.Names}}' | grep -q "^${container_name}-prod$"; then
        LOGS=$(docker logs "${container_name}-prod" --tail 50 2>&1)
        ERROR_COUNT=0
        for pattern in "${ERROR_PATTERNS[@]}"; do
            COUNT=$(echo "$LOGS" | grep -c "$pattern" 2>/dev/null || echo "0")
            COUNT=${COUNT:-0}
            ERROR_COUNT=$((ERROR_COUNT + COUNT))
        done
        
        if [ "$ERROR_COUNT" -eq 0 ]; then
            print_success "$container_name (prod): No critical errors in recent logs"
        else
            print_warning "$container_name (prod): Found $ERROR_COUNT potential error(s) in logs"
        fi
    # Check regular container
    elif docker ps --format '{{.Names}}' | grep -q "^${container_name}$"; then
        LOGS=$(docker logs "$container_name" --tail 50 2>&1)
        ERROR_COUNT=0
        for pattern in "${ERROR_PATTERNS[@]}"; do
            COUNT=$(echo "$LOGS" | grep -c "$pattern" 2>/dev/null || echo "0")
            COUNT=${COUNT:-0}
            ERROR_COUNT=$((ERROR_COUNT + COUNT))
        done
        
        if [ "$ERROR_COUNT" -eq 0 ]; then
            print_success "$container_name: No critical errors in recent logs"
        else
            print_warning "$container_name: Found $ERROR_COUNT potential error(s) in logs"
        fi
    fi
done

# Step 7: Check Docker Compose services status
print_header "Step 7: Docker Compose Services Status"

if [ -f "docker-compose.yml" ]; then
    print_info "Checking docker-compose.yml services..."
    if command -v docker-compose &> /dev/null; then
        docker-compose ps 2>/dev/null || print_warning "Could not get docker-compose status"
    elif docker compose version &> /dev/null; then
        docker compose ps 2>/dev/null || print_warning "Could not get docker-compose status"
    fi
fi

if [ -f "docker-compose.prod.yml" ]; then
    print_info "Checking docker-compose.prod.yml services..."
    if command -v docker-compose &> /dev/null; then
        docker-compose -f docker-compose.prod.yml ps 2>/dev/null || print_warning "Could not get docker-compose.prod status"
    elif docker compose version &> /dev/null; then
        docker compose -f docker-compose.prod.yml ps 2>/dev/null || print_warning "Could not get docker-compose.prod status"
    fi
fi

# Step 8: Resource usage check
print_header "Step 8: Resource Usage Check"

if docker ps --format '{{.Names}}' | grep -q "etelios"; then
    print_info "Container Resource Usage:"
    docker stats --no-stream --format "table {{.Container}}\t{{.CPUPerc}}\t{{.MemUsage}}\t{{.NetIO}}" $(docker ps --filter "name=etelios" --format "{{.Names}}" | tr '\n' ' ') 2>/dev/null || print_warning "Could not get resource stats"
fi

# Final Summary
print_header "Final Summary"

if [ "$ISSUES" -eq 0 ]; then
    echo -e "${GREEN}"
    echo "╔═══════════════════════════════════════╗"
    echo "║                                       ║"
    echo "║   ✅ SAB KUCH THEEK HAI!              ║"
    echo "║                                       ║"
    echo "║   Aap safely code push kar sakte ho  ║"
    echo "║                                       ║"
    echo "╚═══════════════════════════════════════╝"
    echo -e "${NC}"
    exit 0
else
    echo -e "${RED}"
    echo "╔═══════════════════════════════════════╗"
    echo "║                                       ║"
    echo "║   ⚠️  $ISSUES ISSUE(S) MILA            ║"
    echo "║                                       ║"
    echo "║   Pehle inhe fix karo before push    ║"
    echo "║                                       ║"
    echo "╚═══════════════════════════════════════╝"
    echo -e "${NC}"
    echo ""
    print_info "Useful commands:"
    echo "  • View logs: docker logs <container-name>"
    echo "  • Restart: docker restart <container-name>"
    echo "  • Start all: docker-compose up -d"
    echo "  • Check status: docker ps"
    exit 1
fi

