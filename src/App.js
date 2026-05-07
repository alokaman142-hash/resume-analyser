import React, { useState } from "react";
import { Button, TextField, Container, Card, Typography } from "@mui/material";

function App() {
  const [file, setFile] = useState(null);
  const [jobDesc, setJobDesc] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file || !jobDesc) {
      alert("Upload resume and enter job description");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("job_description", jobDesc);

    try {
      const res = await fetch("http://127.0.0.1:8000/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setResult(data);
    } catch (err) {
      alert("Error connecting to backend");
    }

    setLoading(false);
  };

  return (
    <Container style={{ marginTop: "50px", textAlign: "center" }}>
      <Typography variant="h4" gutterBottom>
        AI Resume Analyzer 🚀
      </Typography>

      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <br /><br />

      <TextField
        label="Paste Job Description"
        multiline
        rows={4}
        fullWidth
        value={jobDesc}
        onChange={(e) => setJobDesc(e.target.value)}
      />

      <br /><br />

      <Button variant="contained" onClick={handleUpload}>
        {loading ? "Analyzing..." : "Analyze Resume"}
      </Button>

      {result && (
        <Card style={{ marginTop: "30px", padding: "20px" }}>
          <Typography variant="h6">ATS Score: {result.ats_score}</Typography>
          <Typography variant="h6">Match Score: {result.match_score}%</Typography>

          <Typography>Skills Found:</Typography>
          <ul>
            {result.skills_found.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>

          <Typography>Missing Skills:</Typography>
          <ul>
            {result.missing_skills.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </Card>
      )}
    </Container>
  );
}

export default App;