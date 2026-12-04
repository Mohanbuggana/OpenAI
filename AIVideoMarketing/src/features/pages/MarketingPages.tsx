import { useMemo, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, CirclePlay, Search, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { agents, capabilities, categories, projects, services, testimonials, videos, type DemoVideo } from '../../data/content';
import { VideoCard } from '../../components/video/VideoCard';
import { VideoModal } from '../../components/video/VideoModal';
import { Eyebrow } from '../../components/ui/Eyebrow';
import { usePageTitle } from '../../hooks/usePageTitle';
import { referenceServices } from '../../data/referenceServices';

const heroImage = 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=2000&q=90';

export function HomePage() {
  usePageTitle('Ideas in motion');
  const [activeVideo, setActiveVideo] = useState<DemoVideo | null>(null);
  return (
    <>
      <section className="home-hero">
        <div className="hero-visual" style={{ backgroundImage: `url("${heroImage}")` }} />
        <div className="hero-shade" />
        <div className="hero-content">
          <Eyebrow>CREATIVE STUDIO FOR WHAT'S NEXT</Eyebrow>
          <h1>Transform Your Ideas Into <span>Intelligent</span> Video Experiences</h1>
          <p>AI-powered production. Human-first storytelling. One creative partner to take your next big idea from “what if” to “wow.”</p>
          <div className="hero-actions"><Link className="button button-accent" to="/portfolio">Explore Our Work <ArrowUpRight size={16} /></Link><Link className="button button-ghost" to="/contact">Start Your Project <ArrowRight size={15} /></Link></div>
          <div className="hero-caption"><span className="caption-line" /> FROM FIRST THOUGHT TO FINAL FRAME <span className="caption-number">01 / 04</span></div>
        </div>
        <Link className="hero-scroll" to="/services"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></Link>
        <div className="hero-index">AI VIDEO · BRAND STORY · CREATIVE TECH</div>
      </section>
      <section className="intro-strip section-pad">
        <div className="intro-label"><Eyebrow>THE SHORT VERSION</Eyebrow><span>CREATIVITY × TECHNOLOGY</span></div>
        <p>We make <span>ambitious video</span> more possible — pairing human creativity with AI tools to help brands tell stories that stay with you.</p>
        <Link className="round-link" to="/about" aria-label="Learn about us"><ArrowUpRight size={19} /></Link>
      </section>
      <section className="home-feature section-pad">
        <div className="section-heading"><div><Eyebrow>01 — WHAT WE BRING</Eyebrow><h2>Make something<br />worth <span>feeling.</span></h2></div><p>Good work starts with a good question. We bring the right people, tools and ideas together to answer it.</p></div>
        <div className="capability-grid">{capabilities.map((item, index) => <article className="capability-card" key={item.title}><span className="capability-index">0{index + 1}</span><span className="capability-symbol">{['✳', '↗', '◉'][index]}</span><h3>{item.title}</h3><p>{item.text}</p><Link to={index === 0 ? '/agents' : '/services'}>Explore capability <ArrowUpRight size={14} /></Link></article>)}</div>
      </section>
      <section className="home-services section-pad">
        <div className="section-heading"><div><Eyebrow>02 — OUR SERVICES</Eyebrow><h2>One studio.<br /><span>Many possibilities.</span></h2></div><Link className="text-link" to="/services">All services <ArrowUpRight size={15} /></Link></div>
        <div className="service-list">{services.slice(0, 5).map((service, index) => <Link className="service-row" to="/services" key={service.title}><span className="service-count">0{index + 1}</span><span className="service-icon">{service.icon}</span><span className="service-name">{service.title}</span><span className="service-summary">{service.text}</span><ArrowUpRight size={17} /></Link>)}</div>
      </section>
      <section className="home-reel section-pad">
        <div className="section-heading"><div><Eyebrow>03 — SELECTED DEMOS</Eyebrow><h2>Ideas look good<br /><span>in motion.</span></h2></div><Link className="text-link" to="/demo-videos">Browse all demos <ArrowUpRight size={15} /></Link></div>
        <div className="featured-reel"><button className="featured-reel-image" onClick={() => setActiveVideo(videos[8])} style={{ backgroundImage: `url("${videos[8].image}")` }} aria-label="Play featured cinematic sample"><span className="large-play"><CirclePlay size={50} strokeWidth={1.2} /></span><span className="reel-tag">FEATURED CONCEPT / 01</span><span className="reel-foot">CC0 SAMPLE FOOTAGE</span></button><div className="featured-reel-info"><span className="eyebrow">CINEMATIC AI · CREATIVE CONCEPT</span><h3>A world of<br /><span>possibility.</span></h3><p>Explore a cinematic direction for a brand story that puts imagination in the frame. Preview includes public-domain sample footage.</p><Link to="/demo-videos" className="text-link">Explore demo videos <ArrowRight size={15} /></Link><span className="reel-edition">AIVM<br />DEMO<br />001</span></div></div>
      </section>
      <section className="home-studio section-pad"><div className="studio-copy"><Eyebrow>04 — TRY THE STUDIO</Eyebrow><h2>Your next idea<br />starts <span>right here.</span></h2><p>Give our AI Studio demo a brief and explore a creative direction. A real generation service can be connected when your backend is ready.</p><Link className="button button-accent" to="/studio">Explore AI Studio <ArrowUpRight size={16} /></Link></div><div className="studio-art"><div className="studio-orbit orbit-one" /><div className="studio-orbit orbit-two" /><div className="studio-glow">✳</div><div className="studio-art-label">CREATIVE INTELLIGENCE<br /><span>HUMAN IDEAS, AMPLIFIED</span></div><div className="studio-floater floater-one">01 / IMAGINE</div><div className="studio-floater floater-two">02 / MAKE</div><div className="studio-floater floater-three">03 / MOVE</div></div></section>
      <section className="home-testimonials section-pad"><div className="section-heading"><div><Eyebrow>05 — ILLUSTRATIVE TESTIMONIALS</Eyebrow><h2>Good work.<br /><span>Good people.</span></h2></div><span className="quote-glyph">“</span></div><p className="testimonial-disclaimer">Sample quotes and client profiles are illustrative, not real testimonials.</p><div className="testimonial-grid">{testimonials.map((item) => <figure key={item.name} className="testimonial"><blockquote>“{item.quote}”</blockquote><figcaption><span className="avatar">{item.name.slice(-2)}</span><span><strong>{item.name}</strong><small>{item.role}</small></span><span className="testimonial-stars">✳ ✳ ✳</span></figcaption></figure>)}</div></section>
      <section className="home-cta"><div className="cta-star">✳</div><Eyebrow>YOUR MOVE</Eyebrow><h2>Let's make<br /><span>something matter.</span></h2><p>Tell us what you’re imagining. We’ll bring a few ideas of our own.</p><Link className="button button-light" to="/contact">Start a conversation <ArrowUpRight size={16} /></Link><span className="cta-side">HELLO@AIVIDEOMARKETING.EXAMPLE</span></section>
      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </>
  );
}

export function VideosPage() {
  usePageTitle('Demo videos');
  const [activeVideo, setActiveVideo] = useState<DemoVideo | null>(null);
  const [category, setCategory] = useState<string>('All work');
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => videos.filter((video) => {
    const matchesCategory = category === 'All work' || video.category === category;
    const haystack = `${video.title} ${video.description} ${video.category}`.toLowerCase();
    return matchesCategory && haystack.includes(query.toLowerCase().trim());
  }), [category, query]);
  const featured = videos[8];
  return (
    <><section className="page-hero section-pad"><Eyebrow>THE WORK / THE PLAY</Eyebrow><div className="page-hero-row"><h1>Stories made<br />to <span>move.</span></h1><p>Explore creative directions across formats and industries. Each preview plays real public-domain sample footage — these are concepts, not commissioned client work.</p></div><span className="page-index">01 — 10 / DEMO LIBRARY</span></section>
      <section className="video-library section-pad"><div className="library-feature"><div className="library-feature-image" style={{ backgroundImage: `url("${featured.image}")` }}><span className="feature-label">EDITOR'S PICK / 01</span><button className="large-play" onClick={() => setActiveVideo(featured)} aria-label={`Play ${featured.title}`}><CirclePlay size={52} strokeWidth={1.2} /></button><span className="feature-footnote">CC0 PUBLIC-DOMAIN FOOTAGE</span></div><div className="library-feature-copy"><Eyebrow>FEATURED CREATIVE DIRECTION</Eyebrow><h2>{featured.title}</h2><p>{featured.description} See how a cinematic idea can set a brand’s visual world in motion.</p><button className="text-link" onClick={() => setActiveVideo(featured)}>Play sample <ArrowRight size={15} /></button></div></div>
        <div className="library-toolbar"><label className="search-field"><Search size={16} /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search videos, formats, ideas…" aria-label="Search demo videos" /></label><span className="result-count">{filtered.length.toString().padStart(2, '0')} CONCEPTS</span></div>
        <div className="category-filters" aria-label="Filter demos by category">{categories.map((item) => <button key={item} className={category === item ? 'filter-chip active' : 'filter-chip'} onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>)}</div>
        {filtered.length ? <div className="video-grid">{filtered.map((video) => <VideoCard key={video.id} video={video} onPlay={setActiveVideo} />)}</div> : <div className="empty-state"><Search size={22} /><h3>No matching concepts.</h3><p>Try a different search or category.</p><button className="text-link" onClick={() => { setCategory('All work'); setQuery(''); }}>Clear filters <ArrowRight size={14} /></button></div>}
        <p className="asset-disclosure">PLAYBACK NOTE — Demo players use the same CC0 flower footage from MDN. Durations shown are suggested creative-concept lengths, not the sample clip runtime. Thumbnails are illustrative creative boards, not screenshots from these videos or finished client work.</p>
      </section><VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} /></>
  );
}

export function ServicesPage() {
  usePageTitle('Services');
  const [activeVideo, setActiveVideo] = useState<DemoVideo | null>(null);
  return <>
    <section className="page-hero section-pad"><Eyebrow>WHAT WE DO / HOW WE DO IT</Eyebrow><div className="page-hero-row"><h1>Tools for<br /><span>what's next.</span></h1><p>Creative, communications and technology practices under one roof. Bring one focused brief or connect the disciplines around a bigger ambition.</p></div><span className="page-index">14 PRACTICES / ONE CONNECTED TEAM</span></section>
    <section className="services-page section-pad"><div className="services-intro"><span>AI VIDEO & MARKETING<br />BUILT FOR THE NEXT BRIEF.</span><p>From AI video and agent workflows to digital campaigns and product engineering, we shape each engagement around your goals and team.</p></div><div className="service-cards">{services.map((service, index) => { const video = videos.find((entry) => entry.category === service.category) ?? videos[index]; return <article className="service-detail-card" key={service.title}><span className="service-card-top"><span>AI / 0{index + 1}</span><span className="service-detail-icon">{service.icon}</span></span><h2>{service.title}</h2><p>{service.text}</p><ul>{service.points.map((point) => <li key={point}><Check size={14} />{point}</li>)}</ul><div className="service-card-actions"><button onClick={() => setActiveVideo(video)} className="text-link">See related demo <CirclePlay size={15} /></button><Link className="text-link" to={`/contact?service=${encodeURIComponent(service.title)}`}>Get a quote <ArrowUpRight size={15} /></Link></div></article>; })}</div></section>
    <section className="extended-services section-pad"><div className="section-heading"><div><Eyebrow>MORE WAYS TO MOVE YOUR BUSINESS</Eyebrow><h2>Six practices.<br /><span>One connected team.</span></h2></div><p>Each practice can stand on its own. Bring the right combination together around your next challenge.</p></div><div className="extended-service-grid">{referenceServices.map((service, index) => <Link className="extended-service-card" to={`/services/${service.slug}`} key={service.slug}><span className="extended-service-top"><span>0{index + 1} / PRACTICE</span><span>{service.symbol}</span></span><h3>{service.title}</h3><p>{service.summary}</p><span className="extended-service-link">Explore this service <ArrowUpRight size={14} /></span></Link>)}</div></section>
    <section className="process-band section-pad"><Eyebrow>THE PROCESS / SIMPLE BY DESIGN</Eyebrow><div className="process-grid">{[['01', 'Listen', 'Get clear on the opportunity, the audience and what success looks like.'], ['02', 'Imagine', 'Find the creative territory and build a story worth telling.'], ['03', 'Make', 'Bring it to life with the right mix of craft, tools and iteration.'], ['04', 'Move', 'Deliver across the formats and channels where your story belongs.']].map(([number, title, body]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section>
    <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
  </>;
}

export function AgentsPage() {
  usePageTitle('AI agents');
  return <><section className="page-hero section-pad"><Eyebrow>A CREATIVE TEAM, WITH EXTRA BRAINS</Eyebrow><div className="page-hero-row"><h1>Meet your<br /><span>AI sidekicks.</span></h1><p>Specialist assistants to help your team move from blank page to better ideas. Built for collaboration, not autopilot.</p></div><span className="page-index">06 SPECIALISTS / YOUR CREATIVE CREW</span></section><section className="agents-page section-pad"><div className="agents-note"><Sparkles size={16} /><span>These agents are concept demonstrations. No external AI model is contacted in this demo.</span></div><div className="agent-grid">{agents.map((agent, index) => <article className="agent-card" key={agent.name}><div className="agent-card-head"><span className="agent-index">AGENT / 0{index + 1}</span><span className="agent-mark">{agent.mark}</span></div><h2>{agent.name}</h2><p>{agent.description}</p><ul>{agent.abilities.map((ability) => <li key={ability}>{ability}</li>)}</ul><div className="agent-prompt"><span>TRY A PROMPT</span><p>“{agent.prompt}”</p></div><Link className="agent-cta" to={`/studio?agent=${encodeURIComponent(agent.name)}&prompt=${encodeURIComponent(agent.prompt)}`}>Try in the studio <ArrowUpRight size={15} /></Link></article>)}</div></section><section className="agents-footer-cta section-pad"><div><Eyebrow>HUMANS IN THE LOOP, ALWAYS</Eyebrow><h2>Good tools make<br />good teams <span>better.</span></h2></div><Link className="button button-accent" to="/contact">Build your AI workflow <ArrowUpRight size={15} /></Link></section></>;
}

export function PortfolioPage() {
  usePageTitle('Selected work');
  const [activeVideo, setActiveVideo] = useState<DemoVideo | null>(null);
  return <><section className="page-hero section-pad"><Eyebrow>SELECTED CREATIVE DIRECTIONS</Eyebrow><div className="page-hero-row"><h1>Good ideas<br />in <span>good company.</span></h1><p>A collection of concept boards for brand films, campaigns and content systems. Every project shown here is illustrative work, made for this demo.</p></div><span className="page-index">CONCEPTS / 2024—26</span></section><section className="portfolio-page section-pad"><div className="portfolio-intro"><span>DIFFERENT STORIES.<br />A SHARED CURIOSITY.</span><p>From product launches to culture-shifting campaigns, we start by understanding what matters — then find the right way to make it move.</p></div><div className="portfolio-grid">{projects.map((project, index) => { const video = { ...videos[index], title: project.title, description: project.summary, image: project.image }; return <article className={`project-card project-card-${index + 1}`} key={project.title}><button className="project-image" style={{ backgroundImage: `url("${project.image}")` }} onClick={() => setActiveVideo(video)} aria-label={`Preview concept: ${project.title}`}><span className="project-play"><CirclePlay size={38} strokeWidth={1.1} /></span><span className="project-number">CONCEPT / 0{index + 1}</span></button><div className="project-meta"><div><span>{project.industry}</span><h2>{project.title}</h2><p>{project.summary}</p></div><button className="round-link" onClick={() => setActiveVideo(video)} aria-label={`Play sample for ${project.title}`}><ArrowUpRight size={17} /></button></div></article>; })}</div><p className="asset-disclosure">All portfolio entries are fictional creative concepts for demonstration purposes, not client endorsements or completed engagements.</p></section><VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} /></>;
}

export function AboutPage() {
  usePageTitle('About the studio');
  return <><section className="page-hero section-pad"><Eyebrow>A LITTLE ABOUT US</Eyebrow><div className="page-hero-row"><h1>Curious by<br /><span>nature.</span></h1><p>We’re an independent creative studio exploring what happens when human imagination meets new technology.</p></div><span className="page-index">HUMAN IDEAS / INTELLIGENT TOOLS</span></section><section className="about-story section-pad"><div className="about-statement"><Eyebrow>WHY WE'RE HERE</Eyebrow><h2>AI is the medium.<br /><span>People are the point.</span></h2></div><div className="about-body"><p>We believe the best technology doesn’t make creativity feel less human. It gives good people more room to think, make and share ideas that matter.</p><p>So we bring strategy, storytelling and AI-enabled production into one collaborative studio — helping ambitious teams turn their next idea into something real.</p><Link className="text-link" to="/services">How we work <ArrowRight size={15} /></Link></div></section><section className="about-values section-pad"><Eyebrow>THE WAY WE SEE IT</Eyebrow><div className="value-grid">{[['01', 'Human first', 'People, perspective and a little bit of feeling come before the process.'], ['02', 'Curiosity always', 'We ask better questions, explore new tools and stay open to surprise.'], ['03', 'Make it matter', 'The aim is never more content. It’s work with a reason to exist.']].map(([n, title, text]) => <article key={n}><span>{n}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section><section className="home-cta"><div className="cta-star">✳</div><Eyebrow>GOOD THINGS START WITH A HELLO</Eyebrow><h2>Tell us what<br /><span>you're thinking.</span></h2><Link className="button button-light" to="/contact">Start a conversation <ArrowUpRight size={16} /></Link></section></>;
}
