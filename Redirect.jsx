import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { loadLinks } from "./links.js";

export default function Redirect() {
  const { code } = useParams();
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const link = loadLinks().find((l) => l.code === code);
    if (link) {
      window.location.replace(link.longUrl);
    } else {
      setNotFound(true);
    }
  }, [code]);

  if (notFound) {
    return (
      <section>
        <h1>Link not found</h1>
        <p>The short link "{code}" does not exist.</p>
        <Link to="/">Create a new one</Link>
      </section>
    );
  }
  return <p>Redirecting…</p>;
}
