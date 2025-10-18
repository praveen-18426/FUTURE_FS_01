import React from 'react';

export default function Skills({ skills }) {
  const defaultSkills = [
    { name: 'React', img: '/skills/react.svg' },
    { name: 'HTML', img: '/skills/html.svg' },
    { name: 'CSS', img: '/skills/css.svg' },
    { name: 'JavaScript', img: '/skills/javascript.svg' },
    { name: 'Python', img: '/skills/python.svg' },
    { name: 'Problem Solving', img: '/skills/problem-solving.svg' },
    { name: 'Node.js', img: '/skills/nodejs.svg' },
    { name: 'MongoDB', img: '/skills/mongodb.svg' },
    { name: 'SQL', img: '/skills/sql.svg' }
  ];

  const list = skills && skills.length ? skills : defaultSkills;

  return (
    <div>
      <h2>Skills</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 mt-4">
        {list.map((s, i) => (
          <div key={i} className="text-center">
            <img
              src={s.img}
              alt={s.name}
              className="mx-auto w-20 h-20 md:w-24 md:h-24 rounded-md object-contain"
            />
            <div className="mt-2 text-base font-medium whitespace-normal">{s.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
