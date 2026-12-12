import { Link } from "react-router-dom";

export default function About() {
  return (
    <section>
      <h1>About us</h1>
      <p>
        Link Shrinker turns long, hard-to-share URLs into short links. You can let the app
        generate a random short code, or choose your own custom short URL.
      </p>
      <p>
        This app was built for CPIT-405 Lab 8 (King Abdulaziz University) by
        Abdulrahman Osama Abu Alwah. It uses React, the <code>useState</code> hook,
        event handlers, and React Router.
      </p>
      <Link to="/">← Back to the shortener</Link>
    </section>
  );
}
