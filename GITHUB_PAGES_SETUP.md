# GitHub Pages Deployment Guide

This guide explains how to deploy the Juno Beach Museum Exhibit to GitHub Pages.

## Prerequisites

1. A GitHub repository (public or private)
2. Node.js and pnpm installed
3. Git configured on your machine

## Step 1: Build the Project for GitHub Pages

Run this command to build the project with the correct base path:

```bash
GITHUB_PAGES=true pnpm run build
```

This will:
- Build the React application
- Set the base path to `/juno-beach-exhibit/` (adjust the repository name if different)
- Output to `dist/public/` directory

## Step 2: Deploy to GitHub Pages

### Option A: Using GitHub Actions (Recommended)

Create a `.github/workflows/deploy.yml` file in your repository:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
    
    - name: Install pnpm
      uses: pnpm/action-setup@v2
      with:
        version: 10
    
    - name: Install dependencies
      run: pnpm install
    
    - name: Build for GitHub Pages
      run: GITHUB_PAGES=true pnpm run build
    
    - name: Deploy to GitHub Pages
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./dist/public
```

Then:
1. Push this file to your repository
2. Go to Settings → Pages
3. Set "Source" to "Deploy from a branch"
4. Select "gh-pages" branch and root folder
5. Save

The site will automatically deploy on every push to main.

### Option B: Manual Deployment

1. **Build the project:**
   ```bash
   GITHUB_PAGES=true pnpm run build
   ```

2. **Create or switch to gh-pages branch:**
   ```bash
   git checkout --orphan gh-pages
   git rm -rf .
   ```

3. **Copy built files:**
   ```bash
   git checkout main -- dist/public
   mv dist/public/* .
   rm -rf dist
   ```

4. **Commit and push:**
   ```bash
   git add .
   git commit -m "Deploy to GitHub Pages"
   git push origin gh-pages
   ```

5. **Configure GitHub Pages:**
   - Go to Settings → Pages
   - Set "Source" to "Deploy from a branch"
   - Select "gh-pages" branch and root folder
   - Save

## Step 3: Configure Repository Settings

1. Go to your repository on GitHub
2. Click Settings → Pages
3. Under "Build and deployment":
   - Source: Select "Deploy from a branch"
   - Branch: Select "gh-pages"
   - Folder: Select "/ (root)"
4. Click Save

## Step 4: Access Your Site

Your site will be available at:
```
https://yourusername.github.io/juno-beach-exhibit/
```

(Replace `yourusername` with your GitHub username and `juno-beach-exhibit` with your repository name)

## Troubleshooting

### Issue: Site shows README.md instead of the app

**Solution:** Make sure you:
1. Built with `GITHUB_PAGES=true pnpm run build`
2. Deployed the contents of `dist/public/` directory
3. Configured GitHub Pages to use the gh-pages branch

### Issue: Styling looks broken or assets not loading

**Solution:** The base path might be incorrect. Check:
1. The repository name matches the base path in vite.config.ts
2. All asset paths use relative URLs (not absolute)
3. Clear browser cache and hard refresh (Ctrl+Shift+R)

### Issue: Routes not working (404 errors)

**Solution:** GitHub Pages requires a 404.html redirect for client-side routing:

Create `client/public/404.html`:
```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <title>Juno Beach Museum Exhibit</title>
    <script>
      sessionStorage.redirect = location.href;
    </script>
    <meta http-equiv="refresh" content="0;url=/">
  </head>
  <body>
  </body>
</html>
```

Then add this to `client/src/main.tsx` before ReactDOM.render():
```typescript
(function(){
  let redirect = sessionStorage.redirect;
  delete sessionStorage.redirect;
  if (redirect && redirect != location.href) {
    history.replaceState(null, null, redirect);
  }
})();
```

## Updating Your Site

After making changes:

1. **If using GitHub Actions:**
   - Simply push to main branch
   - Actions will automatically build and deploy

2. **If using manual deployment:**
   - Run `GITHUB_PAGES=true pnpm run build`
   - Follow the manual deployment steps above

## Custom Domain (Optional)

To use a custom domain:

1. Add a `CNAME` file to the root of your gh-pages branch with your domain
2. Configure DNS records with your domain provider
3. Go to Settings → Pages and enter your custom domain
4. Enable "Enforce HTTPS"

## Environment Variables

If your site uses environment variables, add them to GitHub Actions secrets:

1. Go to Settings → Secrets and variables → Actions
2. Click "New repository secret"
3. Add your secrets
4. Reference them in the workflow file:
   ```yaml
   - name: Build for GitHub Pages
     env:
      YOUR_VAR: ${{ secrets.YOUR_VAR }}
     run: GITHUB_PAGES=true pnpm run build
   ```

## Support

For more information, see:
- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html#github-pages)
