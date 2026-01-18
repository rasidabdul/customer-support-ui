# Customer Support AI - Angular Frontend

A modern Angular 17+ frontend application for the Customer Support Ticket Management Multi-Agent AI System.

## Project Overview

This application provides a user-friendly interface for:
- Submitting support tickets that are processed by an AI-powered multi-agent system
- Viewing ticket processing results with category classification, priority assignment, and escalation status
- Monitoring system metrics and performance through an interactive dashboard
- Reviewing ticket history with full conversation timelines

### Features

- **Ticket Submission**: Submit support queries with optional email and ticket ID for follow-up
- **AI-Powered Processing**: Tickets are automatically categorized (TECHNICAL, BILLING, GENERAL), prioritized, and routed
- **Real-time Health Monitoring**: Visual indicator shows API connection status
- **Metrics Dashboard**: View total tickets, automation rate, response times, and category distribution
- **Ticket History**: Browse previously submitted tickets with full details
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Prerequisites

- Node.js 18+
- Angular CLI 17+
- Python 3.8+ (for backend)
- OpenAI API key (for backend AI processing)

## Quick Start

### Option 1: E2E Scripts

```bash
# Make the scripts executable
chmod +x start-e2e.sh stop-e2e.sh

# Run the E2E startup script
./start-e2e.sh

# When done, stop both services
./stop-e2e.sh
```

**start-e2e.sh** will:
1. Check if the backend is running and start it if needed
2. Install frontend dependencies if needed
3. Start the Angular development server
4. Open the application in your browser

**stop-e2e.sh** will:
1. Stop the Angular frontend on port 4200
2. Stop the FastAPI backend on port 8000
3. Clean up any remaining processes

### Option 2: Manual Setup

#### Backend Setup

```bash
# Navigate to backend directory
cd ../

# Create and activate virtual environment
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set your OpenAI API key
export OPENAI_API_KEY="your-api-key-here"

# Start the backend
python -m src.api.main
```

#### Frontend Setup

```bash
# Install dependencies
npm install

# Start development server
ng serve --open
```

The application will be available at `http://localhost:4200`

## Project Structure

```
customer-support-ui/
├── src/
│   ├── app/
│   │   ├── core/                    # Core functionality
│   │   │   ├── models/              # TypeScript interfaces
│   │   │   │   ├── ticket.model.ts  # Ticket-related models
│   │   │   │   └── metrics.model.ts # Metrics models
│   │   │   ├── services/            # API services
│   │   │   │   ├── ticket.service.ts
│   │   │   │   ├── metrics.service.ts
│   │   │   │   └── health.service.ts
│   │   │   └── interceptors/        # HTTP interceptors
│   │   │       └── error.interceptor.ts
│   │   ├── features/                # Feature modules
│   │   │   ├── ticket-submission/   # Ticket form and result
│   │   │   ├── dashboard/           # Metrics and charts
│   │   │   └── history/             # Ticket history
│   │   ├── shared/                  # Shared components
│   │   │   └── components/
│   │   │       ├── header/
│   │   │       ├── loading-spinner/
│   │   │       └── health-indicator/
│   │   ├── app.component.ts
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   ├── environments/
│   │   ├── environment.ts
│   │   └── environment.prod.ts
│   ├── styles.scss
│   └── index.html
├── angular.json
├── package.json
├── tsconfig.json
├── start-e2e.sh
└── stop-e2e.sh
```

## API Integration

The frontend connects to the FastAPI backend at `http://localhost:8000`.

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API info and version |
| GET | `/health` | Health check |
| POST | `/api/v1/tickets/process` | Process a support ticket |
| GET | `/api/v1/metrics` | Get system metrics |
| POST | `/api/v1/metrics/reset` | Reset metrics |

### Request/Response Examples

**Process Ticket Request:**
```json
{
  "customer_query": "My application keeps crashing...",
  "customer_email": "user@example.com",
  "ticket_id": "TKT-123"
}
```

**Process Ticket Response:**
```json
{
  "ticket_id": "TKT-ABC12345",
  "category": "TECHNICAL",
  "final_response": "AI-generated response...",
  "needs_escalation": false,
  "priority": "medium",
  "timestamp": "2025-01-15T10:30:00.000000",
  "conversation_history": [
    "[INTAKE] Customer reports...",
    "[CLASSIFIER] Category: TECHNICAL",
    "[TECHNICAL] Resolution provided"
  ]
}
```

## Development

### Running Tests

```bash
# Run unit tests
ng test

# Run tests with coverage
ng test --code-coverage
```

### Building for Production

```bash
# Production build
ng build --configuration production

# The build artifacts will be in dist/customer-support-ui
```

### Linting

```bash
ng lint
```

### Environment Configuration

Development environment (`src/environments/environment.ts`):
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8000',
  healthCheckInterval: 30000
};
```

For production, update `src/environments/environment.prod.ts` with your production API URL.

## Deployment

### Building for Production

```bash
npm run build:prod
```

### CORS Configuration

Ensure your backend allows requests from your frontend domain. In the FastAPI backend, CORS is configured to allow `http://localhost:4200` by default.

For production, update the CORS settings in the backend to include your production frontend URL.

### Serving the Build

The production build can be served using any static file server:

```bash
# Using http-server
npx http-server dist/customer-support-ui

# Using serve
npx serve dist/customer-support-ui
```

## GitHub Checkin Instructions

### Initialize Repository

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Customer Support AI Angular frontend"
```

### Push to GitHub

```bash
# Add remote repository
git remote add origin https://github.com/yourusername/customer-support-ui.git

# Push to main branch
git push -u origin main
```

## Technologies Used

- **Angular 17+**: Modern Angular with standalone components
- **Angular Material**: UI component library
- **@swimlane/ngx-charts**: Chart library for data visualization
- **RxJS**: Reactive programming
- **TypeScript**: Type-safe JavaScript
- **SCSS**: CSS preprocessor

## License

MIT
