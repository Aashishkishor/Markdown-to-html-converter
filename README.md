# Markdown to HTML Converter (MERN)

Write Markdown on one side and get clean HTML on the other, with a live preview.

**Live demo:** https://markdown-to-html-converter-lac.vercel.app/

> The server runs on a free plan and sleeps when unused, so the first conversion may take about a minute.

## Features

- Converts headings (H1 to H3), bold, italic, inline code and links
- HTML Code view and Live Preview
- Copy the HTML or download it as a file
- Upload a `.md` file
- Settings to remove emojis, add heading IDs, and add `rel="noopener noreferrer"` to links
- Safer output: HTML typed by the user is escaped, and only safe link types are allowed
- Save and reload conversion history (needs MongoDB)

## Example

Input:

```markdown
# Hello World

**Welcome** to my website.

This is `JavaScript`.

[Google](https://google.com)
```

Output:

```html
<h1>Hello World</h1>
<p><strong>Welcome</strong> to my website.</p>
<p>This is <code>JavaScript</code>.</p>
<p><a href="https://google.com">Google</a></p>
```

The exact output can change slightly depending on the settings you select.

## Tech Stack

| Part | Technology |
|---|---|
| Frontend | React with Vite |
| Backend | Node.js with Express |
| Database | MongoDB with Mongoose (optional) |
| Hosting | Vercel (frontend), Render (backend) |

## How It Works

1. You type Markdown in the React app.
2. The app sends the text to the Express server.
3. A JavaScript function in `server/converter.js` turns it into HTML.
4. The app shows the HTML code and the preview.
5. When you click Save, the server stores the conversion in MongoDB, if it is connected.

## Run It on Your Computer

You need Node.js 18 or newer, and Git.

```bash
git clone https://github.com/Aashishkishor/Markdown-to-html-converter.git
cd Markdown-to-html-converter
npm run setup
```

Create the settings file.

Mac, Linux or Windows PowerShell:

```bash
cp server/.env.example server/.env
```

Windows Command Prompt:

```bat
copy server\.env.example server\.env
```

Start the app:

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## Turn On History (Optional)

Add your MongoDB connection string to `server/.env`:

```
MONGO_URI=your_connection_string
```

Restart the app after saving the file. Never upload your `.env` file to GitHub.

## Run the Tests

```bash
npm test
```

## Project Structure

```
server/converter.js   Markdown to HTML logic
server/server.js      Express API
server/models/        MongoDB model
client/src/App.jsx    Main React screen
```

## API

| Method | Route | Purpose |
|---|---|---|
| POST | `/api/convert` | Convert Markdown to HTML |
| POST | `/api/history` | Save a conversion |
| GET | `/api/history` | Get saved conversions |

## Deployment

**Backend on Render**

- Root Directory: `server`
- Build Command: `npm install`
- Start Command: `node server.js`
- Environment variable: `MONGO_URI` (only for history)

**Frontend on Vercel**

- Root Directory: `client`
- Framework Preset: Vite
- Environment variable: `VITE_API_URL`, set to your Render link without a `/` at the end

## Limitations

- Supports only the basic Markdown listed under Features
- There is no login, so saved history is visible to everyone using the app

## Author

**Aashish Kishor**
GitHub: [@Aashishkishor](https://github.com/Aashishkishor)
Live demo: https://markdown-to-html-converter-lac.vercel.app/
Source code: https://github.com/Aashishkishor/Markdown-to-html-converter
