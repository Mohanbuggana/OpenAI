import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { referenceServices } from '../../data/referenceServices';
import { usePageTitle } from '../../hooks/usePageTitle';
import { Eyebrow } from '../../components/ui/Eyebrow';

export function ServiceDetailPage() {
  const { slug } = useParams();
  const service = referenceServices.find((item) => item.slug === slug);
  usePageTitle(service?.title ?? 'Service');

  if (!service) {
    return (
      <section className="service-not-found section-pad">
        <Eyebrow>SERVICE / NOT FOUND</Eyebrow>
        <h1>That service isn't here.</h1>
        <Link className="text-link" to="/services"><ArrowLeft size={15} /> View all services</Link>
      </section>
    );
  }

  return (
    <>
      <section className="service-detail-hero section-pad">
        <nav className="service-breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span>/</span><Link to="/services">Services</Link><span>/</span><span aria-current="page">{service.title}</span>
        </nav>
        <div className="service-detail-hero-content">
          <div>
            <Eyebrow>CREATIVE PRACTICE / {String(referenceServices.indexOf(service) + 1).padStart(2, '0')}</Eyebrow>
            <h1>{service.title.split(' ').map((word, index) => index === service.title.split(' ').length - 1 ? <span key={word}>{word} </span> : `${word} `)}</h1>
            <p className="service-detail-lead">{service.summary}</p>
            <p className="service-detail-description">{service.description}</p>
            <div className="service-detail-actions"><Link className="button button-accent" to={`/contact?service=${encodeURIComponent(service.title)}`}>Talk about this service <ArrowUpRight size={15} /></Link><Link className="text-link" to="/services"><ArrowLeft size={14} /> All services</Link></div>
          </div>
          <div className="service-hero-art" aria-hidden="true"><div className="service-hero-orbit orbit-a" /><div className="service-hero-orbit orbit-b" /><span>{service.symbol}</span><small>IDEAS<br />INTO<br />ACTION</small><span className="service-hero-index">0{referenceServices.indexOf(service) + 1}</span></div>
        </div>
        <div className="service-hero-footer"><span>STRATEGY / CRAFT / DELIVERY</span><span>BUILT AROUND YOUR BUSINESS</span></div>
      </section>
      <section className="service-includes section-pad">
        <div className="service-section-heading"><div><Eyebrow>THE SCOPE / BUILT AROUND YOU</Eyebrow><h2>What we<br /><span>can take on.</span></h2></div><p>Start with one focused need or bring several disciplines together under a single brief and team.</p></div>
        <div className="service-includes-grid">{service.includes.map((item, index) => <article key={item.title}><span className="service-includes-index">0{index + 1}</span><h3>{item.title}</h3><p>{item.description}</p><Check size={15} aria-hidden="true" /></article>)}</div>
      </section>
      <section className="service-process section-pad">
        <div className="service-section-heading"><div><Eyebrow>A CLEAR PATH / SHARED OWNERSHIP</Eyebrow><h2>How we<br /><span>work together.</span></h2></div><p>Each engagement is shaped to the work, with clear decisions, regular feedback and a focus on useful outcomes.</p></div>
        <div className="service-process-grid">{service.process.map((step, index) => <article key={step.title}><span className="service-process-number">0{index + 1}</span><h3>{step.title}</h3><p>{step.description}</p>{index < service.process.length - 1 && <ArrowRight className="service-process-arrow" size={17} aria-hidden="true" />}</article>)}</div>
      </section>
      <section className="service-faq section-pad">
        <div><Eyebrow>GOOD QUESTIONS / STRAIGHT ANSWERS</Eyebrow><h2>Before we<br /><span>get started.</span></h2><p>Every brief is different. If you have a question that isn't covered here, send it our way.</p><Link className="text-link" to={`/contact?service=${encodeURIComponent(service.title)}`}>Ask us directly <ArrowUpRight size={14} /></Link></div>
        <div className="service-faq-list">{service.faqs.map((faq, index) => <details key={faq.question} open={index === 0}><summary><span>0{index + 1}</span>{faq.question}<span className="faq-toggle">+</span></summary><p>{faq.answer}</p></details>)}</div>
      </section>
      <section className="service-detail-cta"><Eyebrow>ONE GOOD CONVERSATION CAN BE A START</Eyebrow><h2>Have a {service.title.toLowerCase()}<br /><span>brief in mind?</span></h2><p>Tell us what you’re trying to move. We’ll help shape a useful next step.</p><Link className="button button-light" to={`/contact?service=${encodeURIComponent(service.title)}`}>Start a conversation <ArrowUpRight size={15} /></Link></section>
    </>
  );
}
