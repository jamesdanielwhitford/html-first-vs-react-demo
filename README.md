# HTML-First vs React Demo

Demo code for the article [HTML-First vs React/Next.js: When You Don't Need a JavaScript Framework](https://simpletechguides.com).

The same contact form (email + message, AJAX submit, status feedback) built two ways:

## html-first/

Plain HTML + vanilla JS `fetch`. No build step, no dependencies.

```
node html-first/server.js
# open http://localhost:3003
```

JS sent to browser: ~200 bytes (inline script block).

## react-version/

Same form as a React component (Vite + React 18).

```
# start the shared API server first
node api-server.js

# then start the React dev server
cd react-version
npm install
npm run dev
# open http://localhost:3002
```

JS bundle size: **60.7 kB gzip** (React runtime + component).

## Key point

Both forms do exactly the same thing. The React version pays ~60 KB in JS runtime overhead. That overhead is worth it when the form is one of many interactive components sharing state. For a standalone contact form, it isn't.
