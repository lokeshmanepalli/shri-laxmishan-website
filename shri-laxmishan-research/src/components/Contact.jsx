import { useState } from 'react';
import { useInView } from '../hooks/useInView';

export default function Contact() {
  const [ref, inView] = useInView();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return;
    const sub  = encodeURIComponent(form.subject || `Inquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`);
    window.location.href = `mailto:s.shanmugam1982@gmail.com?subject=${sub}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="contact" ref={ref}>
      <div className="container">
        <div className="contact-grid">

          <div className={`reveal${inView ? ' visible' : ''}`}>
            <div className="section-eyebrow">Get in Touch</div>
            <h2 className="contact-info-title">Let's Begin Your<br /><em style={{ fontFamily: 'var(--font-display)', color: 'var(--color-gold)' }}>Research Journey</em></h2>
            <p className="contact-info-sub">
              Whether you're a PhD scholar seeking guidance, a researcher looking for
              collaboration, or an institution exploring partnerships — we're here to help.
            </p>
            <div className="contact-details">
              {[
                { icon: '📍', label: 'Location',     value: <span>Erode, Tamil Nadu, India<br /><a href="https://maps.app.goo.gl/6t2jDNuK34G3TRzK7" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-gold)', textDecoration: 'underline', fontSize: '0.82rem' }}>View on Google Maps →</a></span> },
                { icon: '✉', label: 'Email',        value: <a href="mailto:s.shanmugam1982@gmail.com">s.shanmugam1982@gmail.com</a> },
                { icon: '📞', label: 'Phone',        value: <a href="tel:+919865258522">+91 98652 58522</a> },
                { icon: '🏛', label: 'Registration', value: 'UDYAM-TN-07-0145149' },
              ].map(({ icon, label, value }) => (
                <div className="contact-detail" key={label}>
                  <div className="contact-detail-icon">{icon}</div>
                  <div>
                    <div className="contact-detail-label">{label}</div>
                    <div className="contact-detail-value">{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={`contact-form-card reveal reveal-delay-2${inView ? ' visible' : ''}`}>
            <h3 className="contact-form-title">Send an Enquiry</h3>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Your Name</label>
                <input className="form-input" type="text" name="name" value={form.name} onChange={handleChange} placeholder="Dr. / Mr. / Ms. …" />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input className="form-input" type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Subject</label>
              <input className="form-input" type="text" name="subject" value={form.subject} onChange={handleChange} placeholder="e.g. PhD Guidance Enquiry" />
            </div>
            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea className="form-textarea" name="message" value={form.message} onChange={handleChange} placeholder="Tell us about your research goals or inquiry…" />
            </div>
            <button className="form-submit" onClick={handleSubmit}>
              {sent ? '✓ Opening Email Client…' : 'Send Message →'}
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
