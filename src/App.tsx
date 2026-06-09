import { StrictMode } from "react";
import { useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

export default function App() {
  const [message, setMessage] = useState("Click a button to call the server.");

  async function callServer(url: string, method: string) {
    try {
      const response = await fetch(url, { method });
      const data = await response.json();
      setMessage(data.message);
    } catch {
      setMessage("Could not reach the server. Run npm run server first.");
    }
  }

  function createDatabase() {
    callServer("http://localhost:3001/database/create", "POST");
  }

  function seedDatabase() {
    callServer("http://localhost:3001/database/seed", "POST");
  }

  function deleteDatabase() {
    callServer("http://localhost:3001/database/delete", "DELETE");
  }

  return (
    <main>
      <h1>Stage A Database Demo</h1>
      <p>
        Simple buttons for the MySQL tables: users, passwords, todos, posts,
        comments.
      </p>

      <div className="actions">
        <button onClick={createDatabase}>Create DB + tables</button>
        <button onClick={seedDatabase}>Add sample data</button>
        <button onClick={deleteDatabase}>Delete database</button>
      </div>

      <p>{message}</p>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
