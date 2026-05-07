import React, { useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  LinearProgress,
  Chip,
  Button,
  Stack,
  Grid,
  Alert,
} from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";

function Result({ data }) {
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState(null);

  if (!data) return null;

  const handleDownload = async () => {
    setDownloading(true);
    setDownloadError(null);
    try {
      const res = await fetch("http://127.0.0.1:8000/download-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error("Failed to download report");
      }

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "resume-analysis.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (error) {
      setDownloadError("Failed to download report. Try again!");
      console.error("Download error:", error);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <Box>
      <Typography variant="h5" sx={{ marginBottom: 3, fontWeight: "600" }}>
        📊 Analysis Results
      </Typography>

      {downloadError && (
        <Alert severity="error" sx={{ marginBottom: 2 }}>
          {downloadError}
        </Alert>
      )}

      {/* ATS Score */}
      <Grid container spacing={2} sx={{ marginBottom: 3 }}>
        <Grid item xs={12} sm={6}>
          <Card sx={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", color: "white" }}>
            <CardContent>
              <Typography color="inherit" sx={{ opacity: 0.9 }}>
                ATS Score
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: "bold", marginTop: 1 }}>
                {data.ats_score || 0}%
              </Typography>
              <LinearProgress
                variant="determinate"
                value={data.ats_score || 0}
                sx={{ marginTop: 2, height: 8, borderRadius: 4 }}
              />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Card sx={{ background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)", color: "white" }}>
            <CardContent>
              <Typography color="inherit" sx={{ opacity: 0.9 }}>
                Match Score
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: "bold", marginTop: 1 }}>
                {data.match_score || 0}%
              </Typography>
              <LinearProgress
                variant="determinate"
                value={data.match_score || 0}
                sx={{ marginTop: 2, height: 8, borderRadius: 4 }}
              />
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Skills Found */}
      {data.skills_found && data.skills_found.length > 0 && (
        <Card sx={{ marginBottom: 2 }}>
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: "600", marginBottom: 1 }}>
              <CheckCircleIcon sx={{ color: "green", marginRight: 1 }} />
              Skills Found
            </Typography>
            <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap", gap: 1 }}>
              {data.skills_found.map((skill, index) => (
                <Chip
                  key={index}
                  label={skill.toUpperCase()}
                  color="success"
                  variant="outlined"
                />
              ))}
            </Stack>
          </CardContent>
        </Card>
      )}

      {/* Missing Skills */}
      {data.missing_skills && data.missing_skills.length > 0 && (
        <Card sx={{ marginBottom: 2 }}>
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: "600", marginBottom: 1 }}>
              <ErrorIcon sx={{ color: "#ff9800", marginRight: 1 }} />
              Missing Skills
            </Typography>
            <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap", gap: 1 }}>
              {data.missing_skills.map((skill, index) => (
                <Chip
                  key={index}
                  label={skill.toUpperCase()}
                  color="warning"
                  variant="outlined"
                />
              ))}
            </Stack>
          </CardContent>
        </Card>
      )}

      {/* Suggestions */}
      {data.suggestions && data.suggestions.length > 0 && (
        <Card sx={{ marginBottom: 2, backgroundColor: "#f0f7ff", borderLeft: "4px solid #667eea" }}>
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: "600", marginBottom: 1 }}>
              💡 Suggestions
            </Typography>
            <Stack spacing={1}>
              {data.suggestions.map((s, i) => (
                <Typography key={i} variant="body2" sx={{ paddingLeft: 1 }}>
                  • {s}
                </Typography>
              ))}
            </Stack>
          </CardContent>
        </Card>
      )}

      {/* Download Button */}
      <Button
        variant="contained"
        startIcon={<DownloadIcon />}
        onClick={handleDownload}
        disabled={downloading}
        sx={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          padding: "12px 24px",
          marginTop: 2,
        }}
      >
        {downloading ? "Downloading..." : "Download Report"}
      </Button>
    </Box>
  );
}

export default Result;
