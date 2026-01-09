# Conversation Dashboard

A modern, responsive dashboard for monitoring bot management conversations and performance metrics.

## Features

- **Real-time Metrics**: Track total conversations, active users, response times, and satisfaction rates
- **Interactive Charts**: Visualize conversation trends, top intents, and response time patterns
- **Bot Performance**: Monitor individual bot performance with detailed metrics
- **Responsive Design**: Optimized for desktop and mobile devices
- **Auto-refresh**: Automatically updates data every minute
- **Modern UI**: Built with React, TypeScript, and Recharts

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Fast build tool and dev server
- **Recharts** - Beautiful, customizable charts
- **Lucide React** - Modern icon library

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/          # React components
│   ├── Dashboard.tsx    # Main dashboard component
│   ├── MetricCard.tsx   # Metric display card
│   ├── ConversationTrendChart.tsx
│   ├── TopIntentsChart.tsx
│   ├── ResponseTimeChart.tsx
│   └── BotPerformanceTable.tsx
├── services/           # API services
│   └── api.ts          # Dashboard API service
├── types/              # TypeScript types
│   └── dashboard.ts    # Dashboard data types
├── App.tsx             # Root component
├── main.tsx            # Application entry point
└── index.css           # Global styles
```

## API Integration

The dashboard fetches data from:
```
https://agentpg.beta.rezolve.ai/console/botmanagement/dashboard
```

The application includes mock data for development and will fall back to mock data if the API is unavailable.

## Features

### Metrics Overview
- Total Conversations
- Active Users
- Average Response Time
- Satisfaction Rate

### Visualizations
- **Conversation Trends**: 7-day trend showing total conversations and resolved conversations
- **Top Intents**: Bar chart of the most common user intents
- **Response Time**: Line chart showing average response time by hour
- **Bot Performance**: Table with detailed bot metrics

## Development

The dashboard uses modern React patterns:
- Functional components with hooks
- TypeScript for type safety
- CSS variables for theming
- Responsive grid layouts
- Auto-refresh functionality

## License

MIT
