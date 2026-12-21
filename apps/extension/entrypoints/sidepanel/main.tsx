import { createRoot } from "react-dom/client";

function SidePanel() {
  return (
    <main style={{ padding: "1rem", font: "1rem/1.5 system-ui, sans-serif", color: "#19232d" }}>
      <strong style={{ color: "#ad3c12" }}>Afterburn</strong>
      <h1 style={{ fontSize: "1.25rem" }}>Draft estimate</h1>
      <p>This panel has no access to page content.</p>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<SidePanel />);
