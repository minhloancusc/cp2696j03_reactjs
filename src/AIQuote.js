import { useState, useEffect } from "react";
function AIQuote() {
  const [quote, setQuote] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      const result =
        "AI Response: Progress grows with small steps taken daily. 🌱✨";
      setQuote(result);
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);
  const styles = {
    wrapper: {
      maxWidth: "600px",
      margin: "60px auto",
      fontFamily: "Arial, sans-serif",
    },
    title: {
      fontSize: "1.8rem",
      marginBottom: "14px",
      fontWeight: "600",
      color: "#222",
    },
    outputBox: {
      borderLeft: "6px solid #4a90e2",
      paddingLeft: "14px",
      paddingTop: "10px",
      paddingBottom: "10px",
      background: "#f9fafb",
    },
    loading: {
      fontStyle: "italic",
      color: "#777",
      fontSize: "1.1rem",
    },
    response: {
      fontSize: "1.15rem",
      lineHeight: "1.5",
      color: "#333",
      fontFamily: "consolas, monospace",
    },
  };
  return (
    <section style={styles.wrapper}>
      <h2 style={styles.title}>Daily AI Insight</h2>
      <div style={styles.outputBox}>
        {loading ? (
          <p style={styles.loading}>⏳ Fetching insight...</p>
        ) : (
          <p style={styles.response}>{quote}</p>
        )}
      </div>
    </section>
  );
}

export default AIQuote;