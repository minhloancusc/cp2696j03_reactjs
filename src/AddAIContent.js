import { useState } from "react";
export function AddAIContent() {
  const [input, setInput] = useState("");
  const [aiOutput, setAiOutput] = useState("");
  const handleAIRequest = () => {
    // Simulated AI API request based on user input
    const generated = `AI Summary: "${input}" has been processed successfully. 🤖✨`;
    setAiOutput(generated);
  };
  return (
    <div className="add-user-form">
      <input
        type="text"
        placeholder="Enter text for AI processing"
        onChange={(event) => setInput(event.target.value)}
      />
      <button onClick={handleAIRequest}>Send to AI</button>
      <p className="ai-preview">{aiOutput}</p>
    </div>
  );
}
