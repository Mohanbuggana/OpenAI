export const sampleVideoUrl = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

export const categories = [
  'All work',
  'AI Agent Demonstrations',
  'AI Product Advertisements',
  'Corporate and Business Videos',
  'Social Media Reels',
  'AI Explainer Videos',
  'Video Editing Demonstrations',
  'AI Marketing Campaigns',
  'Event Promotional Videos',
  'Cinematic AI Videos',
  'AI Avatar Videos',
] as const;

export type VideoCategory = (typeof categories)[number];
export type DemoVideo = {
  id: string;
  title: string;
  description: string;
  category: Exclude<VideoCategory, 'All work'>;
  duration: string;
  image: string;
};

const image = (id: string, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const videos: DemoVideo[] = [
  { id: 'agent', title: 'The always-on brand assistant', description: 'A concept for bringing a helpful AI agent to life.', category: 'AI Agent Demonstrations', duration: '0:18', image: image('photo-1485827404703-89b55fcc595e') },
  { id: 'product', title: 'A brighter kind of launch', description: 'A product-film direction with a tactile, premium finish.', category: 'AI Product Advertisements', duration: '0:24', image: image('photo-1490312278390-ab64016e0aa9') },
  { id: 'business', title: 'Built around better ideas', description: 'A cinematic brand-story concept for a modern team.', category: 'Corporate and Business Videos', duration: '0:30', image: image('photo-1497366754035-f200968a6e72') },
  { id: 'reel', title: 'A moment worth sharing', description: 'A punchy, vertical-first direction for social.', category: 'Social Media Reels', duration: '0:15', image: image('photo-1534528741775-53994a69daeb') },
  { id: 'explain', title: 'Complex, made clear', description: 'A friendly visual approach to explaining what matters.', category: 'AI Explainer Videos', duration: '0:22', image: image('photo-1451187580459-43490279c0fa') },
  { id: 'edit', title: 'The art of the cut', description: 'A before-and-after editing treatment concept.', category: 'Video Editing Demonstrations', duration: '0:20', image: image('photo-1492619375914-88005aa9e8fb') },
  { id: 'campaign', title: 'One story, everywhere', description: 'A multi-channel campaign direction built to travel.', category: 'AI Marketing Campaigns', duration: '0:28', image: image('photo-1531058020387-3be344556be6') },
  { id: 'event', title: 'Make the night unforgettable', description: 'A high-energy promo concept for a live event.', category: 'Event Promotional Videos', duration: '0:19', image: image('photo-1506157786151-b8491531f063') },
  { id: 'cinema', title: 'A world of possibility', description: 'A cinematic visual exploration, made for big screens.', category: 'Cinematic AI Videos', duration: '0:26', image: image('photo-1470770841072-f978cf4d019e') },
  { id: 'avatar', title: 'A more personal welcome', description: 'A natural, approachable AI presenter concept.', category: 'AI Avatar Videos', duration: '0:17', image: image('photo-1531123897727-8f129e1688ce') },
];

export const services = [
  { title: 'AI Agent Development', icon: '✳', text: 'Purpose-built agents that turn repetitive work into remarkable experiences.', points: ['Workflow-aware assistants', 'Human-in-the-loop design', 'Secure, scalable integrations'], category: 'AI Agent Demonstrations' },
  { title: 'AI Video Production', icon: '◉', text: 'From first spark to final frame, create ambitious video with an intelligent process.', points: ['Concept & creative direction', 'AI-assisted production', 'Multi-format delivery'], category: 'Cinematic AI Videos' },
  { title: 'Professional Video Editing', icon: '⌁', text: 'Shape every cut, sound and story beat into work people want to watch.', points: ['Story-led editing', 'Motion graphics & sound', 'Color and finishing'], category: 'Video Editing Demonstrations' },
  { title: 'Video Streaming Solutions', icon: '⌘', text: 'Deliver reliable, polished video experiences wherever your audience is.', points: ['Live & on-demand strategy', 'Platform-ready delivery', 'Performance optimization'], category: 'Corporate and Business Videos' },
  { title: 'Custom AI Solutions', icon: '✺', text: 'Connect your ideas, systems and content with AI that fits your business.', points: ['Discovery & prototyping', 'Tailored AI workflows', 'Integration planning'], category: 'AI Explainer Videos' },
  { title: 'AI Marketing Automation', icon: '↗', text: 'Make campaign operations more thoughtful, measurable and repeatable.', points: ['Campaign workflows', 'Content intelligence', 'Reporting & iteration'], category: 'AI Marketing Campaigns' },
  { title: 'Digital Marketing', icon: '◎', text: 'Bring strategy, creative and performance together across every channel.', points: ['Audience & channel strategy', 'Campaign creative', 'Growth optimization'], category: 'AI Product Advertisements' },
  { title: 'Social Media Content', icon: '▣', text: 'Give every scroll-stopping idea the format and rhythm it deserves.', points: ['Short-form video systems', 'Platform-native edits', 'Content calendars'], category: 'Social Media Reels' },
];

export const agents = [
  { name: 'Video Creator Agent', mark: '✳', description: 'Turns a rough brief into a clear, compelling video concept.', abilities: ['Story outlines', 'Scene-by-scene plans', 'Creative variations'], prompt: 'Create a 30-second launch film for a sustainable skincare brand. Warm light, tactile details, confident and calm.' },
  { name: 'Video Editor Agent', mark: '⌁', description: 'Helps shape footage into a tighter story and a more polished finish.', abilities: ['Edit notes', 'Platform cut-downs', 'Caption suggestions'], prompt: 'Suggest an energetic 15-second social cut from a founder interview. Keep one memorable quote and add a strong opening.' },
  { name: 'AI Marketing Agent', mark: '↗', description: 'Connects audience insight with practical campaign directions.', abilities: ['Campaign concepts', 'Audience angles', 'Channel adaptations'], prompt: 'Build a three-part video campaign for a new productivity app aimed at small creative teams.' },
  { name: 'Social Media Agent', mark: '◎', description: 'Keeps your social video ideas native, consistent and in motion.', abilities: ['Reel hooks', 'Content calendars', 'Format adaptations'], prompt: 'Write five short video hooks for a neighborhood coffee shop introducing its new seasonal menu.' },
  { name: 'AI Business Assistant', mark: '◈', description: 'Makes everyday business communication clearer and more useful.', abilities: ['Brief organization', 'Meeting summaries', 'Workflow ideas'], prompt: 'Turn these project notes into a concise video brief with audience, key message and next steps.' },
  { name: 'AI Content Generator', mark: '✦', description: 'Finds fresh ways to say the right thing across your content.', abilities: ['Scripts & captions', 'Tone variations', 'Content repurposing'], prompt: 'Write a friendly 20-second explainer script about how a heat pump works, without technical jargon.' },
];

export const projects = [
  { title: 'A softer kind of science', industry: 'Wellness · Brand film', image: image('photo-1540555700478-4be289fbecef'), summary: 'A calm, sensory-first campaign direction for a modern wellness brand.' },
  { title: 'Tomorrow, made tangible', industry: 'Technology · Product launch', image: image('photo-1518770660439-4636190af475'), summary: 'A product storytelling concept designed to make emerging technology feel human.' },
  { title: 'The city after dark', industry: 'Culture · Event campaign', image: image('photo-1519608487953-e999c86e7455'), summary: 'A vivid event promo direction built to build anticipation across social.' },
  { title: 'Good energy travels', industry: 'Climate · Social series', image: image('photo-1473341304170-971dccb5ac1e'), summary: 'A short-form content system celebrating the people building a cleaner future.' },
  { title: 'Made for the everyday', industry: 'Consumer · Product film', image: image('photo-1494438639946-1ebd1d20bf85'), summary: 'A crisp, considered creative direction for a design-led home essentials launch.' },
  { title: 'A better way to begin', industry: 'Education · Explainer', image: image('photo-1509062522246-3755977927d7'), summary: 'A people-first explainer concept that makes a new learning platform approachable.' },
];

export const testimonials = [
  { quote: 'They made a complicated idea feel instantly human. The process was thoughtful from the first conversation to the final frame.', name: 'Illustrative Client 01', role: 'Sample testimonial · not a real client' },
  { quote: 'A rare mix of creative ambition and practical delivery. We left with a story and a system we can keep building on.', name: 'Illustrative Client 02', role: 'Sample testimonial · not a real client' },
];

export const capabilities = [
  { title: 'Creative intelligence', text: 'Human-led ideas, amplified by the right AI tools.' },
  { title: 'One connected story', text: 'From a single film to a whole family of formats.' },
  { title: 'Built for real outcomes', text: 'Creative choices shaped around your business goals.' },
];
