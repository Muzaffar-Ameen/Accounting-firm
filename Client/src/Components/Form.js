import React, { useState } from 'react';
import './Form.css';

export default function Form() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function validate(values) {
    const errs = {};
    if (!values.name.trim()) errs.name = 'Name is required';
    if (!values.email) errs.email = 'Email is required';
    else if (!/^[\w-.]+@[\w-]+\.[a-zA-Z]{2,}$/.test(values.email)) errs.email = 'Invalid email';
    if (!values.message.trim()) errs.message = 'Message is required';
    return errs;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const v = validate(form);
    setErrors(v);
    if (Object.keys(v).length === 0) {
      setSubmitted(true);
      // For local demo we just log — replace with API call as needed
      console.log('Form submitted', form);
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 3000);
    }
  }

  return (
    <div className="form-wrapper">
      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <h2>Contact Us</h2>

        <label htmlFor="name">Name</label>
        <input id="name" name="name" value={form.name} onChange={handleChange} />
        {errors.name && <div className="error">{errors.name}</div>}

        <label htmlFor="email">Email</label>
        <input id="email" name="email" value={form.email} onChange={handleChange} />
        {errors.email && <div className="error">{errors.email}</div>}

        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" value={form.message} onChange={handleChange} rows="5" />
        {errors.message && <div className="error">{errors.message}</div>}

        <button type="submit" className="btn">Send Message</button>

        {submitted && <div className="success">Thanks — message sent (demo).</div>}
      </form>
    </div>
  );
}
