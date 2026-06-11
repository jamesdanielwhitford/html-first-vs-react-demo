import { useState } from 'react';

export default function ContactForm() {
  const [status, setStatus] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('Sending…');

    const data = new FormData(e.target);
    const res = await fetch('/api/contact', { method: 'POST', body: data });

    if (res.ok) {
      setStatus('Message sent!');
      e.target.reset();
    } else {
      setStatus('Error — please try again.');
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 480, margin: '60px auto', padding: '0 20px', fontFamily: 'system-ui, sans-serif' }}>
      <h1 style={{ fontSize: '1.4rem', marginBottom: 24 }}>Contact us</h1>

      <label htmlFor="email" style={labelStyle}>Email</label>
      <input
        type="email"
        id="email"
        name="email"
        required
        placeholder="you@example.com"
        style={inputStyle}
      />

      <label htmlFor="message" style={labelStyle}>Message</label>
      <textarea
        id="message"
        name="message"
        required
        minLength={10}
        placeholder="Your message (10 chars minimum)"
        style={{ ...inputStyle, height: 100, resize: 'vertical' }}
      />

      <button type="submit" style={buttonStyle}>Send message</button>

      {status && (
        <p
          aria-live="polite"
          style={{
            marginTop: 14,
            fontSize: '0.9rem',
            color: status.includes('sent') ? '#188038' : status.includes('Error') ? '#c5221f' : '#555',
          }}
        >
          {status}
        </p>
      )}
    </form>
  );
}

const labelStyle = { display: 'block', marginTop: 16, fontWeight: 500, fontSize: '0.9rem' };
const inputStyle = {
  display: 'block', width: '100%', boxSizing: 'border-box',
  marginTop: 6, padding: '8px 10px', border: '1px solid #ccc',
  borderRadius: 4, fontSize: '1rem', fontFamily: 'inherit',
};
const buttonStyle = {
  marginTop: 20, padding: '10px 24px', background: '#1a73e8',
  color: '#fff', border: 'none', borderRadius: 4, fontSize: '1rem', cursor: 'pointer',
};
