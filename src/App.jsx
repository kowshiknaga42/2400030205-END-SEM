import React, { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Student Feedback Form</h2>

      <form onSubmit={handleSubmit}>
        <label>Student Name:</label><br />
        <input 
          type="text" 
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        /><br /><br />

        <label>Feedback:</label><br />
        <textarea 
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          required
        /><br /><br />

        <button type="submit">Submit</button>
      </form>

      {submitted && (
        <div style={{ marginTop: "20px", color: "green" }}>
          <h3>Feedback Submitted!</h3>
          <p><strong>Name:</strong> {name}</p>
          <p><strong>Feedback:</strong> {feedback}</p>
        </div>
      )}
    </div>
  );
}

export default App;
