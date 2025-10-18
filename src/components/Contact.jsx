import React, { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSending, setIsSending] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  function validate() {
    const errs = {};
    if (!form.name || form.name.trim().length === 0) errs.name = 'Name is required';
    if (!form.email || form.email.trim().length === 0) errs.email = 'Email is required';
    else {
      // simple email regex
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(form.email)) errs.email = 'Please enter a valid email';
    }
    if (!form.message || form.message.trim().length < 10) errs.message = 'Message must be at least 10 characters';
    return errs;
  }

  async function submit(e) {
    e.preventDefault();
    setSuccessMessage('');
    setErrorMessage('');
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setIsSending(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (res.ok && data && data.ok) {
        setSuccessMessage('Message sent — thank you!');
        setForm({ name: '', email: '', message: '' });
        setErrors({});
      } else {
        setErrorMessage((data && data.error) || 'Failed to send message. Please try again later.');
      }
    } catch (err) {
      setErrorMessage('Network error. Please try again later.');
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <aside className="p-6 rounded-lg bg-slate-800 text-white">
        <h3 className="text-2xl font-semibold mb-4">Get In Touch</h3>
        <div className="space-y-6">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M21 8V7l-3 2-2-1-2 1-2-1-2 1-2-1-2 1-3-2v1l3 2v6l3 2 3-2 3 2 3-2V10l3-2z" stroke="#fff" strokeWidth="0.5"/></svg>
            </div>
            <div>
              <div className="text-sm font-medium">Name</div>
              <div className="text-base">Praveen</div>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M4 4h16v16H4z" stroke="#fff" strokeWidth="0.5"/></svg>
            </div>
            <div>
              <div className="text-sm font-medium">Email</div>
              <div className="text-base">praveenmudili56@gmail.com</div>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M21 16.5c-1.3.5-2.7.8-4.1.8-1.3 0-2.6-.2-3.8-.7-1.2-.5-2.2-1.2-3.1-2.1-.9-.9-1.6-1.9-2.1-3.1-.5-1.2-.7-2.5-.7-3.8 0-1.4.3-2.8.8-4.1L6 3" stroke="#fff" strokeWidth="0.6"/></svg>
            </div>
            <div>
              <div className="text-sm font-medium">Phone</div>
              <div className="text-base">8309339805</div>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 2C8 2 4 6 4 10c0 6 8 12 8 12s8-6 8-12c0-4-4-8-8-8z" stroke="#fff" strokeWidth="0.6"/></svg>
            </div>
            <div>
              <div className="text-sm font-medium">Location</div>
              <div className="text-base">Hyderabad, Kokapet</div>
            </div>
          </div>
        </div>
      </aside>

      <div className="p-6 rounded-lg bg-slate-800 text-white">
        <h3 className="text-2xl font-semibold mb-4">Send a message</h3>
        <form onSubmit={submit} className="space-y-4" noValidate>
          <div>
            <label className="block text-sm">Your Name</label>
            <input
              className={`w-full mt-1 p-2 rounded ${errors.name ? 'border border-red-400 bg-slate-700' : 'bg-slate-700'}`}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              disabled={isSending}
            />
            {errors.name && <div className="text-red-300 text-sm mt-1">{errors.name}</div>}
          </div>
          <div>
            <label className="block text-sm">Your Email</label>
            <input
              className={`w-full mt-1 p-2 rounded ${errors.email ? 'border border-red-400 bg-slate-700' : 'bg-slate-700'}`}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              disabled={isSending}
            />
            {errors.email && <div className="text-red-300 text-sm mt-1">{errors.email}</div>}
          </div>
          <div>
            <label className="block text-sm">Your Message</label>
            <textarea
              className={`w-full mt-1 p-2 rounded h-36 ${errors.message ? 'border border-red-400 bg-slate-700' : 'bg-slate-700'}`}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              disabled={isSending}
            />
            {errors.message && <div className="text-red-300 text-sm mt-1">{errors.message}</div>}
          </div>
          <div>
            <button
              type="submit"
              className="px-6 py-2 rounded bg-sky-600 hover:bg-sky-700 disabled:opacity-50"
              disabled={isSending}
              aria-busy={isSending}
            >
              {isSending ? 'Sending...' : 'Send Message'}
            </button>
          </div>
        </form>

        {successMessage && <div className="mt-4 text-green-300">{successMessage}</div>}
        {errorMessage && <div className="mt-4 text-red-300">{errorMessage}</div>}
      </div>
    </div>
  );
}
