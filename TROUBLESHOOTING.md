# Troubleshooting Guide

## Common Issues & Solutions

### Installation Issues

#### Problem: `npm install` fails
**Symptoms:** Error messages during installation

**Solutions:**
1. Clear npm cache:
   ```bash
   npm cache clean --force
   ```

2. Delete lock files and reinstall:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. Check Node.js version (should be 16+):
   ```bash
   node --version
   ```

4. Update npm:
   ```bash
   npm install -g npm@latest
   ```

#### Problem: Port 5173 already in use
**Symptoms:** Error like "Port 5173 already in use"

**Solutions:**
1. Use a different port:
   ```bash
   npm run dev -- --port 5174
   ```

2. Kill process using port 5173:
   ```bash
   # macOS/Linux
   lsof -ti:5173 | xargs kill -9
   
   # Windows
   netstat -ano | findstr :5173
   taskkill /PID <PID> /F
   ```

---

## Application Runtime Issues

### Problem: "Browser unsupported" message

**Symptoms:** 
- See red message "Your browser does not support screen sharing"
- "Start Screen Test" button is disabled

**Causes:**
- Using Safari, Internet Explorer, or older browser
- getDisplayMedia API not available

**Solutions:**
1. Use a supported browser:
   - Google Chrome 72+
   - Microsoft Edge 79+
   - Firefox 66+
   - Opera 60+

2. Update your current browser
3. Use Chrome/Edge if possible for best compatibility

---

### Problem: Permission dialog doesn't appear

**Symptoms:**
- Click "Start Screen Test"
- Loading spinner shows but no system dialog

**Solutions:**
1. **Check browser permissions:**
   - Chrome: Settings → Privacy & Security → Site Settings → Screen capture
   - Edge: Settings → Privacy, search, and services → Site permissions → Screen capture
   - Firefox: about:preferences → Privacy & Security → Permissions

2. **Clear site permissions:**
   - Go to site settings in your browser
   - Find Screen Share Test App
   - Clear all permissions
   - Reload page and try again

3. **Try incognito/private mode:**
   ```
   Open in new incognito/private window
   This often bypasses permission caching
   ```

4. **Check if HTTPS is required:**
   - If on production, ensure HTTPS is enabled
   - Localhost works fine with HTTP

---

### Problem: "Permission denied" error

**Symptoms:**
- System dialog appeared
- Clicked to select screen
- Error message: "Permission denied"

**Causes:**
- OS blocked screen sharing request
- Browser security policy
- Third-party security software
- User doesn't have permission to share screen

**Solutions:**
1. **Check system settings:**
   - **macOS:** System Preferences → Security & Privacy → Screen Recording
   - **Windows:** Settings → Privacy & Security → Screen capture
   - **Linux:** May require special permissions

2. **Restart browser:**
   - Close all browser windows
   - Reopen and try again

3. **Disable security software temporarily:**
   - Antivirus
   - VPN
   - Proxy applications
   - Parental controls

4. **Try a different user account:**
   - Some permissions are user-specific
   - Try with an administrator account

---

### Problem: "User cancelled permission" error

**Symptoms:**
- Error message appears immediately
- System dialog never showed

**Causes:**
- Closed the system dialog by mistake
- Clicked "Cancel" instead of selecting display

**Solutions:**
1. Click "Retry Screen Test" button
2. Select a display/window this time
3. Allow permission when prompted

---

### Problem: Screen preview shows but no video

**Symptoms:**
- Video element appears (black rectangle)
- No screen content visible

**Causes:**
- Stream not properly connected to video element
- Video element not initialized
- Browser issue

**Solutions:**
1. **Refresh the page:**
   ```
   Ctrl/Cmd + Shift + R (hard refresh)
   ```

2. **Clear browser cache:**
   - Ctrl+Shift+Delete (Windows/Linux)
   - Cmd+Shift+Delete (macOS)
   - Select "All time"
   - Check "Cache"
   - Clear browsing data

3. **Try in incognito/private mode:**
   This often bypasses caching issues

4. **Try a different browser:**
   Use Chrome, Edge, or Firefox

---

### Problem: Resolution shows as "NaN" or incorrect

**Symptoms:**
- Resolution display shows undefined or wrong numbers
- "Resolution: NaN x NaN"

**Causes:**
- Browser API version differences
- Track settings not properly initialized
- Timing issue

**Solutions:**
1. **Retry screen test:**
   - Click "Stop Screen Share"
   - Click "Retry Screen Test"
   - Select screen again

2. **Refresh page:**
   - F5 or Ctrl+R
   - Try again

3. **Update browser:**
   - Some older versions have incomplete getSettings()
   - Update to latest version

---

### Problem: App crashes or freezes

**Symptoms:**
- Page becomes unresponsive
- Browser tab stops responding
- High CPU usage

**Causes:**
- Memory leak in media streams
- Infinite loop in useEffect
- Too many tracks not cleaned up

**Solutions:**
1. **Check browser console:**
   - Press F12 to open DevTools
   - Go to Console tab
   - Look for error messages
   - Look for `[v0]` prefixed logs

2. **Stop screen sharing:**
   - Click "Stop Screen Share" button
   - Click "Retry" or "Back to Home"

3. **Close and reopen tab:**
   - Close the application tab
   - Navigate to app again

4. **Report with console logs:**
   - Open Console in DevTools
   - Copy all `[v0]` messages
   - Include in bug report

---

## Development Issues

### Problem: Hot reload not working

**Symptoms:**
- File changes don't reflect in browser
- Page not updating after edits

**Causes:**
- Vite not watching files
- Browser caching
- Dev server crashed

**Solutions:**
1. **Restart dev server:**
   ```bash
   # Stop server: Ctrl+C
   # Restart:
   npm run dev
   ```

2. **Hard refresh browser:**
   - Ctrl+Shift+R or Cmd+Shift+R
   - Or clear cache and refresh

3. **Check file changes:**
   - Ensure file is saved
   - Check file format (should be .jsx or .js)
   - Check for syntax errors

---

### Problem: Console errors like "Cannot find module"

**Symptoms:**
- Build fails or app crashes
- Error like "Cannot find module './components/Button'"

**Causes:**
- Wrong file path
- File doesn't exist
- Typo in import statement

**Solutions:**
1. **Check import paths:**
   - Open file showing error
   - Verify all import paths exist
   - Check file names match exactly (case-sensitive)

2. **Check file location:**
   - Verify component exists in src/components/
   - Use relative paths: `./components/Button`

3. **Rebuild:**
   ```bash
   npm run build
   ```

---

### Problem: Tailwind CSS not applied

**Symptoms:**
- Styles look wrong
- Colors don't match design
- Spacing is off

**Causes:**
- Tailwind config not properly set
- PostCSS not processing
- Import missing

**Solutions:**
1. **Verify index.css import:**
   - Check App.jsx has: `import './index.css'`
   - Check index.css has Tailwind directives

2. **Restart dev server:**
   ```bash
   npm run dev
   ```

3. **Clear node_modules:**
   ```bash
   rm -rf node_modules
   npm install
   npm run dev
   ```

---

## Debugging Tips

### Enable Debug Logging

The app includes console logging with `[v0]` prefix. To see detailed logs:

1. Open DevTools: F12
2. Go to Console tab
3. Look for messages starting with `[v0]`
4. These show:
   - State changes
   - Error details
   - Resolution info
   - Track events

### Check Network in DevTools

1. Open DevTools: F12
2. Go to Network tab
3. Reload page
4. Check all requests complete (no 404s)
5. Look for failed requests

### Check Performance

1. DevTools → Performance tab
2. Click "Record"
3. Use app (request screen, stop, retry)
4. Click "Stop"
5. Look for bottlenecks or long tasks

### Monitor Memory

1. DevTools → Memory tab
2. Take heap snapshot
3. Request screen share
4. Take another snapshot
5. Compare - memory should not grow indefinitely

---

## Build Issues

### Problem: Build fails with errors

**Symptoms:**
- `npm run build` fails
- Error messages during build

**Solutions:**
1. **Check syntax errors:**
   ```bash
   npm run lint
   ```

2. **Try clean build:**
   ```bash
   rm -rf dist node_modules
   npm install
   npm run build
   ```

3. **Check Node version:**
   ```bash
   node --version  # Should be 16+
   ```

### Problem: Built app doesn't work

**Symptoms:**
- Build succeeds
- Preview shows blank page or errors

**Solutions:**
1. **Check preview:**
   ```bash
   npm run build
   npm run preview
   ```

2. **Check for console errors:**
   - Open DevTools in preview
   - Look for error messages

3. **Verify dist folder:**
   - Check `dist/index.html` exists
   - Check `dist/assets/` contains files
   - Try different browser

---

## Getting Help

### Before asking for help, check:

1. Browser support (Chrome, Edge, Firefox)
2. Permissions allowed at OS level
3. Try incognito/private mode
4. Clear browser cache
5. Check browser console (F12) for errors
6. Copy `[v0]` prefixed console messages

### When reporting issues, include:

1. Operating system and version
2. Browser name and version
3. Exact error message
4. Steps to reproduce
5. Console logs (with [v0] prefix)
6. Screenshot if applicable

### Useful Links:

- [getDisplayMedia API Docs](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getDisplayMedia)
- [React Router Troubleshooting](https://reactrouter.com/)
- [Vite Troubleshooting](https://vitejs.dev/guide/troubleshooting.html)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

---

## Still Having Issues?

1. Read README.md for general overview
2. Check IMPLEMENTATION.md for technical details
3. Review console logs with `[v0]` prefix
4. Try in different browser
5. Try in incognito/private mode
6. Restart dev server
7. Clear cache and reload

Remember: Most issues are related to permissions or browser compatibility. Screen sharing requires:
- HTTPS in production (HTTP on localhost is fine)
- Supported browser (Chrome, Edge, Firefox, Opera)
- User permission at OS and browser level
