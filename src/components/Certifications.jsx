import React from 'react';

export default function Certifications({ items = [] }) {
  return (
    <div>
      <h2>Certifications</h2>
      <div className="space-y-4">
        {/* Certificate: place a JPG/PNG at public/certs/ethical-hacking.jpg to show here; otherwise the svg fallback will be used */}
        <div className="rounded-lg overflow-hidden border bg-white/5 p-4">
          {/* Prefer the PNG uploaded to public (e.g. /ethical_hacking.png or /ethical-hacking.png).
              If not present, fall back to /certs/ethical-hacking.svg. Clicking opens the image in a new tab. */}
          <a href="/ethical_hacking.png" target="_blank" rel="noopener noreferrer">
            <picture>
              <source srcSet="/ethical_hacking.png" type="image/png" />
              <source srcSet="/ethical-hacking.png" type="image/png" />
              <source srcSet="/certs/ethical-hacking.jpg" type="image/jpeg" />
              <img src="/certs/ethical-hacking.svg" alt="Ethical Hacking Certificate" className="w-full max-w-3xl mx-auto block cursor-pointer" />
            </picture>
          </a>
        </div>

        {items.length > 0 && (
          <ul className="list-disc pl-5">
            {items.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
