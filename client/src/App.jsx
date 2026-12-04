import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

// In production, set VITE_API_URL to your deployed server URL.
axios.defaults.baseURL = import.meta.env.VITE_API_URL || "";

const SAMPLE =
  "# Hello World\n\n**Welcome** to my website.\n\nThis is `JavaScript`.\n\n[Google](https://google.com)";

export default function App() {
  const [markdown, setMarkdown] = useState(SAMPLE);
  const [html, setHtml] = useState("");
  const [inputTab, setInputTab] = useState("markdown");
  const [outputTab, setOutputTab] = useState("code");
  const [history, setHistory] = useState([]);
  const [message, setMessage] = useState("");
  const [options, setOptions] = useState({
    removeEmojis: false,
    addHeadingIds: false,
    addNoopener: false,
  });

  const flash = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 2000);
  };

  // Convert 400ms after the user stops typing or changes a setting
  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        const res = await axios.post("/api/convert", { markdown, options });
        setHtml(res.data.html);
      } catch (err) {
        setHtml("Could not reach the server. Is it running?");
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [markdown, options]);

  const loadHistory = async () => {
    try {
      const res = await axios.get("/api/history");
      setHistory(res.data);
    } catch (err) {
      setHistory([]);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const toggle = (key) => setOptions((o) => ({ ...o, [key]: !o[key] }));

  const copyHtml = async () => {
    await navigator.clipboard.writeText(html);
    flash("Copied!");
  };

  const downloadHtml = () => {
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "output.html";
    a.click();
    URL.revokeObjectURL(url);
  };

  const saveToHistory = async () => {
    try {
      await axios.post("/api/history", { markdown, options });
      flash("Saved!");
      loadHistory();
    } catch (err) {
      flash("Save failed. Is MongoDB connected?");
    }
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setMarkdown(String(reader.result));
      setInputTab("markdown");
    };
    reader.readAsText(file);
  };

  return (
    <div className="app">
      <h1>Markdown to HTML Converter</h1>
      <p className="subtitle">Type Markdown on the left. Get clean HTML on the right.</p>

      <div className="panels">
        <section>
          <div className="tabs">
            <button className={inputTab === "markdown" ? "active" : ""} onClick={() => setInputTab("markdown")}>
              Markdown
            </button>
            <button className={inputTab === "upload" ? "active" : ""} onClick={() => setInputTab("upload")}>
              Upload File
            </button>
          </div>

          {inputTab === "markdown" ? (
            <textarea
              value={markdown}
              onChange={(e) => setMarkdown(e.target.value)}
              placeholder="Write Markdown here..."
            />
          ) : (
            <div className="upload">
              <p>Choose a .md or .txt file</p>
              <input type="file" accept=".md,.markdown,.txt" onChange={handleFile} />
            </div>
          )}
        </section>

        <section>
          <div className="tabs">
            <button className={outputTab === "code" ? "active" : ""} onClick={() => setOutputTab("code")}>
              HTML Code
            </button>
            <button className={outputTab === "preview" ? "active" : ""} onClick={() => setOutputTab("preview")}>
              Live Preview
            </button>
            <span className="spacer" />
            <button className="primary" onClick={copyHtml}>Copy</button>
            <button className="primary" onClick={downloadHtml}>Download</button>
            <button className="primary" onClick={saveToHistory}>Save</button>
          </div>

          <div className="output">
            {outputTab === "code" ? (
              <pre>{html}</pre>
            ) : (
              <iframe title="preview" sandbox="" srcDoc={html} />
            )}
          </div>
        </section>
      </div>

      {message && <div className="toast">{message}</div>}

      <div className="settings">
        <h3>Settings</h3>
        <label>
          <input type="checkbox" checked={options.removeEmojis} onChange={() => toggle("removeEmojis")} /> Remove Emojis
        </label>
        <label>
          <input type="checkbox" checked={options.addHeadingIds} onChange={() => toggle("addHeadingIds")} /> Add Heading IDs
        </label>
        <label>
          <input type="checkbox" checked={options.addNoopener} onChange={() => toggle("addNoopener")} /> Add rel="noopener noreferrer" to Links
        </label>
      </div>

      {history.length > 0 && (
        <div className="history">
          <h3>Saved history (click to reload)</h3>
          <ul>
            {history.map((item) => (
              <li key={item._id} onClick={() => { setMarkdown(item.markdown); setInputTab("markdown"); }}>
                {item.markdown.slice(0, 60)}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
