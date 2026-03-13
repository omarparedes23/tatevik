export default function NotFound() {
  return (
    <html lang="en">
      <body
        style={{
          minHeight:       "100vh",
          display:         "flex",
          flexDirection:   "column",
          alignItems:      "center",
          justifyContent:  "center",
          fontFamily:      "Georgia, serif",
          backgroundColor: "#F5F0E8",
          color:           "#54432C",
        }}
      >
        <h1 style={{ fontSize: "4rem", marginBottom: "1rem" }}>404</h1>
        <p style={{ fontSize: "1.125rem", marginBottom: "2rem" }}>
          This page could not be found.
        </p>
        <a
          href="/en"
          style={{ color: "#D4AF37", textDecoration: "none", letterSpacing: "0.1em", fontSize: "0.875rem" }}
        >
          Return Home
        </a>
      </body>
    </html>
  );
}
