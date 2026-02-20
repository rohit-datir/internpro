# Screen Share Test App

A React + Vite application that demonstrates browser screen-sharing capabilities using the native Web API `getDisplayMedia()`. This app tests screen capture functionality with proper error handling, permission management, and media stream lifecycle control.

## Features

✓ **Browser Support Check** - Detects if the browser supports `getDisplayMedia` API
✓ **Screen Capture** - Request and display screen/window sharing
✓ **Live Preview** - Real-time video stream with metadata display
✓ **Resolution Tracking** - Shows actual captured resolution
✓ **Error Handling** - Comprehensive error messages for different failure scenarios
✓ **Permission Management** - Proper cleanup of media tracks and streams
✓ **Track Lifecycle** - Monitors stream end events and updates UI accordingly
✓ **Responsive Design** - Mobile-friendly interface with Tailwind CSS

## Project Structure

```
src/
├── components/
│   ├── Button.jsx          # Reusable button component with loading states
│   ├── HomePage.jsx        # Initial page with browser support check
│   ├── ScreenTestPage.jsx  # Screen sharing test page with state management
│   └── VideoPreview.jsx    # Video element with metadata display
├── hooks/
│   └── useScreenShare.js   # Custom hook for screen sharing logic
├── App.jsx                 # Main app component with routing
├── index.jsx               # React entry point
└── index.css               # Global styles with Tailwind
```

## Installation & Setup

### Prerequisites
- Node.js 16+ 
- npm, yarn, or pnpm

### Steps

1. **Install dependencies:**
   ```bash
   npm install
   # or
   pnpm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

3. **Open browser:**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

## How It Works

### 1. Browser Support Check (HomePage)
- On initial load, checks if `navigator.mediaDevices.getDisplayMedia` is available
- Shows appropriate message based on browser support
- Only enables "Start Screen Test" button if supported

### 2. Screen Sharing Request (ScreenTestPage)
- Automatically triggers `getDisplayMedia()` when page loads
- Shows system dialog for user to select display/window
- Disables button during request (shows loading spinner)

### 3. Stream Active State
- Displays live video preview in `<video>` element
- Shows metadata:
  - Stream status indicator
  - Actual capture resolution
  - Audio status (disabled)
  - Target frame rate
- Monitors track `ended` event for unexpected stream termination

### 4. Error Handling
Distinguishes between error types:
- **User cancelled permission** - User closed the system dialog
- **Permission denied** - OS/browser blocked access
- **Browser unsupported** - API not available
- **No display sources** - No displays to share
- **Unknown error** - Unexpected errors

### 5. Stream Lifecycle
- `startScreenShare()` - Initiates capture request
- `stopScreenShare()` - Releases all tracks and stops capture
- `reset()` - Clears state for retry
- Auto-cleanup on component unmount

## Technical Details

### useScreenShare Hook

**State Management:**
```javascript
{
  stream,        // MediaStream object
  error,         // Error message string
  state,         // 'idle' | 'requesting' | 'active' | 'stopped' | 'error'
  displayType,   // Display type info
  resolution,    // { width, height } from track settings
  startScreenShare(),  // Method to start capture
  stopScreenShare(),   // Method to stop capture
  reset()              // Method to reset state
}
```

**getDisplayMedia Configuration:**
```javascript
{
  video: { frameRate: { ideal: 30 } },  // 30 FPS ideal
  audio: false                           // No audio capture
}
```

### Track Lifecycle Management
- Monitors individual video and audio tracks
- Removes `ended` event listeners on cleanup
- Stops all tracks before releasing stream reference
- Prevents media track leaks through proper cleanup

### Error Mapping
```javascript
NotAllowedError → "Permission denied"
AbortError → "User cancelled permission"
NotFoundError → "No display sources available"
NotSupportedError → "Browser unsupported"
Other errors → "Unknown error occurred"
```

## Browser Compatibility

### Supported
- ✓ Google Chrome 72+
- ✓ Microsoft Edge 79+
- ✓ Firefox 66+
- ✓ Opera 60+

### Not Supported
- ✗ Safari
- ✗ Internet Explorer
- ✗ Older versions of other browsers

## Development Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## Privacy & Security

- **No Recording** - Screen content is never recorded or saved
- **No Transmission** - Content is not sent to any server
- **Local Only** - All processing happens in the browser
- **Permission Based** - Requires explicit user permission to capture screen
- **User Control** - User can stop sharing at any time

## Key Implementation Notes

1. **No Media Libraries** - Uses only native browser Web APIs
2. **No Backend** - Purely frontend, no server communication
3. **Real Media Streams** - Not mocking or simulating capture
4. **Proper Cleanup** - All tracks properly released to prevent leaks
5. **State Management** - Comprehensive error states with user feedback

## Troubleshooting

**"Browser unsupported" message:**
- Check your browser version
- Try Chrome, Edge, or Firefox instead
- Ensure HTTPS (required in some cases)

**Permission denied:**
- Check OS/browser screen sharing permissions
- Review security settings
- Try again with a fresh browser session

**"User cancelled permission":**
- The system dialog appeared but was dismissed
- Click "Retry Screen Test" to try again

**No stream appears:**
- Ensure your display/window is selected in the system dialog
- Check browser console for additional error details
- Verify hardware display output is working

## License

This project is open source and available for educational purposes.
