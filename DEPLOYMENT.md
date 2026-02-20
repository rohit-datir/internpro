# Deployment Guide

This guide explains how to build and deploy the Screen Share Test App to production.

## Building for Production

### Step 1: Install Dependencies (if not done)
```bash
npm install
```

### Step 2: Build the App
```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### Step 3: Test Production Build Locally (Optional)
```bash
npm run preview
```

This serves the production build locally for testing.

## Deployment Options

### Option 1: Vercel (Recommended - Free)

1. **Connect GitHub:**
   - Push your code to GitHub
   - Go to https://vercel.com/new
   - Import your repository

2. **Configure:**
   - Framework: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`

3. **Deploy:**
   - Vercel automatically deploys on each git push

### Option 2: Netlify (Free)

1. **Connect GitHub:**
   - Push your code to GitHub
   - Go to https://app.netlify.com/start
   - Choose "Connect to Git"
   - Select your repository

2. **Configure:**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: 18 (or higher)

3. **Deploy:**
   - Netlify builds and deploys automatically

### Option 3: GitHub Pages (Free)

1. **Update vite.config.js:**
   ```javascript
   export default defineConfig({
     base: '/screen-share-test/',  // Replace with your repo name
     plugins: [react()],
     server: {
       port: 5173,
       host: true
     }
   })
   ```

2. **Add deploy script to package.json:**
   ```json
   {
     "scripts": {
       "deploy": "npm run build && gh-pages -d dist"
     }
   }
   ```

3. **Install gh-pages:**
   ```bash
   npm install --save-dev gh-pages
   ```

4. **Deploy:**
   ```bash
   npm run deploy
   ```

### Option 4: AWS S3 + CloudFront

1. **Build the app:**
   ```bash
   npm run build
   ```

2. **Create S3 bucket:**
   - Upload contents of `dist/` folder to S3
   - Configure bucket for static website hosting

3. **Setup CloudFront:**
   - Create distribution pointing to S3 bucket
   - Use S3 bucket as origin
   - Wait for distribution to be active

4. **Configure domain (optional):**
   - Update Route53 DNS records
   - Point to CloudFront distribution

### Option 5: Docker (Self-hosted)

1. **Create Dockerfile:**
   ```dockerfile
   FROM node:18-alpine AS builder
   WORKDIR /app
   COPY package*.json ./
   RUN npm install
   COPY . .
   RUN npm run build

   FROM nginx:alpine
   COPY --from=builder /app/dist /usr/share/nginx/html
   EXPOSE 80
   CMD ["nginx", "-g", "daemon off;"]
   ```

2. **Build Docker image:**
   ```bash
   docker build -t screen-share-app .
   ```

3. **Run container:**
   ```bash
   docker run -p 80:80 screen-share-app
   ```

## Important Requirements for Screen Sharing

### HTTPS Required
- Screen sharing API (`getDisplayMedia`) requires **HTTPS** in production
- HTTP only works on `localhost` for development
- All deployment options above provide HTTPS by default

### Cross-Origin Considerations
- App works within same origin
- No CORS issues with screen sharing API
- Verification happens at browser/OS level

### Browser Compatibility
- Works on: Chrome, Edge, Firefox, Opera
- Does NOT work on: Safari, IE
- Test in target browsers before launching

## Environment Variables

This app doesn't require environment variables. All screen sharing happens client-side.

## Pre-Deployment Checklist

- [ ] Run `npm run build` successfully
- [ ] No build errors or warnings
- [ ] Test with `npm run preview`
- [ ] Verify in multiple browsers (Chrome, Edge, Firefox)
- [ ] Check mobile responsiveness
- [ ] Test screen sharing functionality
- [ ] Verify error states work
- [ ] Check console for any errors
- [ ] Update README if needed
- [ ] Commit final changes to git

## Performance Optimization

### Already Optimized
- ✓ Vite builds with code splitting
- ✓ CSS is minified and bundled
- ✓ JavaScript is minified and transpiled
- ✓ Assets are hashed for cache busting
- ✓ Tree-shaking removes unused code

### Further Optimization (Optional)
- Compress images if added
- Use CDN for static assets
- Enable gzip compression on server
- Configure caching headers

## Monitoring & Debugging

### Check Deployment Status
- **Vercel**: Dashboard shows build logs
- **Netlify**: Deploys tab shows build logs
- **GitHub Pages**: GitHub Actions shows workflow
- **AWS**: CloudWatch logs for CloudFront

### Debug Issues
1. Check browser console (F12)
2. Look for `[v0]` prefixed console logs
3. Verify HTTPS is being used
4. Test screen sharing in system settings
5. Try different browser
6. Clear browser cache and reload

## Rollback & Updates

### Vercel/Netlify
- Previous deployments are saved
- Click "Rollback" to revert to previous version
- New commits automatically trigger redeploy

### GitHub Pages
- Previous builds are in git history
- Use `git revert` if needed
- Push changes to trigger new build

### Manual Deployments
- Keep backup of previous dist folder
- Re-upload backup if needed
- Consider using version control for releases

## Security Considerations

✓ **Already Secure:**
- No server connection needed
- No data transmission
- No API keys or secrets
- Client-side only processing
- Permission-based access

⚠️ **Best Practices:**
- Monitor access logs
- Keep dependencies updated
- Run `npm audit` regularly
- Use HTTPS only
- Consider Content Security Policy (CSP)

## Cost Estimation

| Platform | Cost | Notes |
|----------|------|-------|
| Vercel | Free | 100GB bandwidth/month |
| Netlify | Free | Limited to shared build minutes |
| GitHub Pages | Free | Included with GitHub |
| AWS S3 + CloudFront | ~$1/month | Very low traffic costs |
| Docker Self-hosted | Variable | Depends on hosting |

## Support & Troubleshooting

### App works locally but not deployed?
- Ensure HTTPS is enabled
- Check console for errors
- Verify build output in `dist/` folder
- Test in same browser that works locally

### Screen sharing not working?
- Verify HTTPS connection
- Check browser permissions
- Try different browser
- Check OS screen sharing settings

### Build fails?
- Check Node.js version (18+)
- Delete `node_modules` and reinstall
- Check for typos in code
- Review build error messages

For more help, see README.md and IMPLEMENTATION.md
