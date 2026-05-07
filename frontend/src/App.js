import React, { useState } from "react";
import {
  Container,
  Box,
  Typography,
  Paper,
  CircularProgress,
} from "@mui/material";
import "./App.css";
import Upload from "./components/Upload";
import Result from "./components/Result";

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = (data) => {
    setResult(data);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        paddingY: 4,
      }}
    >
      <Container maxWidth="md">
        {/* Header */}
        <Box sx={{ textAlign: "center", marginBottom: 4, color: "white" }}>
          <Typography variant="h3" component="h1" sx={{ fontWeight: "bold", marginBottom: 1 }}>
            📄 Resume Analyzer
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9 }}>
            Analyze your resume and get instant feedback on ATS compatibility
          </Typography>
        </Box>

        {/* Upload Section */}
        <Paper elevation={3} sx={{ padding: 3, marginBottom: 3 }}>
          <Upload onUpload={handleUpload} setLoading={setLoading} />
          {loading && (
            <Box sx={{ display: "flex", justifyContent: "center", marginTop: 2 }}>
              <CircularProgress />
            </Box>
          )}
        </Paper>

        {/* Result Section */}
        {result && (
          <Paper elevation={3} sx={{ padding: 3 }}>
            <Result data={result} />
          </Paper>
        )}
      </Container>
    </Box>
  );
}

export default App;
