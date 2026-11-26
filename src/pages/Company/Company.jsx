import EnquiryForm from "../../components/forms/EnquiryForm";

export function About() {
  return (
    <div className="container section" style={{ maxWidth: 800 }}>
      <h1>About Roamy Vibes</h1>
      <p>Roamy Vibes combines an AI travel planner with real travel experts. The AI helps you discover and compare trips in seconds; our planners handle the details, from customisation to payments and on-trip support.</p>
      <h3>Contact</h3>
      <ul><li>About Us</li><li>History</li><li>Awards and Achievements</li><li>Media</li><li>Testimonials</li><li>Careers</li><li>Blogs</li><li>FAQs</li></ul>
      <p className="muted">Content for these sections will be managed from the admin panel in a later phase.</p>
    </div>
  );
}

export function Contact() {
  return (
    <div className="container section" style={{ maxWidth: 760 }}>
      <h1>Contact us</h1>
      <p className="muted">Send an enquiry and our team will call you back.</p>
      <div className="card card-body"><EnquiryForm source="CONTACT_PAGE" /></div>
    </div>
  );
}
