import { useState, type FormEvent } from 'react';
import { ArrowDownToLine, ArrowUpRight, LoaderCircle, RefreshCw, Sparkles } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { agents, sampleVideoUrl } from '../../data/content';
import { isApiConfigured } from '../../core/config';
import { requestVideo } from '../../services/video/generation';
import { Eyebrow } from '../../components/ui/Eyebrow';
import { usePageTitle } from '../../hooks/usePageTitle';

const styles = ['Cinematic', 'Product film', 'Documentary', 'Editorial', 'Social-first'];
const ratios = ['16:9', '9:16', '1:1'];

export function StudioPage() {
  usePageTitle('AI Video Studio');
  const [searchParams] = useSearchParams();
  const agentFromUrl = agents.find((agent) => agent.name === searchParams.get('agent'))?.name ?? agents[0].name;
  const [agent, setAgent] = useState(agentFromUrl);
  const [prompt, setPrompt] = useState(searchParams.get('prompt') ?? '');
  const [style, setStyle] = useState(styles[0]);
  const [ratio, setRatio] = useState(ratios[0]);
  const [duration, setDuration] = useState('30 seconds');
  const [quality, setQuality] = useState('Standard');
  const [generating, setGenerating] = useState(false);
  const [complete, setComplete] = useState(false);
  const [progress, setProgress] = useState(0);
  const [saved, setSaved] = useState(false);
  const [message, setMessage] = useState('');
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState('');

  const enhancePrompt = () => {
    if (!prompt.trim()) { setMessage('Add a starting idea before enhancing your prompt.'); return; }
    if (prompt.includes('Camera direction:')) { setMessage('Your prompt already has a creative direction.'); return; }
    setPrompt(`${prompt.trim()}\n\nCamera direction: deliberate, cinematic movement.\nLighting: soft, directional light with rich contrast.\nPacing: thoughtful opening, one memorable moment, confident finish.\nFormat: ${ratio}, ${duration}, ${style.toLowerCase()} style.`);
    setMessage('Prompt enhanced with a creative direction. Review and edit before using it.');
  };

  const generate = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!prompt.trim()) { setMessage('Describe your video idea to continue.'); return; }
    setMessage('');
    setComplete(false);
    setGeneratedVideoUrl('');
    setGenerating(true);
    setProgress(0);
    if (isApiConfigured) {
      try {
        setProgress(35);
        const result = await requestVideo({ agent, prompt, style, ratio, duration, quality });
        if (!result.videoUrl?.trim()) throw new Error('The generation service returned no video URL.');
        setGeneratedVideoUrl(result.videoUrl);
        setProgress(100);
        setComplete(true);
        setMessage(`Video ready${result.jobId ? ` · job ${result.jobId}` : ''}.`);
      } catch (error) {
        console.error('Video generation request failed.', error);
        setMessage(error instanceof Error ? error.message : 'Video generation failed. Please try again.');
      } finally {
        setGenerating(false);
      }
      return;
    }
    const startedAt = Date.now();
    const timer = window.setInterval(() => {
      const next = Math.min(100, Math.round(((Date.now() - startedAt) / 3600) * 100));
      setProgress(next);
      if (next >= 100) {
        window.clearInterval(timer);
        setGenerating(false);
        setGeneratedVideoUrl(sampleVideoUrl);
        setComplete(true);
      }
    }, 120);
  };

  const savePrompt = () => {
    try {
      localStorage.setItem('aivm-studio-draft', JSON.stringify({ agent, prompt, style, ratio, duration, quality }));
      setSaved(true);
      setMessage('Your prompt and settings are saved in this browser.');
    } catch (error) {
      console.error('Unable to save studio draft.', error);
      setMessage('Could not save your draft in this browser. Check storage permissions and try again.');
    }
  };

  return <><section className="page-hero studio-page-hero section-pad"><Eyebrow>YOUR CREATIVE PLAYGROUND</Eyebrow><div className="page-hero-row"><h1>Welcome to<br />the <span>studio.</span></h1><p>Shape a brief, explore a direction and see the workflow in action. It’s a demo today — made for your real generation backend tomorrow.</p></div><span className="demo-mode-badge"><span /> DEMO MODE / NO AI VIDEO GENERATED</span></section>
    <section className="studio-workspace section-pad"><div className="studio-form-column"><div className="studio-callout"><Sparkles size={16} /><span><strong>Demo mode is on.</strong> The preview is clearly labeled CC0 sample footage, not AI-generated output.</span></div><form className="studio-form" onSubmit={generate}><div className="form-section-title"><span>01</span><label htmlFor="studio-agent">Choose your creative agent</label></div><select id="studio-agent" value={agent} onChange={(event) => setAgent(event.target.value)}>{agents.map((item) => <option key={item.name}>{item.name}</option>)}</select><div className="form-section-title"><span>02</span><label htmlFor="studio-prompt">Describe the video you imagine</label></div><textarea id="studio-prompt" rows={6} value={prompt} onChange={(event) => setPrompt(event.target.value)} placeholder="A product film that makes everyday moments feel extraordinary…" required maxLength={1200} /><div className="prompt-toolbar"><span>{prompt.length} / 1200</span><button type="button" className="enhance-button" onClick={enhancePrompt}><Sparkles size={14} /> Enhance prompt</button></div><div className="form-options"><label>Visual style<select value={style} onChange={(event) => setStyle(event.target.value)}>{styles.map((item) => <option key={item}>{item}</option>)}</select></label><label>Aspect ratio<select value={ratio} onChange={(event) => setRatio(event.target.value)}>{ratios.map((item) => <option key={item}>{item}</option>)}</select></label><label>Duration<select value={duration} onChange={(event) => setDuration(event.target.value)}>{['15 seconds', '30 seconds', '60 seconds'].map((item) => <option key={item}>{item}</option>)}</select></label><label>Output quality<select value={quality} onChange={(event) => setQuality(event.target.value)}>{['Standard', 'High', 'Ultra'].map((item) => <option key={item}>{item}</option>)}</select></label></div><button className="button button-accent studio-generate" type="submit" disabled={generating}>{generating ? <><LoaderCircle className="spin" size={16} /> Preparing demo…</> : <>Generate video <ArrowUpRight size={16} /></>}</button>{message && <p className="form-feedback" role="status">{message}</p>}</form></div>
      <aside className="studio-preview"><div className="preview-heading"><div><Eyebrow>YOUR CANVAS</Eyebrow><h2>{complete ? (isApiConfigured ? 'Your video is ready.' : 'Demo preview ready.') : generating ? 'Setting the scene.' : 'The first frame.'}</h2></div><span className="preview-aspect">{ratio}</span></div><div className={`preview-screen${complete ? ' has-preview' : ''}`} style={{ aspectRatio: ratio === '9:16' ? '9 / 16' : ratio === '1:1' ? '1 / 1' : '16 / 9' }}>{complete ? <><video src={generatedVideoUrl} controls playsInline aria-label={isApiConfigured ? 'Generated video preview' : 'CC0 demo sample footage preview'} /><span className="sample-warning">{isApiConfigured ? 'BACKEND-GENERATED VIDEO' : 'SAMPLE FOOTAGE / NOT AI-GENERATED'}</span></> : generating ? <div className="preview-progress"><span className="studio-glow">✳</span><div className="progress-track"><span style={{ width: `${progress}%` }} /></div><p>{progress < 35 ? 'Reading your brief…' : progress < 75 ? 'Exploring a creative direction…' : 'Preparing demo preview…'} <strong>{progress}%</strong></p><span className="preview-demo-note">{isApiConfigured ? 'Waiting for your configured backend.' : 'No video is being generated in this demo.'}</span></div> : <div className="preview-empty"><span className="studio-glow">✳</span><span>YOUR IDEA, IN MOTION</span><small>Write a brief to see the demo experience</small></div>}</div><div className="preview-disclaimer"><span className="pulse-dot" /> {isApiConfigured ? 'CONNECTED BACKEND — VIDEO GENERATED BY YOUR SERVICE' : 'DEMO MODE — PREVIEW USES PUBLIC-DOMAIN FOOTAGE'}</div><div className="preview-actions"><button className="button button-outline" onClick={savePrompt}>{saved ? 'Saved in browser' : 'Save prompt'}</button><button className="button button-outline" onClick={() => { setComplete(false); setProgress(0); setSaved(false); setGeneratedVideoUrl(''); setMessage('Ready to explore another direction.'); }} disabled={!complete}><RefreshCw size={15} /> Regenerate</button></div>{isApiConfigured && complete ? <a className="download-note" href={generatedVideoUrl} download><ArrowDownToLine size={14} /> Download video</a> : <p className="download-note"><ArrowDownToLine size={14} /> Download is unavailable for this sample preview.</p>}</aside></section>
    <section className="studio-integration section-pad"><div><Eyebrow>BUILT FOR THE NEXT STEP</Eyebrow><h2>Bring your own<br /><span>generation engine.</span></h2></div><div><p>Connect a server-side provider behind the generation adapter. Keep API keys on your backend, return a job status and signed video URL, and this UI can grow into your real production workflow.</p><Link className="text-link" to="/contact">Talk through an integration <ArrowUpRight size={14} /></Link></div></section></>;
}
