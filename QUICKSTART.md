# Quick Start Guide

## Installation

```bash
# Install dependencies
npm install
# or
pnpm install
```

## Running the App

```bash
# Start development server
npm run dev
# or
pnpm dev
```

The app will open at `http://localhost:5173`

## Testing Screen Sharing

1. **Homepage** - You'll see the initial page with browser support check
2. **Start Test** - Click "Start Screen Test" button
3. **Select Display** - Choose what you want to share from the system dialog
4. **View Preview** - See live video stream with metadata
5. **Try Again** - Stop and retry screen sharing with the buttons

## Building for Production

```bash
npm run build
# or
pnpm build
```

Output will be in the `dist/` folder, ready to deploy.

## Project Features

✓ Real browser `getDisplayMedia()` API integration
✓ Comprehensive error handling
✓ Live stream metadata (resolution, FPS)
✓ Proper media track cleanup
✓ Responsive UI with Tailwind CSS
✓ React Router navigation

## File Structure

```
src/
├── components/
│   ├── Button.jsx          - Reusable button component
│   ├── HomePage.jsx        - Initial page with support check
│   ├── ScreenTestPage.jsx  - Screen sharing test interface
│   └── VideoPreview.jsx    - Video stream display
├── hooks/
│   └── useScreenShare.js   - Screen sharing logic hook
├── App.jsx                 - Main app with routing
├── index.jsx               - React entry point
└── index.css               - Global styles
```

## Browser Support

Works with: Chrome, Edge, Firefox, Opera
Does NOT work with: Safari, IE

## No External Dependencies for Screen Sharing

This app uses only:
- React 18+
- React Router v6
- Vite (build tool)
- Tailwind CSS (styling)
- Native Web APIs (screen capture)

No third-party screen sharing libraries used!

## Debugging

The app includes console logging with `[v0]` prefix. Open browser DevTools (F12) to see:
- Screen share state changes
- Error details
- Resolution info
- Track lifecycle events

## Common Issues

**Port 5173 already in use?**
```bash
npm run dev -- --port 5174
```

**Node modules not installing?**
Delete `node_modules` and `package-lock.json`, then reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

**App not loading?**
Clear browser cache (Ctrl+Shift+Delete) and refresh.

For more details, see `README.md`
