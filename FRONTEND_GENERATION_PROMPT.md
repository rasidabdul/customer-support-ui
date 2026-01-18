# Create Customer Support UI - Angular Frontend Application

You are an expert Angular developer. Create a complete, production-ready Angular 17+ frontend application called `customer-support-ui` that integrates with a FastAPI backend for a Customer Support Ticket Management Multi-Agent AI System.

## Backend API Details

The backend runs at `http://localhost:8000` and exposes these endpoints:

### 1. Root Endpoint
**GET /**
```json
{
  "message": "Customer Support Ticket Management System API",
  "version": "1.0.0",
  "endpoints": {
    "process_ticket": "/api/v1/tickets/process",
    "health": "/health",
    "metrics": "/api/v1/metrics"
  }
}
```

### 2. Health Check
**GET /health**
```json
{
  "status": "healthy",
  "version": "1.0.0",
  "timestamp": "2025-01-15T10:30:00.000000"
}
```

### 3. Process Ticket (Main Endpoint)
**POST /api/v1/tickets/process**

Request:
```json
{
  "customer_query": "string (required)",
  "customer_email": "string (optional)",
  "ticket_id": "string (optional)"
}
```

Response:
```json
{
  "ticket_id": "TKT-ABC12345",
  "category": "TECHNICAL | BILLING | GENERAL",
  "final_response": "AI-generated customer response...",
  "needs_escalation": false,
  "priority": "low | medium | high",
  "timestamp": "2025-01-15T10:30:00.000000",
  "conversation_history": [
    "[INTAKE] Customer reports application crash...",
    "[FAQ] No direct match found",
    "[CLASSIFIER] Category: TECHNICAL",
    "[TECHNICAL] Resolution provided",
    "[ESCALATION] Cleared for automated response",
    "[RESPONSE] Final response generated"
  ]
}
```

### 4. Get Metrics
**GET /api/v1/metrics**
```json
{
  "total_tickets": 150,
  "escalated_tickets": 30,
  "automation_rate": 80.0,
  "average_response_time": 3.5,
  "category_distribution": {
    "TECHNICAL": 60,
    "BILLING": 45,
    "GENERAL": 45
  }
}
```

### 5. Reset Metrics
**POST /api/v1/metrics/reset**
```json
{
  "message": "Metrics reset successfully"
}
```

---

## Project Requirements

### Technical Stack
- Angular 17+ with standalone components
- Angular Material for UI components
- @swimlane/ngx-charts for metrics visualization
- RxJS for reactive programming
- SCSS for styling

### Project Structure
Create this exact folder structure:

```
customer-support-ui/
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── models/
│   │   │   │   ├── ticket.model.ts
│   │   │   │   └── metrics.model.ts
│   │   │   ├── services/
│   │   │   │   ├── ticket.service.ts
│   │   │   │   ├── metrics.service.ts
│   │   │   │   └── health.service.ts
│   │   │   └── interceptors/
│   │   │       └── error.interceptor.ts
│   │   ├── features/
│   │   │   ├── ticket-submission/
│   │   │   │   ├── ticket-submission.component.ts
│   │   │   │   ├── ticket-form/
│   │   │   │   │   └── ticket-form.component.ts
│   │   │   │   └── ticket-result/
│   │   │   │       └── ticket-result.component.ts
│   │   │   ├── dashboard/
│   │   │   │   ├── dashboard.component.ts
│   │   │   │   ├── metrics-cards/
│   │   │   │   │   └── metrics-cards.component.ts
│   │   │   │   └── category-chart/
│   │   │   │       └── category-chart.component.ts
│   │   │   └── history/
│   │   │       └── history.component.ts
│   │   ├── shared/
│   │   │   └── components/
│   │   │       ├── header/
│   │   │       │   └── header.component.ts
│   │   │       ├── loading-spinner/
│   │   │       │   └── loading-spinner.component.ts
│   │   │       └── health-indicator/
│   │   │           └── health-indicator.component.ts
│   │   ├── app.component.ts
│   │   ├── app.component.scss
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   ├── environments/
│   │   ├── environment.ts
│   │   └── environment.prod.ts
│   ├── styles.scss
│   ├── index.html
│   └── main.ts
├── angular.json
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── start-e2e.sh
├── stop-e2e.sh
└── README.md
```

---

## Feature Requirements

### 1. Ticket Submission Page (Default Route: /)
- Form with fields:
  - Customer Query (required, textarea, min 10 characters)
  - Customer Email (optional, email validation)
  - Ticket ID (optional, for tracking)
- Submit button with loading spinner during API call
- Clear form button
- Character count for query field

### 2. Ticket Result Display
After successful submission, show:
- Ticket ID with copy button
- Category badge (color-coded: TECHNICAL=blue, BILLING=green, GENERAL=purple)
- Priority badge (high=red, medium=orange, low=gray)
- Escalation status (escalated=red warning, resolved=green check)
- Final Response in a styled card (preserve formatting)
- Collapsible Conversation History showing agent processing steps as a timeline

### 3. Dashboard Page (Route: /dashboard)
- Metrics Cards showing:
  - Total Tickets Processed
  - Automation Rate (percentage with progress indicator)
  - Average Response Time (in seconds)
  - Escalated Tickets count
- Pie/Donut Chart for Category Distribution (TECHNICAL, BILLING, GENERAL)
- Refresh Metrics button
- Reset Metrics button with confirmation dialog

### 4. History Page (Route: /history)
- List of previously submitted tickets (stored in localStorage)
- Show ticket_id, category, priority, timestamp
- Click to view full details

### 5. Header Component
- App title: "Customer Support AI"
- Navigation links: Submit Ticket | Dashboard | History
- Health indicator (green dot when healthy, red when down)

### 6. Health Indicator
- Ping /health endpoint every 30 seconds
- Show green dot with "API Connected" tooltip when healthy
- Show red dot with "API Disconnected" tooltip when down
- Click to manually refresh

---

## UI/UX Requirements

### Angular Material Components to Use
- MatToolbar for header
- MatCard for ticket display and metrics cards
- MatFormField, MatInput, MatTextarea for form
- MatButton, MatIconButton for actions
- MatProgressSpinner for loading states
- MatSnackBar for notifications
- MatChip for category/priority badges
- MatExpansionPanel for conversation history
- MatIcon for icons
- MatTooltip for health indicator
- MatDialog for confirmation dialogs
- MatBadge for escalation indicator

### Color Scheme
- Primary: #1976d2 (blue)
- Accent: #00bcd4 (teal)
- Category Colors:
  - TECHNICAL: #2196f3 (blue)
  - BILLING: #4caf50 (green)
  - GENERAL: #9c27b0 (purple)
- Priority Colors:
  - high: #f44336 (red)
  - medium: #ff9800 (orange)
  - low: #9e9e9e (gray)

### Responsive Design
- Mobile-first approach
- Breakpoints: xs(<576px), sm(576px), md(768px), lg(992px), xl(1200px)
- Max content width: 1200px, centered

---

## Implementation Details

### Models (src/app/core/models/)

**ticket.model.ts:**
```typescript
export interface TicketRequest {
  customer_query: string;
  customer_email?: string;
  ticket_id?: string;
}

export interface TicketResponse {
  ticket_id: string;
  category: TicketCategory;
  final_response: string;
  needs_escalation: boolean;
  priority: Priority;
  timestamp: string;
  conversation_history?: string[];
}

export type TicketCategory = 'TECHNICAL' | 'BILLING' | 'GENERAL';
export type Priority = 'low' | 'medium' | 'high';

export interface HealthResponse {
  status: string;
  version: string;
  timestamp: string;
}

export interface ApiInfo {
  message: string;
  version: string;
  endpoints: Record<string, string>;
}
```

**metrics.model.ts:**
```typescript
export interface MetricsResponse {
  total_tickets: number;
  escalated_tickets: number;
  automation_rate: number;
  average_response_time: number;
  category_distribution: CategoryDistribution;
}

export interface CategoryDistribution {
  TECHNICAL: number;
  BILLING: number;
  GENERAL: number;
}
```

### Services Implementation

**ticket.service.ts:**
- Inject HttpClient
- Method: processTicket(request: TicketRequest): Observable<TicketResponse>
- Handle loading state with BehaviorSubject<boolean>
- Store successful tickets in localStorage for history

**metrics.service.ts:**
- Method: getMetrics(): Observable<MetricsResponse>
- Method: resetMetrics(): Observable<{message: string}>

**health.service.ts:**
- Method: checkHealth(): Observable<HealthResponse>
- BehaviorSubject<boolean> for health status
- startHealthCheck() - begins interval checking every 30 seconds
- stopHealthCheck() - clears interval

### Error Interceptor
- Intercept HttpErrorResponse
- Show MatSnackBar notification for errors
- Log errors to console
- Handle specific status codes:
  - 422: "Invalid request data"
  - 500: "Server error - please try again"
  - 0: "Cannot connect to API server"

### Environment Configuration

**environment.ts:**
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8000',
  healthCheckInterval: 30000
};
```

**environment.prod.ts:**
```typescript
export const environment = {
  production: true,
  apiUrl: 'http://localhost:8000', // Update for production
  healthCheckInterval: 30000
};
```

---

## Startup Script

Create `start-e2e.sh` in project root:

```bash
#!/bin/bash

# Customer Support UI - E2E Startup Script
# This script starts both the backend API and frontend application

echo "========================================"
echo "Customer Support AI - E2E Startup"
echo "========================================"

# Configuration
BACKEND_DIR="../"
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
    if [ -d ".langgraphvnv" ]; then
        source .langgraphvnv/bin/activate
    elif [ -d "venv" ]; then
        source venv/bin/activate
    elif [ -d ".venv" ]; then
        source .venv/bin/activate
    fi

    # Start the API
    python -m src.api.main &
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

    ng serve --open
fi
```

---

## Stop Script

Create `stop-e2e.sh` in project root:

```bash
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
```

---

## README.md Content

Create a comprehensive README with:

1. **Project Overview**
   - Description of the Customer Support AI system
   - Features list
   - Screenshots placeholders

2. **Prerequisites**
   - Node.js 18+
   - Angular CLI 17+
   - Python 3.8+ (for backend)
   - OpenAI API key (for backend)

3. **Quick Start**
   - Clone instructions
   - Install dependencies: `npm install`
   - Start E2E: `./start-e2e.sh`

4. **Manual Setup**
   - Backend setup steps
   - Frontend setup steps
   - Environment configuration

5. **Project Structure**
   - Folder structure explanation
   - Key files description

6. **API Integration**
   - Endpoints documentation
   - Request/response examples

7. **Development**
   - Running tests
   - Building for production
   - Linting

8. **Deployment**
   - Production build command
   - Environment configuration
   - CORS considerations

9. **GitHub Checkin Instructions**
   - Initialize git
   - Create .gitignore
   - First commit
   - Push to GitHub

---

## Testing Checklist

After generating the application, verify:

1. [ ] `npm install` completes successfully
2. [ ] `ng serve` starts without errors
3. [ ] Health indicator shows green when backend is running
4. [ ] Health indicator shows red when backend is stopped
5. [ ] Submit ticket form validates required fields
6. [ ] Technical query shows TECHNICAL category badge
7. [ ] Billing query shows BILLING category badge
8. [ ] Angry message with "lawyer" shows escalation warning
9. [ ] Conversation history expands and shows agent steps
10. [ ] Dashboard loads metrics correctly
11. [ ] Category pie chart displays with correct colors
12. [ ] Reset metrics works with confirmation
13. [ ] History page shows submitted tickets
14. [ ] Mobile responsive layout works
15. [ ] Error notifications appear when API fails

---

## Files to Generate

Generate ALL files with COMPLETE, WORKING code. Do not use placeholders or "// TODO" comments. Every file must be production-ready.

### Package Files
1. `package.json` - All dependencies with correct versions
2. `angular.json` - Angular CLI configuration
3. `tsconfig.json` - TypeScript configuration
4. `tsconfig.app.json` - App-specific TypeScript config

### Source Files
5. `src/main.ts` - Bootstrap with provideHttpClient, provideAnimations
6. `src/index.html` - HTML with Material icons link
7. `src/styles.scss` - Global styles, Material theme, custom CSS

### App Configuration
8. `src/app/app.component.ts` - Root component with router-outlet
9. `src/app/app.component.scss` - Root component styles
10. `src/app/app.config.ts` - Application configuration
11. `src/app/app.routes.ts` - Route definitions

### Environment
12. `src/environments/environment.ts` - Development environment
13. `src/environments/environment.prod.ts` - Production environment

### Core Layer
14. `src/app/core/models/ticket.model.ts` - Ticket interfaces
15. `src/app/core/models/metrics.model.ts` - Metrics interfaces
16. `src/app/core/services/ticket.service.ts` - Ticket API service
17. `src/app/core/services/metrics.service.ts` - Metrics API service
18. `src/app/core/services/health.service.ts` - Health check service
19. `src/app/core/interceptors/error.interceptor.ts` - Error handler

### Feature Components
20. `src/app/features/ticket-submission/ticket-submission.component.ts`
21. `src/app/features/ticket-submission/ticket-form/ticket-form.component.ts`
22. `src/app/features/ticket-submission/ticket-result/ticket-result.component.ts`
23. `src/app/features/dashboard/dashboard.component.ts`
24. `src/app/features/dashboard/metrics-cards/metrics-cards.component.ts`
25. `src/app/features/dashboard/category-chart/category-chart.component.ts`
26. `src/app/features/history/history.component.ts`

### Shared Components
27. `src/app/shared/components/header/header.component.ts`
28. `src/app/shared/components/loading-spinner/loading-spinner.component.ts`
29. `src/app/shared/components/health-indicator/health-indicator.component.ts`

### Documentation & Scripts
30. `README.md` - Complete documentation
31. `start-e2e.sh` - E2E startup script
32. `stop-e2e.sh` - E2E stop script
33. `.gitignore` - Git ignore file

---

## Execution Instructions

1. Create a new directory called `customer-support-ui` as a sibling to the backend project
2. Run this prompt in that directory
3. Generate all 33 files with complete code
4. Run `npm install`
5. Run `chmod +x start-e2e.sh stop-e2e.sh`
6. Run `./start-e2e.sh` to start both backend and frontend
7. Run `./stop-e2e.sh` to stop both services when done

The application should be fully functional after these steps.

---

## Sample Test Queries

Use these queries to test the system:

### Technical Query
```
My application keeps crashing when I try to upload files larger than 10MB. I'm getting an error message that says "Request entity too large". I've tried clearing my cache and reinstalling the app but the issue persists.
```
Expected: Category=TECHNICAL, Priority varies, No escalation

### Billing Query
```
I was charged twice for my subscription this month. My credit card shows two charges of $29.99 on January 5th and January 6th. Please refund the duplicate charge.
```
Expected: Category=BILLING, Priority=medium/high, Possible escalation

### Escalation Trigger
```
This is absolutely unacceptable! I've been trying to get help for THREE WEEKS and nobody has resolved my issue. If this isn't fixed TODAY, I'm going to contact my lawyer and file a formal complaint with consumer protection!
```
Expected: needs_escalation=true, Priority=high

### General Query
```
What are your business hours? I'd like to visit your office to discuss my account in person.
```
Expected: Category=GENERAL, Priority=low, No escalation
