import { useState, useRef } from 'react';
import { sendContactEmail } from '../../services/portfolioService';
import './Contact.css';

export function Contact() {
  const [error,   setError]   = useState(null);
  const [message, setMessage] = useState(null);
  const formRef = useRef(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null); setMessage(null);
    try {
      await sendContactEmail(formRef);
      setMessage('Message sent successfully!');
      formRef.current.reset();
    } catch {
      setError('Failed to send the message. Please try again later.');
    }
  }

  return (
    <section className="contact-section">
      <div className="row">
        <div className="col-md-6">
          <div className="contact-details">
            <h2>Got an idea? Let's turn it into reality!</h2>
            <p>
              Interested in collaborating, discussing a project, or exploring opportunities? I'd love to hear from you.
            </p>
          </div>
        </div>
        <div className="col-md-6">
          <div className="contact-form">
            <h2 className="mb-4 common-heading">Let's Connect</h2>
            <form ref={formRef} onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="name">Full Name:</label>
                <input type="text" className="form-control" id="name" name="from_name" required />
              </div>
              <div className="mb-3">
                <label htmlFor="email">Email:</label>
                <input type="email" className="form-control" id="email" name="from_email" required />
              </div>
              <div className="mb-3">
                <label htmlFor="message">Message:</label>
                <textarea id="message" className="form-control" name="message" required></textarea>
              </div>
              <div className="mb-3">
                <button type="submit" className="btn btn-primary">Send</button>
              </div>
              {error   && <div className="alert alert-danger  mt-2">{error}</div>}
              {message && <div className="alert alert-success mt-2">{message}</div>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
