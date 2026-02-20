# Quick Reference Card

## Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev
# App opens at http://localhost:5173

# Build for production
npm run build

# Preview production build
npm run preview

# Check code quality
npm run lint
```

## Project Info

| Item | Value |
|------|-------|
| Framework | React 18 |
| Build Tool | Vite 5 |
| Language | JavaScript |
| Styling | Tailwind CSS |
| Routing | React Router v6 |
| Entry Point | http://localhost:5173 |
| Source Code | src/ folder |
| Build Output | dist/ folder |
| Config | vite.config.js |

## File Locations

```
src/components/
  ├─ Button.jsx              Reusable button
  ├─ HomePage.jsx            Home page
  ├─ ScreenTestPage.jsx      Screen test page
  └─ VideoPreview.jsx        Video display

src/hooks/
  └─ useScreenShare.js       Screen sharing logic

src/
  ├─ App.jsx                 Main app
  ├─ index.jsx               Entry point
  └─ index.css               Global styles
```

## Key Hooks & Components

### useScreenShare Hook
```javascript
const {
  stream,              // MediaStream
  error,               // Error message
  state,               // idle|requesting|active|stopped|error
  resolution,          // { width, height }
  startScreenShare(),  // Request screen
  stopScreenShare(),   // Stop stream
  reset()              // Reset state
} = useScreenShare()
```

### HomePage Component
```jsx
<HomePage />
// - Browser support check
// - Start button (if supported)
```

### ScreenTestPage Component
```jsx
<ScreenTestPage />
// - Auto-requests screen
// - Shows preview
// - Displays errors
// - Retry functionality
```

### VideoPreview Component
```jsx
<VideoPreview stream={stream} resolution={resolution} />
// - Live video display
// - Metadata panel
// - Resolution info
```

### Button Component
```jsx
<Button 
  onClick={handler}
  variant="primary"    // primary|secondary|danger|outline
  loading={false}
  disabled={false}
>
  Click me
</Button>
```

## Routes

| Path | Component | Purpose |
|------|-----------|---------|
| `/` | HomePage | Support check & start |
| `/screen-test` | ScreenTestPage | Main test interface |
| `*` | HomePage | Fallback redirect |

## States in useScreenShare

| State | Meaning | UI Shows |
|-------|---------|----------|
| `idle` | Ready to start | Loading spinner |
| `requesting` | Waiting for permission | Loading spinner |
| `active` | Stream is live | Video preview |
| `stopped` | Stream ended | Stopped message |
| `error` | Error occurred | Error message |

## Error Types

| Error | Cause | Solution |
|-------|-------|----------|
| User cancelled permission | Closed dialog | Click Retry |
| Permission denied | OS/browser blocked | Check OS settings |
| Browser unsupported | API not available | Use Chrome/Edge/Firefox |
| No display sources | No displays found | Check hardware |
| Unknown error occurred | Unexpected issue | Try again or restart |

## getDisplayMedia Config

```javascript
{
  video: { frameRate: { ideal: 30 } },  // 30 FPS ideal
  audio: false                           // No audio
}
```

## Browser Support

### ✓ Supported
- Chrome 72+
- Edge 79+
- Firefox 66+
- Opera 60+

### ✗ Not Supported
- Safari
- Internet Explorer
- Older versions

## Common Tasks

### Run the app locally
```bash
npm install
npm run dev
```

### Build for production
```bash
npm run build
npm run preview  # Test before deploy
```

### Add a new component
1. Create file in `src/components/`
2. Export component
3. Import in App.jsx or parent

### Fix styling issues
1. Check class names are correct
2. Restart dev server
3. Hard refresh browser (Ctrl+Shift+R)

### Debug screen sharing
1. Open DevTools (F12)
2. Go to Console tab
3. Look for `[v0]` prefixed logs
4. Check error messages

## Deployment

### Quick Deploy to Vercel
```bash
git push                 # Push to GitHub
# Vercel auto-deploys
```

### Quick Deploy to Netlify
```bash
npm run build
# Drag & drop dist folder to Netlify
```

### Local Docker
```bash
docker build -t app .
docker run -p 80:80 app
```

See DEPLOYMENT.md for detailed options.

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 5173 in use | `npm run dev -- --port 5174` |
| App blank | Hard refresh: Ctrl+Shift+R |
| No stream shows | Check browser permissions |
| Permission denied | Check OS settings |
| Build fails | `rm -rf node_modules && npm install` |

## Important URLs

- **Local dev:** http://localhost:5173
- **MDN getDisplayMedia:** https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getDisplayMedia
- **React Router:** https://reactrouter.com
- **Vite Docs:** https://vitejs.dev
- **Tailwind Docs:** https://tailwindcss.com

## Key Concepts

### getDisplayMedia API
Native browser API for requesting screen capture. Returns MediaStream with video/audio tracks.

### MediaStream
Object containing media tracks (video/audio). Can be used with `<video>` element.

### Track Lifecycle
- Start: User grants permission
- Monitor: Listen for `onended` event
- Stop: Call `track.stop()`
- Cleanup: Remove listeners and references

### React Router v6
Modern routing with hooks:
- `<BrowserRouter>` - Wrapper
- `<Routes>` - Define routes
- `<Route>` - Individual route
- `useNavigate()` - Programmatic navigation

### Tailwind CSS
Utility-first CSS framework. Classes like:
- `bg-blue-600` - Background color
- `text-white` - Text color
- `px-4 py-2` - Padding
- `rounded-lg` - Border radius
- `flex items-center` - Flexbox layout

## Media Types

### Supported Media
- Screen (entire display)
- Window (single window)
- Tab (browser tab)
- System audio (optional)

### Not Supported
- Device camera (use getUserMedia)
- Microphone only (use getUserMedia)
- Specific application window (limited)

## Performance Notes

- ✓ Dev: ~300 MB (with node_modules)
- ✓ Build: ~150 KB (production)
- ✓ Gzipped: ~50 KB (deployed)
- ✓ Load time: < 1s
- ✓ Stream: Real-time video (30 FPS)

## Security Notes

- ✓ HTTPS required in production
- ✓ No server communication
- ✓ No data storage
- ✓ Permission-based
- ✓ User controlled

## File Extensions

| Ext | Use |
|-----|-----|
| .jsx | React components |
| .js | JavaScript files |
| .css | Stylesheets |
| .json | Configuration |
| .md | Documentation |
| .html | HTML entry |

## Key Directories

| Dir | Contains |
|-----|----------|
| `src/` | Source code |
| `src/components/` | React components |
| `src/hooks/` | Custom hooks |
| `dist/` | Production build |
| `node_modules/` | Dependencies |
| `public/` | Static assets |

## Debug Console Logs

Look for `[v0]` prefixed messages:
```
[v0] Starting screen share request
[v0] Screen share started successfully
[v0] Track ended unexpectedly
[v0] Stopping screen share
[v0] Resolution: 1920 x 1080
```

## API Reference

### useScreenShare()
```javascript
const screen = useScreenShare()
// screen.stream           - MediaStream
// screen.error            - Error string
// screen.state            - State string
// screen.resolution       - { width, height }
// screen.startScreenShare() - Async function
// screen.stopScreenShare() - Function
// screen.reset()          - Function
```

### getDisplayMedia()
```javascript
const stream = await navigator.mediaDevices.getDisplayMedia({
  video: { frameRate: { ideal: 30 } },
  audio: false
})
```

## Version Info

| Package | Version |
|---------|---------|
| React | 18.2.0 |
| React DOM | 18.2.0 |
| React Router | 6.20.0 |
| Vite | 5.0.8 |
| Tailwind | 3.3.6 |

## Checklists

### Development Setup
- [ ] Run `npm install`
- [ ] Run `npm run dev`
- [ ] App loads at localhost:5173
- [ ] No console errors

### Testing
- [ ] Browser support check works
- [ ] Screen selection works
- [ ] Video preview shows
- [ ] Resolution displays
- [ ] Error handling works
- [ ] Retry works
- [ ] Back button works

### Production
- [ ] Run `npm run build`
- [ ] Test with `npm run preview`
- [ ] No build errors
- [ ] Deploy to chosen platform
- [ ] Test on deployed URL
- [ ] Verify HTTPS enabled

---

**For more info:**
- README.md - Full documentation
- QUICKSTART.md - Getting started
- IMPLEMENTATION.md - Technical details
- TROUBLESHOOTING.md - Common issues
- FILE_STRUCTURE.md - Directory layout
