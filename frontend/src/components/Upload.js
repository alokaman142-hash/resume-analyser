import React, { useState } from "react";
import {
  Box,
  Button,
  Typography,
  TextField,
  Stack,
  Alert,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";

function Upload({ onUpload, setLoading }) {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [error, setError] = useState(null);

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file first!");
      return;
    }

    setError(null);
    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);
    if (jobDescription) {
      formData.append("job_description", jobDescription);
    }

    try {
      const endpoint = jobDescription ? "/analyze" : "/upload";
      const res = await fetch(`http://127.0.0.1:8000${endpoint}`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        throw new Error(`Error: ${res.statusText}`);
      }

      const data = await res.json();
      onUpload(data);
    } catch (error) {
      console.error("Error uploading file:", error);
      setError("Error uploading file. Make sure the backend is running!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Typography variant="h5" sx={{ marginBottom: 2, fontWeight: "600" }}>
        Upload Your Resume
      </Typography>

      {error && <Alert severity="error" sx={{ marginBottom: 2 }}>{error}</Alert>}

      <Stack spacing={2}>
        <Box>
          <input
            type="file"
            accept=".pdf"
            onChange={(e) => setFile(e.target.files[0])}
            style={{ marginBottom: "16px" }}
          />
          {file && (
            <Typography variant="body2" sx={{ color: "green", marginTop: 1 }}>
              ✓ File selected: {file.name}
            </Typography>
          )}
        </Box>

        <TextField
          fullWidth
          multiline
          rows={3}
          placeholder="Optional: Paste job description to get better matching"
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          variant="outlined"
        />

        <Button
          variant="contained"
          size="large"
          startIcon={<CloudUploadIcon />}
          onClick={handleUpload}
          sx={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            padding: "12px 24px",
            fontSize: "16px",
          }}
        >
          Analyze Resume
        </Button>
      </Stack>
    </Box>
  );
}

export default Upload;
