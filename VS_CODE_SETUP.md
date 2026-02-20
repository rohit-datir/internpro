# Running the Project in VS Code

## Step-by-Step Setup Guide

### Step 1: Download the Project
1. Click the **three dots** in the top-right corner of the v0 interface
2. Select **"Download ZIP"**
3. Extract the ZIP file to a folder on your computer
   - Example: `C:\Users\YourName\Documents\screen-sharing-app` (Windows)
   - Example: `/Users/YourName/Documents/screen-sharing-app` (Mac)
   - Example: `/home/username/Documents/screen-sharing-app` (Linux)

### Step 2: Open in VS Code
**Option A: From VS Code**
1. Open VS Code
2. Click **File** → **Open Folder**
3. Navigate to your extracted project folder
4. Select the folder and click **Open**

**Option B: From Command Line**
```bash
# Navigate to your project folder
cd path/to/screen-sharing-app

# Open in VS Code
code .
```

### Step 3: Open Terminal in VS Code
1. Press **Ctrl + `** (backtick) on Windows/Linux
2. Press **Cmd + `** on Mac
3. Or go to **Terminal** → **New Terminal** from the menu

You should now see a terminal at the bottom of VS Code.

### Step 4: Install Dependencies
In the VS Code terminal, type:

```bash
npm install
```

This will download and install all required packages. Wait for it to complete (1-3 minutes).

### Step 5: Start Development Server
Once installation is complete, run:

```bash
npm run dev
```

You should see output like:
```
VITE v5.0.0  ready in XXX ms

➜  Local:   http://localhost:5173/
➜  press h + enter to show help
```

### Step 6: Open in Browser
1. Click the link **http://localhost:5173/** in the terminal
2. Or manually type it in your browser address bar
3. The app should open automatically

---

## Project Structure in VS Code

When you open the project in VS Code, you'll see:

```
screen-sharing-app/
├── src/
│   ├── components/
│   │   ├── HomePage.jsx
│   │   ├── ScreenTestPage.jsx
│   │   ├── VideoPreview.jsx
│   │   └── Button.jsx
│   ├── hooks/
│   │   └── useScreenShare.js
│   ├── index.css
│   ├── App.jsx
│   └── index.jsx
├── index.html
├── vite.config.js
├── tailwind.config.js
├── package.json
└── [documentation files]
```

---

## Common Terminal Commands

### Install Dependencies
```bash
npm install
```

### Start Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Stop the Server
Press **Ctrl + C** in the terminal

---

## Troubleshooting

### Port 5173 Already in Use
If you see an error that port 5173 is already in use:

```bash
# Kill the process using port 5173
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5173
kill -9 <PID>

# Then run again
npm run dev
```

Or modify `vite.config.js` to use a different port:
```javascript
export default {
  server: {
    port: 3000  // Change to any available port
  }
}
```

### npm install Fails
```bash
# Clear npm cache
npm cache clean --force

# Try installing again
npm install
```

### Module Not Found Errors
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## VS Code Extensions (Optional but Recommended)

Install these extensions for better development experience:

1. **ES7+ React/Redux/React-Native snippets**
   - ID: dsznajder.es7-react-js-snippets
   - Provides quick snippets for React code

2. **Tailwind CSS IntelliSense**
   - ID: bradlc.vscode-tailwindcss
   - Autocomplete for Tailwind classes

3. **Prettier - Code formatter**
   - ID: esbenp.prettier-vscode
   - Auto-formats your code

4. **Thunder Client** (or Postman)
   - For testing API calls if you extend the project

**How to Install Extensions:**
1. Click the Extensions icon (square icon on left sidebar)
2. Search for the extension name
3. Click Install

---

## Running with Hot Module Replacement (HMR)

The development server automatically reloads when you save changes:

1. Make changes to any file
2. Save the file (Ctrl+S / Cmd+S)
3. The browser automatically refreshes
4. Your changes appear instantly

No need to manually restart!

---

## How to Use the App

### Home Page (First Screen)
- Click **"Test Browser Support"**
- App detects if your browser supports screen sharing
- See compatibility status

### Screen Share Test Page
- Click **"Start Screen Share"**
- Grant permission when system dialog appears
- Select what to share (screen, window, or tab)
- Watch the live preview of your screen/window
- Click **"Stop Screen Share"** to stop

---

## Accessing from Other Devices

To access the app from another device on your network:

1. Find your computer's IP address:
   ```bash
   # Windows: In terminal
   ipconfig

   # Mac/Linux: In terminal
   ifstream -I inet
   ```

2. Use that IP instead of localhost:
   ```
   http://192.168.1.100:5173
   ```

---

## Debugging in VS Code

### VS Code Debugger
1. Press **Ctrl+Shift+D** (or click Debug icon on left)
2. Click **Create a launch.json file**
3. Select **Chrome** as the environment
4. Press **F5** to start debugging

### Console Output
- Open **Terminal** in VS Code (Ctrl + `)
- Look for `[v0]` prefixed messages for debugging

### Browser DevTools
1. Right-click on the page
2. Select **Inspect** or **Inspect Element**
3. Go to **Console** tab to see logs

---

## Next Steps

After running the app:

1. **Test the Features:**
   - Check browser compatibility
   - Test screen sharing
   - Try different error scenarios

2. **Explore the Code:**
   - Open `src/hooks/useScreenShare.js` to understand the logic
   - Check `src/components/ScreenTestPage.jsx` for the UI

3. **Make Modifications:**
   - Edit any file in the `src/` folder
   - Changes save automatically with HMR

4. **Deploy When Ready:**
   - See `DEPLOYMENT.md` for deployment instructions
   - Build with `npm run build`

---

## Getting Help

If you encounter issues:

1. Check **TROUBLESHOOTING.md** in the project root
2. Check the **QUICKSTART.md** for common setups
3. Review browser console (F12) for error messages
4. Make sure all dependencies installed: `npm list`

Happy coding!
