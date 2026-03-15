# G Pay Simulator - Mobile App Setup Guide

Your G Pay Simulator is now a **Progressive Web App (PWA)** - installable on any phone as a native-like app!

## ✅ What is a PWA?

A Progressive Web App is a web application that works like a native app on phones:

- ✅ Installable from any browser (Chrome, Safari, Edge, Firefox)
- ✅ Works offline with cached data
- ✅ Full-screen experience like a native app
- ✅ Push notifications ready
- ✅ No app store needed
- ✅ Zero installation time

## 📱 How to Install on Mobile

### For Android Users (Recommended: Chrome, Edge, Opera)

1. **Open the app in your browser**
   - Go to: `https://your-domain.com` (deploy your app first)
   - Or on local network: `http://192.168.x.x:8000`

2. **Install the app**
   - Look for the **"Install app"** or **"Add to Home screen"** prompt at the top
   - Tap the banner or menu (⋮) → **"Install app"**
   - Or tap menu → **"Add to Home screen"**

3. **Done!**
   - App appears on your home screen
   - Opens full-screen like a native app

### For iPhone/iPad Users (Safari)

1. **Open in Safari browser**
   - Go to: `https://your-domain.com`
   - Or on local network: `http://192.168.x.x:8000`

2. **Add to Home Screen**
   - Tap the **Share button** (↗️)
   - Select **"Add to Home Screen"**
   - Name: "G Pay" or "GPay"
   - Tap **"Add"**

3. **Done!**
   - App now on home screen
   - Opens full-screen experience

## 🌐 How to Deploy (Make it Public)

You need to host your app online first. Choose one:

### Option 1: **Vercel** (Easiest - Recommended)

```bash
npm install -g vercel
vercel
```

Your app gets a public URL instantly!

### Option 2: **Netlify**

1. Drag & drop your `dist/` folder to [netlify.com](https://netlify.com)
2. Get a free public URL

### Option 3: **GitHub Pages**

```bash
# Configure for GitHub Pages
npm run build
# Push to gh-pages branch
```

### Option 4: **Your Own Server**

```bash
# Copy dist/ folder to your web server
scp -r dist/* user@your-server.com:/var/www/gpay/
```

## 🔧 Testing Locally on Mobile

### On Same WiFi Network:

```bash
npm run serve
```

Then open: `http://192.168.x.x:8000` on your phone

### Using ngrok (Expose to internet):

```bash
npm install -g ngrok
npm run serve      # In one terminal
ngrok http 8000    # In another terminal
```

Opens URL like: `https://xxxx-ngrok.io`

## 📋 PWA Features Included

✅ **Offline Support** - Works without internet (cached pages)
✅ **Fast Loading** - Service worker caches assets
✅ **Installable** - "Add to Home Screen" works
✅ **Full Screen** - No browser bars when installed
✅ **App Icon** - Uses your favicon
✅ **Responsive** - Works on all screen sizes

## 📝 Configuration Files

Your PWA is configured via:

- **`public/manifest.json`** - App name, icons, display settings
- **`public/sw.js`** - Service worker for offline/caching
- **`index.html`** - PWA metadata tags

## 🚀 Next Steps

1. **Deploy to Vercel/Netlify** (free hosting)
2. **Test on your phone** (iOS and Android)
3. **Install from browser**
4. **Share the link** with others

## 🔍 Troubleshooting

### "Install app" button not showing?

- Use Chrome, Edge, or Opera (Android)
- App must be on HTTPS (except localhost)
- Check browser cache in settings

### App not working offline?

- Service worker needs HTTPS
- First visit caches the files
- Refresh page to trigger caching

### iOS/Safari not installing?

- Make sure you're using Safari (not Chrome)
- iOS requires HTTPS for PWA features
- Use "Add to Home Screen" from Share menu

## 📞 Support

For PWA issues:

- [PWA Documentation](https://web.dev/progressive-web-apps/)
- [Can I Use PWA](https://caniuse.com/mdn-html_manifest_web_app_manifest)
- [Service Worker Guide](https://developers.google.com/web/tools/workbox)

---

**Your G Pay app is ready for mobile! Deploy it and install on any phone today.** 📱
