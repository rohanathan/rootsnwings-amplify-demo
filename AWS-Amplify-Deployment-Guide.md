# AWS Amplify Deployment Guide

## Project Overview
This document outlines the process of preparing a Next.js application for AWS Amplify deployment using manual zip upload method.

**Project**: rootsnwings-amplify-demo
**Backend**: AWS Lambda + API Gateway
**Frontend**: Next.js 15.4.6
**Deployment Method**: Manual zip upload to AWS Amplify

## Initial Setup
The project had:
- Next.js application with React 19.1.0
- Backend already deployed on AWS Lambda
- API Gateway URL: `https://keg5501013.execute-api.us-east-1.amazonaws.com/dev`
- Dependencies: axios for API calls

## Configuration Changes Made

### 1. Next.js Configuration (`next.config.mjs`)
Updated for static export compatibility:
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  }
};

export default nextConfig;
```

**Key settings:**
- `output: 'export'` - Enables static site generation
- `trailingSlash: true` - Ensures proper routing on static hosting
- `images: { unoptimized: true }` - Disables Next.js image optimization for static export

### 2. Package.json Scripts
Added export script:
```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "export": "next build"
  }
}
```

## API Integration
The application was already configured to use the deployed API Gateway:
```javascript
// In app/page.js
const API_BASE = "https://keg5501013.execute-api.us-east-1.amazonaws.com/dev"
```

No changes needed for API integration as the endpoints were properly configured.

## Build Process

### Build Command
```bash
npm run build
```

### Build Output
- Successfully compiled in 9.0s
- Generated static pages (5/5)
- Export completed successfully
- Output directory: `out/`
- Total bundle size: ~121 kB for main page

### Build Results
```
Route (app)                                 Size  First Load JS
┌ ○ /                                    21.3 kB         121 kB
└ ○ /_not-found                            989 B         101 kB
+ First Load JS shared by all            99.8 kB
```

## Deployment Package Creation

### Zip Creation Process
```bash
cd out
powershell "Compress-Archive -Path * -DestinationPath ../amplify-deployment.zip -Force"
```

### Package Contents
The `amplify-deployment.zip` contains:
- `index.html` - Main page
- `_next/` - Next.js static assets
- `404.html` - Error page
- Static assets (favicon, SVGs, etc.)

## AWS Amplify Deployment Steps

### 1. Amplify Console Setup
- Navigate to AWS Amplify Console
- Click "Create new app"
- Choose "Start a manual deployment"

### 2. App Configuration
- **App name**: app4185 (or your preferred name)
- **Branch name**: staging
- **Method**: Manual deployment

### 3. File Upload
- Upload `amplify-deployment.zip`
- Ensure you're uploading the contents of the build output (which we've prepared correctly)

### 4. Deployment Notes
- **Important**: The zip contains the contents of the `out` directory, not the directory itself
- This follows Amplify's requirement to zip the build output contents directly
- The static export configuration ensures compatibility with Amplify hosting

## Application Features
The deployed application includes:
- **Hero Section**: Landing page with title and description
- **Featured Mentors**: Dynamic content fetched from API Gateway
- **Workshops Section**: Class listings from backend
- **Responsive Design**: CSS styling for various screen sizes

## API Endpoints Used
- `GET /mentors?featured=true` - Fetch featured mentors
- `GET /classes?featured=true` - Fetch featured workshops

## Technical Considerations

### Static Export Benefits
- Faster loading times
- Better SEO
- Lower hosting costs
- CDN compatibility

### Limitations Addressed
- Image optimization disabled for static hosting
- No server-side rendering (converted to static generation)
- API calls happen client-side

## Troubleshooting Notes

### Build Warnings
- Warning about using `<img>` instead of Next.js `<Image />` component
- This is acceptable for static export deployment

### File Structure
```
amplify-deployment.zip
├── index.html
├── 404.html
├── _next/
│   ├── static/
│   └── ...
├── favicon.ico
└── other static assets
```

## Success Criteria
✅ Next.js configured for static export  
✅ Build completed successfully  
✅ API integration maintained  
✅ Deployment package created  
✅ Ready for Amplify upload  

## Deployment Verification
After deployment, verify:
1. Homepage loads correctly
2. API calls to Lambda/API Gateway work
3. Featured mentors and workshops display
4. Navigation and styling work properly

---

**Date**: August 12, 2025  
**Next.js Version**: 15.4.6  
**Deployment Method**: AWS Amplify Manual Zip Upload  
**API Backend**: AWS Lambda + API Gateway