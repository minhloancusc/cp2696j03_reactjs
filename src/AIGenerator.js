import { useState } from "react";
function AIGenerator() {
  const [message, setMessage] = useState("");
  const getAIMessage = () => {
    const aiGenerated = "AI Suggestion: Focus on one clear goal today. 🎯🤖";
    setMessage(aiGenerated);
  };
  return (
    <section style={styles.wrapper}>
      <h2 style={styles.heading}>Ask the AI</h2>
      <div style={styles.underline}></div>
      <button style={styles.button} onClick={getAIMessage}>
        Generate Suggestion
      </button>
      {message && <p style={styles.output}>{message}</p>}
    </section>
  );
}
const styles = {
  wrapper: {
    margin: "70px auto",
    maxWidth: "600px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    paddingLeft: "10px",
  },
  heading: {
    fontSize: "2rem",
    marginBottom: "6px",
    fontWeight: "600",
    color: "#222",
  },
  underline: {
    width: "80px",
    height: "4px",
    backgroundColor: "#ff7b54", // NEW color style
    marginBottom: "25px",
  },
  button: {
    background: "#ff7b54",
    color: "white",
    border: "none",
    padding: "12px 22px",
    borderRadius: "4px",
    fontSize: "1rem",
    cursor: "pointer",
    fontWeight: "500",
    transition: "background 0.2s ease",
  },
  output: {
    marginTop: "25px",
    paddingLeft: "6px",
    fontSize: "1.25rem",
    color: "#333",
    borderLeft: "3px solid #ff7b54", // thin accent line
    paddingBottom: "2px",
  },
};
export default AIGenerator;
