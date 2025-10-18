import React from 'react';

export default function Projects({ projects = [] }) {
  return (
    <div>
      <h2>Projects</h2>
      {projects.length === 0 ? (
        <p>No projects yet. Add projects to src/data or pass them as props.</p>
      ) : (
        <div className="projects-grid">
          {projects.map((p, i) => (
            <article key={i} className="card">
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              {p.link && (
                <p>
                  <a href={p.link} target="_blank" rel="noreferrer">
                    View
                  </a>
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
