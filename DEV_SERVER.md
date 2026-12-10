# Dev Server Instructions

This document explains how to start, stop, and use the Astro dev server for testing your site.

## Quick Reference

| Action | Command |
|--------|---------|
| Start dev server | `npm run dev` |
| Stop dev server | `Ctrl+C` (in the terminal running the server) |
| Build for production | `npm run build` |
| Preview build (not supported with Cloudflare adapter) | Use a static file server instead |

## Starting the Dev Server

1. Open a terminal in the project root (`/home/lalo/CODING/myStudio`)

2. Run:
   ```bash
   npm run dev
   ```

3. You should see output like:
   ```
   astro  v5.18.2 ready in 1394 ms

   ┃ Local    http://localhost:4321/
   ┃ Network  use --host to expose

   watching for file changes...
   ```

4. Open your browser and navigate to **http://localhost:4321**

## Stopping the Dev Server

- Press **`Ctrl+C`** in the terminal where the dev server is running
- If that doesn't work, press `Ctrl+C` twice
- To force kill all Astro processes:
  ```bash
  pkill -f "astro dev"
  ```

## What the Dev Server Does

- **Hot Module Replacement (HMR)**: Changes to your code automatically refresh the browser
- **No build step needed**: Files are compiled on-the-fly
- **Runs on port 4321** by default
- **Watches for file changes** and updates instantly

## Testing Your Site

### Visual Testing
1. Start the dev server: `npm run dev`
2. Open http://localhost:4321 in your browser
3. Make changes to your code — the browser will auto-refresh
4. Check different screen sizes (responsive design)
5. Inspect elements in DevTools (F12) to verify CSS tokens

### Checking Design Tokens
Open DevTools (F12) → Elements tab → Select an element → Computed styles:
- Background should be `rgb(10, 10, 10)` (deep black)
- Text should be `rgb(229, 229, 229)` (soft white)
- Fonts should be Fraunces (headings), Inter (body), JetBrains Mono (code)

### Testing Animations
- Reload the page to see fade-in/fade-up animations
- Check the "Animations" tab in DevTools
- Test with reduced motion: In DevTools → Rendering → Emulate CSS media feature `prefers-reduced-motion`

## Building for Production

When you're ready to deploy:

```bash
npm run build
```

This creates a `dist/` directory with optimized static files.

### Previewing the Build

The Cloudflare adapter doesn't support `npm run preview`. Instead, use a static file server:

```bash
# Option 1: Python (built-in)
cd dist && python3 -m http.server 4322

# Option 2: Node.js (if you have serve installed)
npx serve dist -l 4322
```

Then visit http://localhost:4322

Stop the preview server with `Ctrl+C`.

## Troubleshooting

### Port Already in Use
If port 4321 is busy:
```bash
# Find what's using the port
lsof -i :4321

# Or start on a different port
npm run dev -- --port 4322
```

### Dev Server Won't Start
1. Check if another instance is running: `ps aux | grep "astro dev"`
2. Kill it: `pkill -f "astro dev"`
3. Clear cache: `rm -rf node_modules/.vite`
4. Try again: `npm run dev`

### Changes Not Reflecting
1. Hard refresh the browser: `Ctrl+Shift+R` (or `Cmd+Shift+R` on Mac)
2. Clear browser cache
3. Restart the dev server

### Build Errors
1. Check the terminal output for specific error messages
2. Common issues:
   - Missing dependencies: `npm install`
   - Syntax errors in Astro/JS files
   - Invalid Tailwind classes (check `tailwind.config.js`)

## Development Workflow

1. **Start the dev server** in one terminal: `npm run dev`
2. **Keep it running** while you work
3. **Edit files** — changes appear instantly in the browser
4. **Test** in the browser at http://localhost:4321
5. **Stop the server** when done: `Ctrl+C`

## Next Steps

After completing Phase 1, you'll add components and pages. The dev server workflow remains the same — just keep it running while you build.

---

**Remember**: The dev server is your primary testing tool. Keep it running while you work, and use the browser DevTools to inspect and debug.
