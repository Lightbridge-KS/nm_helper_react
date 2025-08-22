# NM Helper - React + Tauri Version

A desktop application for Nuclear Medicine calculations, recreated from Flutter to React + Tauri.

## About

This is a cross-platform desktop app (macOS & Windows) that provides two essential calculators for Nuclear Medicine:

1. **Spine Height Loss Calculator**: Calculates vertebral height loss percentage and severity diagnosis
2. **Change Calculator**: Calculates percentage change and delta between two values

## Tech Stack

- **Tauri 2.0**: Native desktop wrapper with Rust backend
- **React 18**: UI framework with TypeScript
- **Material-UI v6**: Material Design components and theming
- **Vite**: Fast build tool and dev server

## Development

```bash
# Install dependencies
npm install

# Run in development mode
npm run tauri dev

# Build for production
npm run tauri build

# Web deployment
npm run build          # Build for web
make deploy-firebase   # Deploy to Firebase
```

## Architecture

```
src/
  components/           # React components
     SpineHeightCalculator.tsx
     ChangeCalculator.tsx
  contexts/            # React contexts
     ThemeContext.tsx
  utils/               # Business logic (ported from Dart)
     spineHeightCalculator.ts
     changeCalculator.ts
     statistics.ts
  App.tsx             # Main app with navigation
  main.tsx            # Entry point
```

## Features

- Material Design UI matching original Flutter app
- Light/Dark/System theme toggle
- Bottom navigation between calculators
- Input validation with error handling
- Copy results to clipboard
- Info dialogs with usage instructions
- Enter key support for calculations
- Responsive layout within 450500 window

## Calculation Logic

### Spine Height Loss
- Accepts single values or comma-separated values for mean calculation
- Calculates height loss percentage: `(normal - collapsed) / normal * 100`
- Provides severity diagnosis: less than mild, mild, moderate, severe

### Change Calculator
- Calculates percentage change: `(current - previous) / previous * 100`
- Shows delta (absolute difference)

## Window Configuration

- Size: 450500 pixels (matches original Flutter app)
- Minimum size: 400500 pixels
- Not maximizable, centered on screen
- Custom title: "NM Helper"

## Development Notes

- Business logic faithfully ported from original Dart implementation
- Uses TypeScript for type safety
- Material-UI components for consistent Material Design
- Clipboard API for copy functionality
- Context API for theme state management

## Testing

Both calculators tested and working correctly:
- Spine Height: 52 = 60% (severe) 
- Change: 810 = 25% change, delta 2 

## Build Output

**Desktop**: Production builds generate native executables for macOS (.app) and Windows (.exe) with proper app icons and metadata.

**Web**: Firebase hosting at `https://nm-helper-react.web.app` - fully responsive web version with identical functionality.

## Web Deployment

The app can be deployed as a web application without modifications:
- Pure React code with no Tauri API dependencies
- Firebase hosting configured with proper SPA routing
- Makefile includes `make deploy-firebase` for easy deployment
- Identical functionality between desktop and web versions