import React from 'react';

export default function Resume({ summary = '', skills = [] }) {
  return (
    <div>
      <h2>Resume</h2>
      {summary && <p>{summary}</p>}
      <h3>Skills</h3>
      <ul>
        {skills.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </div>
  );
}
