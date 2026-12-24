import React from 'react';

export default function PageTop({ eyebrow, title, description, image }) {
  return (
    <section
      className="page-top"
      style={{
        backgroundImage:
          `linear-gradient(rgba(5,15,30,.68),rgba(5,15,30,.72)),url('${image}')`
      }}
    >
      <div className="shell">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
