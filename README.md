# Transmission Loss Tool

A modern React application for analyzing transmission loss in acoustic systems, built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Interactive Parameter Control**: Adjust pipe diameter, wall thickness, muffler length, material type, temperature, and pressure using sliders and inputs
- **Real-time Visualization**: Dynamic charts showing transmission loss vs frequency using Recharts
- **AI Chat Assistant**: Context-aware chatbot for optimization recommendations
- **Dark/Light Mode**: Toggle between themes with system preference detection
- **Responsive Design**: Optimized for both desktop and mobile devices
- **Modular Architecture**: Clean component structure for maintainability

## Getting Started

### Prerequisites

- Node.js (v16 or later)
- npm or yarn

### Installation

1. Extract the project files
2. Navigate to the project directory:
   ```bash
   cd transmission-loss-tool
   ```

3. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

4. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
transmission-loss-tool/
├── components/
│   ├── ui/                    # Reusable UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── select.tsx
│   │   └── slider.tsx
│   ├── layout/               # Layout components
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   └── Footer.tsx
│   ├── features/            # Feature-specific components
│   │   ├── ParameterInput.tsx
│   │   ├── GraphVisualization.tsx
│   │   └── ChatAssistant.tsx
│   └── TransmissionLossTool.tsx  # Main component
├── hooks/
│   └── useTransmissionLoss.ts    # Custom hook for state management
├── lib/
│   └── utils.ts                  # Utility functions
├── pages/
│   ├── _app.tsx                  # Next.js app wrapper
│   └── index.tsx                 # Home page
├── styles/
│   └── globals.css               # Global styles
├── types/
│   └── index.ts                  # TypeScript type definitions
└── README.md
```

## Technology Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI primitives
- **Charts**: Recharts
- **Icons**: Lucide React

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Component Architecture

The application is organized into modular components:

- **UI Components**: Reusable design system components
- **Layout Components**: Header, sidebar, and footer
- **Feature Components**: Business logic components
- **Custom Hooks**: State management and business logic
- **Types**: TypeScript interfaces and types

## License

© 2023 Engineering Analytics Inc.
