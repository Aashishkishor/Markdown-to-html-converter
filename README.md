# Markdown to HTML Converter (MERN)

Type Markdown, get clean HTML. Built with React (Vite), Node + Express, and MongoDB (optional, for saved history).

## Features
- Headings (H1 to H3), bold, italic, inline code, links
- HTML Code and Live Preview tabs, Copy and Download buttons
- Upload a .md file
- Settings: remove emojis, add heading IDs, add `rel="noopener noreferrer"` to links
- Safe output: user HTML is escaped, only safe link types are allowed
- Save and reload history (needs MongoDB)

## Run it
Needs Node.js 18 or newer.

```bash
npm run setup          # installs everything (root, server, client)
cp server/.env.example server/.env
npm run dev            # starts server (port 5000) and client (port 5173)
```

Open http://localhost:5173

MongoDB is optional. To turn on "Save" and history, put your MongoDB Atlas connection string in `server/.env` as `MONGO_URI`.

## Test the converter
```bash
npm test
```

## Project structure
```
server/converter.js   the Markdown to HTML function (the main logic)
server/server.js      Express API: /api/convert, /api/history
server/models/        MongoDB model
client/src/App.jsx    the React screen
```

## Deploy
- Server: Render. Set `MONGO_URI` in environment settings.
- Client: Vercel or Netlify. Set `VITE_API_URL` to your Render server URL.
