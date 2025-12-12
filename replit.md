# Chief of Staff - Calendar & Goals Dashboard

## Overview
A React + TypeScript application that serves as a command center for managing weekly goals, calendar events, and AI-powered insights. Built with Vite and styled with Tailwind CSS.

## Project Architecture
- **Frontend Framework**: React 19 with TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS 4
- **UI Components**: Custom components with Lucide React icons
- **Charts**: Recharts for data visualization
- **Animations**: Motion (Framer Motion)

## Project Structure
```
/
├── src/
│   ├── components/       # React components
│   │   ├── CalendarView.tsx
│   │   ├── ChatPanel.tsx
│   │   ├── DocInsightsView.tsx
│   │   ├── DocReviewModal.tsx
│   │   ├── InsightsView.tsx
│   │   ├── MainLayout.tsx
│   │   └── Sidebar.tsx
│   ├── context/          # React context providers
│   │   └── AppContext.tsx
│   ├── data/             # Mock data
│   │   └── mockData.ts
│   ├── utils/            # Utility functions
│   │   └── cn.ts
│   ├── App.tsx           # Main App component
│   ├── index.css         # Global styles
│   ├── main.tsx          # Entry point
│   └── types.ts          # TypeScript types
├── index.html            # HTML template
├── vite.config.ts        # Vite configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Dependencies and scripts
```

## Running the Application
- **Development**: `npm run dev` - Runs on port 5000
- **Build**: `npm run build` - Creates production build in `dist/`
- **Preview**: `npm run preview` - Preview production build

## Environment Variables
- `GEMINI_API_KEY` - Optional: Google Gemini API key for AI features

## Recent Changes
- December 12, 2025: Initial import and Replit environment setup
  - Configured Vite to use port 5000 and allow all hosts
  - Set up deployment configuration for static hosting
