#!/bin/bash

# Production Monitoring Script for HRMS Frontend
echo "📊 HRMS Frontend Production Monitoring"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_header() {
    echo -e "${BLUE}[HEADER]${NC} $1"
}

# Check if docker-compose is available
if ! command -v docker-compose &> /dev/null; then
    print_error "docker-compose is not installed."
    exit 1
fi

# Function to check service health
check_service_health() {
    local service=$1
    local port=$2
    
    if curl -s -f "http://localhost:$port/api/health" > /dev/null 2>&1; then
        print_status "$service is healthy"
        return 0
    else
        print_error "$service is unhealthy"
        return 1
    fi
}

# Function to get service metrics
get_service_metrics() {
    local service=$1
    local port=$2
    
    echo "📈 $service Metrics:"
    curl -s "http://localhost:$port/api/health" | jq '.' 2>/dev/null || echo "Failed to get metrics"
    echo ""
}

# Main monitoring function
monitor_services() {
    print_header "=== HRMS Frontend Production Monitoring ==="
    echo ""
    
    # Check container status
    print_header "Container Status:"
    docker-compose -f docker-compose.prod.yml ps
    echo ""
    
    # Check service health
    print_header "Service Health Checks:"
    check_service_health "Shell App" 3000
    check_service_health "CRM Module" 3001
    check_service_health "HRMS Module" 3002
    check_service_health "Inventory Module" 3003
    check_service_health "Financial Module" 3004
    check_service_health "Sales Module" 3005
    check_service_health "Admin Module" 3006
    echo ""
    
    # Get service metrics
    print_header "Service Metrics:"
    get_service_metrics "Shell App" 3000
    get_service_metrics "CRM Module" 3001
    get_service_metrics "HRMS Module" 3002
    get_service_metrics "Inventory Module" 3003
    get_service_metrics "Financial Module" 3004
    get_service_metrics "Sales Module" 3005
    get_service_metrics "Admin Module" 3006
    
    # System resource usage
    print_header "System Resource Usage:"
    echo "CPU Usage:"
    docker stats --no-stream --format "table {{.Container}}\t{{.CPUPerc}}\t{{.MemUsage}}"
    echo ""
    
    # Disk usage
    print_header "Disk Usage:"
    df -h
    echo ""
    
    # Recent logs
    print_header "Recent Logs (last 10 lines):"
    docker-compose -f docker-compose.prod.yml logs --tail=10
}

# Continuous monitoring mode
continuous_monitor() {
    print_header "Starting continuous monitoring (Press Ctrl+C to stop)"
    while true; do
        clear
        monitor_services
        echo "Refreshing in 30 seconds..."
        sleep 30
    done
}

# Show help
show_help() {
    echo "Usage: $0 [OPTION]"
    echo ""
    echo "Options:"
    echo "  -h, --help     Show this help message"
    echo "  -c, --continuous  Start continuous monitoring"
    echo "  -s, --status   Show current status only"
    echo "  -l, --logs     Show recent logs"
    echo "  -r, --restart  Restart all services"
    echo ""
}

# Parse command line arguments
case "${1:-}" in
    -h|--help)
        show_help
        ;;
    -c|--continuous)
        continuous_monitor
        ;;
    -s|--status)
        docker-compose -f docker-compose.prod.yml ps
        ;;
    -l|--logs)
        docker-compose -f docker-compose.prod.yml logs --tail=50
        ;;
    -r|--restart)
        print_status "Restarting all services..."
        docker-compose -f docker-compose.prod.yml restart
        ;;
    *)
        monitor_services
        ;;
esac
