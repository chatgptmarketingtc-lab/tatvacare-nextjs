'use client';
import { useState } from 'react';
import Link from 'next/link';

const inputClass = "w-full bg-surface-container-low border border-outline-variant/30 rounded-2xl px-5 py-3.5 text-sm text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all";
const labelClass = "block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2";

export default function DemoForm() {
  const [form, setForm] = useState({
    name: '',
    designation: '',
    organisation: '',
    orgType: '',
    email: '',
    phone: '',
    product: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // TODO: wire up to CRM / email endpoint
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="glass-panel ghost-border rounded-3xl p-8 lg:p-10 text-center">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <span className="material-symbols-outlined text-4xl text-primary">check_circle</span>
        </div>
        <h2 className="text-2xl font-extrabold text-on-surface mb-3">We'll be in touch.</h2>
        <p className="text-on-surface-variant leading-relaxed mb-8">
          Thanks for reaching out. Someone from our team will contact you within one business day to schedule your demo.
        </p>
        <Link href="/"
          className="no-underline inline-flex items-center gap-2 px-8 py-4 bg-primary text-on-primary rounded-full font-bold hover:bg-primary-dim transition-colors">
          Back to Home
          <span className="material-symbols-outlined text-lg">arrow_forward</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="glass-panel ghost-border rounded-3xl p-8 lg:p-10">
      <form onSubmit={handleSubmit} className="space-y-6">

        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <label className={labelClass}>Full Name *</label>
            <input name="name" required value={form.name} onChange={handleChange}
              placeholder="Priya Sharma" className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Designation *</label>
            <input name="designation" required value={form.designation} onChange={handleChange}
              placeholder="Chief Medical Officer" className={inputClass} />
          </div>
        </div>

        <div>
          <label className={labelClass}>Organisation *</label>
          <input name="organisation" required value={form.organisation} onChange={handleChange}
            placeholder="Apollo Hospitals" className={inputClass} />
        </div>

        <div>
          <label className={labelClass}>Organisation Type *</label>
          <select name="orgType" required value={form.orgType} onChange={handleChange} className={inputClass}>
            <option value="" disabled>Select your organisation type</option>
            <option value="hospital">Hospital / Clinic</option>
            <option value="pharma">Pharma Company</option>
            <option value="payor">Insurance / Payor</option>
            <option value="corporate">Corporate / Employer</option>
            <option value="individual">Individual / Consumer</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <label className={labelClass}>Work Email *</label>
            <input name="email" type="email" required value={form.email} onChange={handleChange}
              placeholder="priya@apollo.com" className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Phone Number *</label>
            <input name="phone" type="tel" required value={form.phone} onChange={handleChange}
              placeholder="+91 98765 43210" className={inputClass} />
          </div>
        </div>

        <div>
          <label className={labelClass}>Product of Interest</label>
          <select name="product" value={form.product} onChange={handleChange} className={inputClass}>
            <option value="">Not sure yet</option>
            <option value="tatvapractice">TatvaPractice — Cloud EMR</option>
            <option value="goodflip">GoodFlip — Health & Wellness App</option>
            <option value="evalus">Evalus — Real-World Evidence</option>
            <option value="zyvelor">Zyvelor — AI APIs</option>
            <option value="visit">Visit — Digital Clinic Network</option>
            <option value="pillup">PillUp — Smart Pharmacy</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>
            Anything specific you'd like to see?{' '}
            <span className="normal-case font-normal">(optional)</span>
          </label>
          <textarea name="message" value={form.message} onChange={handleChange} rows={3}
            placeholder="e.g. How VoiceRx works for multi-speciality clinics..."
            className={`${inputClass} resize-none`} />
        </div>

        <button type="submit" disabled={loading}
          className="w-full py-4 bg-primary text-on-primary rounded-full font-bold text-base hover:bg-primary-dim transition-colors shadow-lg shadow-primary/20 disabled:opacity-60 flex items-center justify-center gap-2">
          {loading ? 'Submitting…' : 'Request My Demo'}
          {!loading && <span className="material-symbols-outlined text-lg">arrow_forward</span>}
        </button>

        <p className="text-center text-xs text-on-surface-variant">
          By submitting, you agree to our{' '}
          <Link href="#" className="text-primary hover:underline">Privacy Policy</Link>.
          We'll never share your details.
        </p>

      </form>
    </div>
  );
}
