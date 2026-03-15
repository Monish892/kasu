# G Pay Simulator - Desktop App

A React-based Google Pay simulator application built with Vite, TypeScript, and Tailwind CSS.

## Quick Start

### Option 1: Run with batch script (Easiest for Windows)

Simply double-click `run-app.bat` to start the application. It will open in your default browser at `http://localhost:8000`.

### Option 2: Run with npm

```bash
npm install          # Install dependencies (one-time only)
npm run serve        # Run the app at http://localhost:8000
```

### Option 3: Development mode with hot reload

```bash
npm install          # Install dependencies (one-time only)
npm run dev          # Dev server at http://localhost:5173
```

## Project Structure

```
g-pay-simu/
├── src/                    # Source code
│   ├── components/        # React components
│   ├── pages/            # Page components
│   ├── App.tsx           # Main app component
│   └── ...
├── dist/                  # Production build (ready to deploy)
├── public/                # Static assets
├── package.json          # Project configuration
├── run-app.bat          # Windows launcher script
└── vite.config.ts       # Vite configuration
```

## Available Commands

| Command              | Description                                                      |
| -------------------- | ---------------------------------------------------------------- |
| `npm run dev`        | Start development server with hot reload (http://localhost:5173) |
| `npm run build`      | Build for production (creates `dist/` folder)                    |
| `npm run serve`      | Serve the production build locally                               |
| `npm run preview`    | Preview production build                                         |
| `npm run lint`       | Run ESLint                                                       |
| `npm run test`       | Run tests                                                        |
| `npm run test:watch` | Run tests in watch mode                                          |

## Features

- ✅ Google Pay simulator interface
- ✅ QR code scanning
- ✅ Payment processing UI
- ✅ Responsive design
- ✅ Built-in UI components from shadcn/ui
- ✅ TypeScript support
- ✅ Tailwind CSS styling

## System Requirements

- Node.js 18+ (download from https://nodejs.org)
- npm 9+ (included with Node.js)
- Modern web browser

## Deployment

The production-ready files are in the `dist/` folder. You can:

1. **Host on any web server** - Copy the contents of `dist/` to any static hosting service
2. **Deploy to Vercel** - `npm install -g vercel && vercel`
3. **Deploy to Netlify** - Connect your git repo or upload the `dist/` folder
4. **Run locally** - Use `npm run serve`

## Troubleshooting

### Port already in use

If you get "Port 8000 already in use" error:

- Edit `run-app.bat` and change `8000` to another port (e.g., `8001`)
- Or run: `npm run serve` and manually change the port in the command

### Node.js not found

- Download and install Node.js from https://nodejs.org
- Restart your terminal/command prompt
- Run `node --version` to verify installation

### Dependencies not installing

```bash
npm cache clean --force
npm install
```

## Development

To modify the app:

1. Edit files in the `src/` folder
2. Run `npm run dev` to see changes in real-time
3. When ready, run `npm run build` to create production build

## License

Private project - All rights reserved
