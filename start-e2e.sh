#!/bin/bash

# Customer Support UI - E2E Startup Script
# This script starts both the backend API and frontend application

echo "========================================"
echo "Customer Support AI - E2E Startup"
echo "========================================"

# Configuration
BACKEND_DIR="../customer-support-ticket-mgmt-multi-agent-system"
FRONTEND_DIR="."
BACKEND_PORT=8000
FRONTEND_PORT=4200

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Function to check if port is in use
check_port() {
    lsof -i :$1 > /dev/null 2>&1
    return $?
}

# Function to wait for backend
wait_for_backend() {
    echo -e "${YELLOW}Waiting for backend to be ready...${NC}"
    for i in {1..30}; do
        if curl -s http://localhost:$BACKEND_PORT/health > /dev/null 2>&1; then
            echo -e "${GREEN}Backend is ready!${NC}"
            return 0
        fi
        sleep 1
    done
    echo -e "${RED}Backend failed to start${NC}"
    return 1
}

# Check if backend is already running
if check_port $BACKEND_PORT; then
    echo -e "${GREEN}Backend already running on port $BACKEND_PORT${NC}"
else
    echo -e "${YELLOW}Starting backend API...${NC}"

    # Check if backend directory exists
    if [ ! -d "$BACKEND_DIR" ]; then
        echo -e "${RED}Backend directory not found: $BACKEND_DIR${NC}"
        echo "Please update BACKEND_DIR in this script"
        exit 1
    fi

    # Start backend in background
    cd "$BACKEND_DIR"

    # Activate virtual environment if exists
    if [ -d "../.langgraphvnv" ]; then
        source ../.langgraphvnv/bin/activate
    elif [ -d ".langgraphvnv" ]; then
        source .langgraphvnv/bin/activate
    elif [ -d "venv" ]; then
        source venv/bin/activate
    elif [ -d ".venv" ]; then
        source .venv/bin/activate
    fi

    # Start the API
    python3 -m src.api.main &
    BACKEND_PID=$!
    cd - > /dev/null

    # Wait for backend to be ready
    if ! wait_for_backend; then
        echo -e "${RED}Failed to start backend. Check logs.${NC}"
        exit 1
    fi
fi

# Start frontend
echo -e "${YELLOW}Starting frontend...${NC}"

if check_port $FRONTEND_PORT; then
    echo -e "${GREEN}Frontend already running on port $FRONTEND_PORT${NC}"
    echo -e "${GREEN}Open http://localhost:$FRONTEND_PORT in your browser${NC}"
else
    cd "$FRONTEND_DIR"

    # Check if node_modules exists
    if [ ! -d "node_modules" ]; then
        echo -e "${YELLOW}Installing dependencies...${NC}"
        npm install
    fi

    echo -e "${GREEN}Starting Angular development server...${NC}"
    echo -e "${GREEN}Frontend will be available at http://localhost:$FRONTEND_PORT${NC}"
    echo ""
    echo "Press Ctrl+C to stop both servers"
    echo ""

    npx ng serve --open
fi
