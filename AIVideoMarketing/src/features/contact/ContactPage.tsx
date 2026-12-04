import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, LoaderCircle } from 'lucide-react';
import { usePageTitle } from '../../hooks/usePageTitle';
import { isApiConfigured } from '../../core/config';
import { postJson } from '../../services/api/client';
import { useSearchParams } from 'react-router-dom';

type Enquiry = { name: string; email: string; company: string; phone: string; service: string; description: string; budget: string; delivery: string };
const initialForm: Enquiry = { name: '', email: '', company: '', phone: '', service: '', description: '', budget: '', delivery: '' };
const serviceOptions = ['AI Video Production', 'AI Agent Development', 'Professional Video Editing', 'AI Marketing Automation', 'Digital Marketing', 'PR Services', 'Branding Services', 'IT Solutions', 'SaaS Applications', 'Product Development', 'Social Media Content', 'Something else'];

export function ContactPage() {
  usePageTitle('Start a project');
  const [searchParams] = useSearchParams();
  const requestedService = searchParams.get('service') ?? '';
  const initialService = serviceOptions.includes(requestedService) ? requestedService : '';
  const [form, setForm] = useState<Enquiry>(() => ({ ...initialForm, service: initialService }));
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);
  const update = (field: keyof Enquiry, value: string) => setForm((current) => ({ ...current, [field]: value }));

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    try {
      if (isApiConfigured) {
        await postJson('/enquiries', form);
        setFeedback({ kind: 'success', text: 'Thanks — your project enquiry has been sent. We’ll be in touch soon.' });
      } else {
        try {
          localStorage.setItem('aivm-demo-enquiry', JSON.stringify({ ...form, savedAt: new Date().toISOString() }));
        } catch (error) {
          console.error('Unable to store demo enquiry.', error);
          throw new Error('Your browser could not save this demo enquiry. Please email us instead.');
        }
        setFeedback({ kind: 'success', text: 'Demo enquiry saved in this browser only. It has not been sent to our team.' });
      }
      setForm(initialForm);
    } catch (error) {
      console.error('Enquiry submission failed.', error);
      setFeedback({ kind: 'error', text: error instanceof Error ? error.message : 'Something went wrong. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  }

  return <><section className="page-hero contact-page-hero section-pad"><span className="eyebrow"><span className="eyebrow-mark">✳</span> GOOD THINGS START WITH A HELLO</span><div className="page-hero-row"><h1>What's on<br /><span>your mind?</span></h1><p>Share the big idea, the small question or the “we’re not sure where to start.” We’d love to hear about it.</p></div><span className="page-index">HELLO / LET'S MAKE SOMETHING</span></section><section className="contact-layout section-pad"><aside className="contact-aside"><span className="eyebrow">A HUMAN WILL REPLY</span><h2>Thoughtful work<br />starts with a<br /><span>conversation.</span></h2><p>Tell us a little about what you’re building. No pressure, no pitch deck required.</p><a className="contact-email" href="mailto:hello@aivideomarketing.example">hello@aivideomarketing.example <ArrowUpRight size={15} /></a><div className="contact-note"><span>01 / WHAT HAPPENS NEXT</span><p>We’ll read your note, ask any useful questions and come back with a good next step.</p></div></aside><form className="contact-form" onSubmit={submit}><div className="contact-form-heading"><span>PROJECT ENQUIRY</span><span>ALL FIELDS MARKED * ARE REQUIRED</span></div><div className="contact-field-grid"><label>Your name *<input autoComplete="name" required value={form.name} onChange={(event) => update('name', event.target.value)} placeholder="Name" /></label><label>Email address *<input type="email" autoComplete="email" required value={form.email} onChange={(event) => update('email', event.target.value)} placeholder="you@company.com" /></label><label>Company<input autoComplete="organization" value={form.company} onChange={(event) => update('company', event.target.value)} placeholder="Company name" /></label><label>Phone<input type="tel" autoComplete="tel" value={form.phone} onChange={(event) => update('phone', event.target.value)} placeholder="+1 (555) 000-0000" /></label><label>What can we help with? *<select required value={form.service} onChange={(event) => update('service', event.target.value)}><option value="" disabled>Select a service</option>{serviceOptions.map((option) => <option key={option}>{option}</option>)}</select></label><label>Budget range<select value={form.budget} onChange={(event) => update('budget', event.target.value)}><option value="">Select a range</option><option>Under $5,000</option><option>$5,000–$15,000</option><option>$15,000–$50,000</option><option>$50,000+</option><option>Still figuring it out</option></select></label><label className="field-full">Tell us about your project *<textarea required rows={5} maxLength={3000} value={form.description} onChange={(event) => update('description', event.target.value)} placeholder="What are you imagining? Who is it for? What would a great result look like?" /></label><label>Expected delivery date<input type="date" value={form.delivery} onChange={(event) => update('delivery', event.target.value)} /></label></div><div className="form-submit-row"><p>We’ll only use your information to respond to this enquiry.</p><button className="button button-accent" type="submit" disabled={submitting}>{submitting ? <><LoaderCircle className="spin" size={15} /> Sending…</> : <>Send your enquiry <ArrowUpRight size={15} /></>}</button></div>{feedback && <div className={`submit-feedback ${feedback.kind}`} role="status">{feedback.kind === 'success' && <Check size={15} />}{feedback.text}</div>}{!isApiConfigured && <p className="contact-demo-note">DEMO MODE — submissions are saved only in your browser and are not delivered to a team.</p>}</form></section></>;
}
