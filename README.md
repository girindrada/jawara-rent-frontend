# Jawara Rent Frontend

A React + TypeScript single-page application for browsing and booking office.

## Project Overview

This frontend app is built with:

- React (Vite)
- TypeScript
- CSS modules / standard CSS
- Component-based architecture

## Installation

Clone repository:

```bash
git clone https://github.com/girindrada/jawara-rent-frontend.git
cd jawara-rent-frontend
```

Install dependencies:

```bash
npm install
```

Run in development:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Project structure

- `src/App.tsx`: app routing and layout
- `src/main.tsx`: app entrypoint
- `src/components`: reusable UI elements
- `src/pages`: route page implementations
- `src/types`: TypeScript types and validation
- `src/wrappers`: data fetch / state wrappers around UI pages

## 🔧 Notes

- Ensure backend API endpoints (for cities, offices, booking) are available and configured based on application expectations.
- Form validation typically lives in `src/types/validationBooking.ts`.
