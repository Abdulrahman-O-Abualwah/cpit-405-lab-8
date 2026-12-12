import { useState } from "react";
import { loadLinks, saveLinks, randomCode, isValidUrl, shortUrl } from "./links.js";

export default function Home() {
  const [longUrl, setLongUrl] = useState("");
  const [customCode, setCustomCode] = useState("");
  const [links, setLinks] = useState(loadLinks);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const url = longUrl.trim();
    if (!isValidUrl(url)) {
      setError("Please enter a valid URL starting with http:// or https://");
      return;
    }

    let code = customCode.trim();
    if (code) {
      if (!/^[a-zA-Z0-9_-]{3,30}$/.test(code)) {
        setError("Custom short URL must be 3-30 letters, numbers, - or _");
        return;
      }
      if (links.some((link) => link.code === code)) {
        setError(`"${code}" is already taken. Try another one.`);
        return;
      }
    } else {
      do {
        code = randomCode();
      } while (links.some((link) => link.code === code));
    }

    const updated = [{ code, longUrl: url, createdAt: Date.now() }, ...links];
    setLinks(updated);
    saveLinks(updated);
    setLongUrl("");
    setCustomCode("");
  }

  function handleCopy(code) {
    navigator.clipboard.writeText(shortUrl(code));
    setCopied(code);
    setTimeout(() => setCopied(""), 1500);
  }

  function handleDelete(code) {
    const updated = links.filter((link) => link.code !== code);
    setLinks(updated);
    saveLinks(updated);
  }

  return (
    <section>
      <h1>Shorten your long links</h1>
      <p className="muted">Paste a long URL, optionally pick your own short name, and share it.</p>

      <form className="shorten-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="https://example.com/a/very/long/link"
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
        />
        <input
          type="text"
          placeholder="Custom short URL (optional)"
          value={customCode}
          onChange={(e) => setCustomCode(e.target.value)}
        />
        <button type="submit">Shrink</button>
      </form>
      {error && <p className="error">{error}</p>}

      {links.length > 0 && (
        <table className="links-table">
          <thead>
            <tr>
              <th>Short URL</th>
              <th>Original URL</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {links.map((link) => (
              <tr key={link.code}>
                <td>
                  <a href={shortUrl(link.code)} target="_blank" rel="noreferrer">
                    {shortUrl(link.code)}
                  </a>
                </td>
                <td className="long">{link.longUrl}</td>
                <td className="actions">
                  <button onClick={() => handleCopy(link.code)}>
                    {copied === link.code ? "Copied!" : "Copy"}
                  </button>
                  <button className="danger" onClick={() => handleDelete(link.code)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
