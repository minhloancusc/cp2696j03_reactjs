import { useState } from "react";
import "./AIRequest.css"

export function AIRequest() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const sendRequest = async () => {
    if (!prompt.trim()) return;
    setLoading(true);

    try {
      // Gọi sang Backend trung gian thay vì gọi thẳng API AI
      const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      const result = await res.json();
      setResponse(result.output);
    } catch (error) {
      setResponse("Không thể kết nối tới server trung gian.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-container">
      <input
        type="text"
        placeholder="Explain React hooks in simple terms"
        value={prompt}
        onChange={(event) => setPrompt(event.target.value)}
      />
      <button onClick={sendRequest} disabled={loading}>
        {loading ? "Sending..." : "Send to AI"}
      </button>

      <div className="response-section">
        <p>
          <strong>Response:</strong>
        </p>
        {loading ? (
          <p>Generating response...</p>
        ) : (
          <pre className="console-output">{response}</pre>
        )}
      </div>
    </div>
  );
}
