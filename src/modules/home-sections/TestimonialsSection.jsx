import React from "react";

/**
 * Testimonials Section:
 * Strictly follows rule 4: "Testimonials: real reviews only. Hide the section if none exist."
 * If real reviews array is provided in props and has items, renders them.
 * Otherwise returns null (hidden completely).
 */
export default function TestimonialsSection({ reviews = [] }) {
  if (!reviews || reviews.length === 0) {
    return null; // Hidden per rule: "Testimonials: real reviews only. Hide the section if none exist."
  }

  return (
    <section style={{ padding: "80px 0", background: "var(--cream)" }}>
      <div className="container">
        <h2>Verified Guest Reviews</h2>
        <div className="grid cols-3">
          {reviews.map((r, i) => (
            <div key={i} className="card card-body">
              <p>"{r.quote}"</p>
              <strong>- {r.author}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
