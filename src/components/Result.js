import React from "react";

function Result({ data }) {
  return (
    <div className="result">
      <h2>ATS Score: {data.ats_score}</h2>

      <h3>Skills Found:</h3>
      <ul>
        {data.skills_found.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>

      <h3>Suggestions:</h3>
      <ul>
        {data.suggestions.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </div>
  );
}

export default Result;