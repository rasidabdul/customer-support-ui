#!/bin/bash

# Customer Support UI - E2E Stop Script
# This script stops both the backend API and frontend application

echo "========================================"
echo "Customer Support AI - E2E Shutdown"
echo "========================================"

# Configuration
BACKEND_PORT=8000
FRONTEND_PORT=4200

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Function to kill process on port
kill_port() {
    local port=$1
    local name=$2

    # Find PIDs using the port
    pids=$(lsof -ti :$port 2>/dev/null)

    if [ -n "$pids" ]; then
        echo -e "${YELLOW}Stopping $name on port $port...${NC}"
        for pid in $pids; do
            kill -9 $pid 2>/dev/null
            if [ $? -eq 0 ]; then
                echo -e "${GREEN}  Killed process $pid${NC}"
            fi
        done
        echo -e "${GREEN}$name stopped${NC}"
        return 0
    else
        echo -e "${YELLOW}$name is not running on port $port${NC}"
        return 1
    fi
}

# Stop frontend
echo ""
kill_port $FRONTEND_PORT "Frontend (Angular)"

# Stop backend
echo ""
kill_port $BACKEND_PORT "Backend (FastAPI)"

# Also kill any node processes related to ng serve
echo ""
echo -e "${YELLOW}Cleaning up any remaining Angular processes...${NC}"
pkill -f "ng serve" 2>/dev/null
pkill -f "@angular/cli" 2>/dev/null

# Kill any uvicorn processes
echo -e "${YELLOW}Cleaning up any remaining backend processes...${NC}"
pkill -f "uvicorn" 2>/dev/null
pkill -f "src.api.main" 2>/dev/null

echo ""
echo -e "${GREEN}========================================"
echo -e "All services stopped"
echo -e "========================================${NC}"
