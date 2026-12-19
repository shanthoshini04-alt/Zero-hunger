import { useEffect, useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';

const paths = {
  sprout: 'M12 22v-9m0 3C12 8 7 5 2 5c0 6 3 10 10 10m0-1c0-7 4-10 10-10 0 6-4 10-10 10',
  home: 'm3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
  rack: 'M4 3v18M20 3v18M4 9h16M4 16h16m-9-7V5m2 11v-4m-3 8v-1',
  spark: 'M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2z',
  user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m12-13a4 4 0 1 1-8 0 4 4 0 0 1 8 0z',
  bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  chevron: 'm9 18 6-6-6-6',
  down: 'm6 9 6 6 6-6',
  up: 'm3 17 6-6 4 4 7-8m-5 0h5v5',
  drop: 'M12 2S5 10 5 15a7 7 0 0 0 14 0c0-5-7-13-7-13z',
  basket: 'm3 10 2 10h14l2-10H3zm4 0 5-7 5 7m-7 4v3m4-3v3',
  plus: 'M12 5v14M5 12h14',
  leaf: 'M20 4C10 2 4 6 4 13a6 6 0 0 0 6 6c7 0 11-6 10-15zM3 21l11-11',
  people: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4M13 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0zm5-4a4 4 0 0 1 0 8',
  check: 'm5 12 4 4L19 6',
  close: 'm6 6 12 12M18 6 6 18',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2m0 5a7 7 0 1 1-14 0 7 7 0 0 1 14 0z',
  pin: 'M12 22s7-7 7-13a7 7 0 1 0-14 0c0 6 7 13 7 13zm0-10a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  send: 'm22 2-7 20-4-9-9-4 20-7zM11 13 22 2',
  refresh: 'M20 11a8 8 0 0 0-14-5L3 9m0-6v6h6m-5 4a8 8 0 0 0 14 5l3-3m0 6v-6h-6',
  heart: 'M20 5a5 5 0 0 0-8 2 5 5 0 1 0-8 6l8 8 8-8a5 5 0 0 0 0-8z',
};
type IconName = keyof typeof paths;
function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}

const crops = {
  'Butterhead Lettuce': { days: 35, care: 'Give lettuce 4–6 hours of gentle light and keep roots evenly moist. Pick outer leaves first.', color: '#65a746' },
  'Sweet Basil': { days: 30, care: 'Give basil 6–8 hours of light and pinch the tips above a pair of leaves for bushier growth.', color: '#33905a' },
  'Cherry Tomato': { days: 65, care: 'Give tomatoes 6–8 hours of direct sunlight. Add a stake or trellis and keep watering consistent.', color: '#db6651' },
  Spinach: { days: 32, care: 'Grow spinach in cooler conditions with 4–6 hours of light. Harvest the outer leaves when full sized.', color: '#45804e' },
};
type Crop = keyof typeof crops;
type Plant = { id: number; crop: Crop; tray: number; planted: string; progress: number; watered?: boolean };
const day = (offset = 0) => { const d = new Date(); d.setDate(d.getDate() + offset); return d; };
const dateLabel = (d: Date) => d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
const dateInput = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const plantedDate = (value: string) => new Date(`${value}T12:00:00`);
const startPlants: Plant[] = [100, 100, 100, 100, 88, 79, 72, 63, 57, 48, 37, 23].map((progress, i) => ({
  id: i, crop: (Object.keys(crops) as Crop[])[i % 4], tray: (i % 3) + 1,
  progress, planted: dateInput(day(-Math.round(progress * Object.values(crops)[i % 4].days / 100))), watered: i > 2,
}));
const nav = [['Home', 'home'], ['My Farm', 'rack'], ['Assistant', 'spark'], ['Profile', 'user']] as const;
type Page = (typeof nav)[number][0] | 'Community' | 'Sustainability';
type Post = { id: number; name: string; group: string; text: string; image?: string; likes: number; liked?: boolean };
const seedPosts: Post[] = [
  { id: 1, name: 'Maya Chen', group: 'Balcony grower', text: 'Our first rooftop lettuce harvest! Start with leafy greens if you’re new to growing. They’re quick to harvest and don’t take up much space.', image: '/rooftop.webp', likes: 12 },
  { id: 2, name: 'Garden Club', group: 'School community', text: 'We assigned each class a tray to look after. Comparing their growth journals every Friday has been the best part!', likes: 8 },
];
const box = 'rounded-[20px] border border-line bg-white shadow-[0_2px_5px_#183b2b06]';
const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-forest px-4 py-2 text-sm font-bold text-white hover:bg-ink';
const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line bg-white px-4 py-2 text-sm font-bold hover:bg-[#ebf4e9]';
const field = 'min-h-11 w-full rounded-xl border border-[#aabcae] bg-white px-3 py-2 text-sm';
function Badge({ icon, color = 'bg-[#e7f3e5] text-[#286044]' }: { icon: IconName; color?: string }) {
  return <span className={`grid size-11 shrink-0 place-items-center rounded-[13px] ${color}`}><Icon name={icon} /></span>;
}
function Photo({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [failed, fail] = useState(false);
  return failed ? <div className={`${className} grid place-items-center bg-[#244b32] text-white`} role="img" aria-label={alt}><Icon name="sprout" size={36} /></div> : <img className={className} src={src} alt={alt} onError={() => fail(true)} />;
}
function PlantArt({ crop }: { crop: Crop }) {
  return <svg viewBox="0 0 64 64" aria-hidden="true" className="size-full"><circle cx="32" cy="32" r="30" fill="#e9f2df"/><path d="M32 49V23" stroke="#436744" strokeWidth="3" strokeLinecap="round"/><path d="M32 37C14 39 10 23 13 18c13-2 21 6 19 19ZM32 32c-4-13 5-21 18-21 4 10-5 22-18 21Z" fill={crop === 'Cherry Tomato' ? '#598948' : crops[crop].color}/><path d="M31 35 19 24m14 5 11-12" stroke="#e1efc8" strokeWidth="1.4" fill="none"/>{crop === 'Cherry Tomato' && <><circle cx="24" cy="42" r="7" fill={crops[crop].color}/><circle cx="39" cy="40" r="8" fill="#d65a43"/></>}<path d="M23 49h18l-3 8H26z" fill="#ac7854"/></svg>;
}
function Modal({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { const el = dialog.current; el?.showModal(); return () => el?.close(); }, []);
  return <dialog ref={dialog} aria-labelledby="modal-title" onCancel={(e) => { e.preventDefault(); close(); }} onClick={(e) => { if (e.target === e.currentTarget) close(); }} className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-md overflow-auto rounded-3xl border border-line bg-white p-5 text-ink shadow-xl backdrop:bg-[#102f25]/55 sm:p-6">
    <div className="mb-4 flex items-center justify-between gap-3"><h2 id="modal-title" className="font-display text-xl font-extrabold">{title}</h2><button aria-label="Close dialog" onClick={close} className="grid size-11 shrink-0 place-items-center rounded-xl hover:bg-paper"><Icon name="close" /></button></div>{children}
  </dialog>;
}
function Heading({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: ReactNode }) {
  return <div className="mb-5 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-2 text-sm font-bold tracking-wide text-forest">{eyebrow}</p><h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1><p className="mt-2 text-sm text-muted sm:text-base">{description}</p></div>{action}</div>;
}
function Stat({ name, icon, value, note, color }: { name: string; icon: IconName; value: string; note: string; color?: string }) {
  return <div className={`${box} flex items-start gap-3.5 p-4 sm:p-5`}><Badge icon={icon} color={color} /><div><p className="text-sm font-semibold text-muted">{name}</p><p className="mt-1 font-display text-[29px] leading-tight font-extrabold tracking-tight">{value}</p><p className="mt-1 text-sm text-muted">{note}</p></div></div>;
}
function Growth({ plants, period, setPeriod }: { plants: Plant[]; period: number; setPeriod: (value: number) => void }) {
  const avg = plants.length ? Math.round(plants.reduce((a, p) => a + p.progress, 0) / plants.length) : 0;
  const points = (period === 7 ? [29, 38, 34, 51, 49, 62, 74] : [16, 22, 32, 39, 46, 60, 74]).map(n => Math.round(avg * n / 74));
  const coords = points.map((n, i) => [i * 90, 128 - n * 1.24]);
  const line = coords.map(([x, y], i) => i ? `C${x - 45},${coords[i - 1][1]} ${x - 45},${y} ${x},${y}` : `M${x},${y}`).join(' ');
  return <section className={`${box} min-w-0 p-5 sm:p-6`}><div className="flex flex-wrap items-start justify-between gap-2"><div><h2 className="font-display text-lg font-extrabold">Plant Growth</h2><p className="mt-1 text-sm text-muted">Average growth across your farm</p></div><select aria-label="Growth chart time range" value={period} onChange={e => setPeriod(Number(e.target.value))} className="min-h-11 rounded-lg border border-line bg-white px-2 text-sm font-semibold"><option value={7}>Last 7 days</option><option value={30}>Last 30 days</option></select></div>
    <div className="mt-4 flex flex-wrap items-center gap-2"><span className="font-display text-2xl font-extrabold">{avg}%</span><span className="inline-flex items-center gap-1 rounded-full bg-[#e9f5e7] px-2 py-1 text-xs font-bold text-[#286044]"><Icon name="up" size={14} /> +{avg - points[0]} pts</span></div>
    <div className="mt-3 flex gap-2" role="img" aria-label={`Estimated growth over ${period} days: ${points.join(', ')} percent`}>
      <div aria-hidden="true" className="flex h-[118px] flex-col justify-between text-right text-xs text-muted">{['100%', '75%', '50%', '25%', '0%'].map(p => <span key={p}>{p}</span>)}</div>
      <div aria-hidden="true" className="min-w-0 flex-1"><svg viewBox="0 0 540 130" preserveAspectRatio="none" className="h-[118px] w-full overflow-visible"><defs><linearGradient id="growthFill" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#81b973" stopOpacity=".34" /><stop offset="1" stopColor="#81b973" stopOpacity=".04" /></linearGradient></defs>{[4, 35, 66, 97, 128].map(y => <path key={y} d={`M0 ${y}H540`} stroke="#e5ece3" strokeDasharray="4 4" />)}<path d={`${line} L540 128 H0 Z`} fill="url(#growthFill)" /><path d={line} fill="none" stroke="#3d8853" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/><circle cx="540" cy={coords[6][1]} r="4" fill="#3d8853" stroke="white" strokeWidth="1.5"/></svg><div className="mt-2 flex justify-between gap-1 text-xs text-muted">{points.map((_, i) => <span key={i}>{period === 7 ? day(i - 6).toLocaleDateString(undefined, { weekday: 'short' }) : dateLabel(day(Math.round((i - 6) * 29 / 6)))}</span>)}</div></div>
    </div>
  </section>;
}
function RackArt({ counts }: { counts: number[] }) {
  return <svg role="img" aria-label={`Vertical rack with ${counts.map((n, i) => `${n} plants in tray ${i + 1}`).join(', ')}. Water cycles from the tank through the trays.`} viewBox="0 0 320 302" className="mx-auto w-full max-w-[350px]">
    <rect x="30" y="10" width="260" height="280" rx="26" fill="#edf4e6"/>
    <path d="M75 225V39m140 186V39" stroke="#45634a" strokeWidth="9" strokeLinecap="round" />
    <path d="M205 242h43V57h-25m25 64h-25m25 64h-25" fill="none" stroke="#458993" strokeWidth="3" strokeDasharray="6 5" />
    {[67, 132, 197].map((y, i) => <g key={y}><rect x="65" y={y} width="160" height="18" rx="5" fill="#567959"/>{Array.from({ length: Math.min(counts[i], 4) }, (_, j) => <g key={j} transform={`translate(${90 + j * 36} ${y})`}><path d="M0 0v-19" stroke="#497a47" strokeWidth="2"/><path d="M0-8c-12 0-15-7-14-13C-4-22 1-15 0-8Zm0-4c0-9 6-14 14-13 2 7-5 13-14 13Z" fill={j % 2 ? '#82ad52' : '#4d9555'}/></g>)}</g>)}
    <path d="M96 228h110l-8 43h-94z" fill="#548994"/><path d="M101 245q17-8 33 0t33 0 34 0l-5 23h-90z" fill="#9ed4da"/><circle cx="181" cy="254" r="8" fill="#43737a"/>
  </svg>;
}

function reply(text: string) {
  const q = text.toLowerCase();
  if (/hydro|nutrient|pump|tank/.test(q)) return 'Hydroponics grows plants without soil. Keep roots in contact with oxygenated nutrient water, check that the pump is circulating, and follow the nutrient mix instructions. Start with lettuce: it grows quickly and is forgiving.';
  if (/light|sun|balcon/.test(q)) return 'Most leafy greens do well with 4–6 hours of light. Basil and tomatoes prefer 6–8 hours. On a hot balcony, give lettuce some afternoon shade if it starts to wilt.';
  if (/water|wilt/.test(q)) return 'For pots, check the top inch of soil and water deeply when it feels dry. In a hydroponic rack, check the tank level and return flow instead. Use My Farm to mark a care reminder done.';
  if (/harvest|pick/.test(q)) return 'Harvest lettuce and spinach from the outside in so the center can keep growing. For tomatoes, wait until they’re evenly colored and come off the stem easily.';
  const crop = (Object.keys(crops) as Crop[]).find(c => c.split(' ').some(part => q.includes(part.toLowerCase())));
  return crop ? crops[crop].care : 'Start with one or two leafy greens, keep a simple care schedule, and check the leaves and roots regularly. Ask me about watering, sunlight, harvests, or setting up hydroponics for more specific tips.';
}

export default function App() {
  const [page, setPage] = useState<Page>('Home');
  const [plants, setPlants] = useState(startPlants);
  const [harvested, setHarvested] = useState(18);
  const [saved, setSaved] = useState(48);
  const [water, setWater] = useState(78);
  const [pumping, setPumping] = useState(true);
  const [farmView, setFarmView] = useState<'trays' | 'water'>('trays');
  const [period, setPeriod] = useState(7);
  const [modal, setModal] = useState<'add' | 'reminders' | null>(null);
  const [tray, setTray] = useState(1);
  const [toast, setToast] = useState('');
  const [messages, setMessages] = useState<{ who: string; text: string }[]>([{ who: 'assistant', text: 'Hi! I’m Green Assistant. I can help you figure out what to grow and how to care for it. What’s growing in your space?' }]);
  const [question, setQuestion] = useState('');
  const [posts, setPosts] = useState(seedPosts);
  const [postText, setPostText] = useState('');
  const [postImage, setPostImage] = useState('');
  const [photoError, setPhotoError] = useState('');
  const ready = plants.filter(p => p.progress >= 100).length;
  const due = plants.filter(p => !p.watered);
  const counts = [1, 2, 3].map(t => plants.filter(p => p.tray === t).length);
  const chatTail = useRef<HTMLDivElement>(null);
  useEffect(() => { if (!toast) return; const timer = window.setTimeout(() => setToast(''), 3300); return () => window.clearTimeout(timer); }, [toast]);
  useEffect(() => { if (page === 'Assistant' && messages.length > 1) chatTail.current?.scrollIntoView({ block: 'nearest' }); }, [messages, page]);
  function go(next: Page) { setPage(next); window.scrollTo(0, 0); }
  function add(t = 1) { setTray(t); setModal('add'); }
  function waterPlant(id: number) { setPlants(prev => prev.map(p => p.id === id ? { ...p, watered: true } : p)); setToast('Watering reminder completed.'); }
  function harvestPlant(id: number) { setPlants(prev => prev.filter(p => p.id !== id)); setHarvested(n => n + 1); setToast('Harvest logged in your impact tracker.'); }
  function ask(text: string) { const trimmed = text.trim(); if (!trimmed) return; setMessages(prev => [...prev, { who: 'you', text: trimmed }, { who: 'assistant', text: reply(trimmed) }]); setQuestion(''); }
  function addPlant(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); const data = new FormData(e.currentTarget);
    const crop = data.get('crop') as Crop;
    const planted = String(data.get('date'));
    const elapsed = Math.max(0, (day().setHours(12, 0, 0, 0) - plantedDate(planted).getTime()) / 86400000);
    setPlants(prev => [...prev, { id: Date.now(), crop, tray, planted, progress: Math.min(100, Math.round(elapsed / crops[crop].days * 100)) }]); setModal(null); setToast(`${crop} added to Tray ${tray}.`);
  }

  return <>
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex h-[70px] max-w-[1200px] items-center justify-between gap-2 px-4 sm:px-8">
        <button onClick={() => go('Home')} className="flex min-h-11 items-center gap-2.5 text-left"><span className="grid size-10 place-items-center rounded-[12px] bg-forest text-[#e7f7db]"><Icon name="sprout" size={22}/></span><span><span className="block font-display text-xl leading-6 font-extrabold tracking-tight">UrbanGrow<span className="text-[#4b8656]">.</span></span><span className="hidden text-sm leading-4 text-muted sm:block">Smart Urban Farming</span></span></button>
        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">{nav.map(([name, icon]) => <button key={name} aria-current={page === name ? 'page' : undefined} onClick={() => go(name)} className={`flex min-h-11 items-center gap-2 rounded-[10px] px-3.5 text-sm font-bold ${page === name ? 'bg-[#e9f3e8] text-forest' : 'text-muted hover:bg-paper'}`}><Icon name={icon} size={17} />{name}</button>)}</nav>
        <div className="flex items-center gap-2"><button onClick={() => setModal('reminders')} aria-label={`Watering reminders, ${due.length} due`} className="relative grid size-11 place-items-center rounded-xl hover:bg-paper"><Icon name="bell"/>{due.length > 0 && <span className="absolute top-2 right-2 size-2 rounded-full bg-[#bd5d36] ring-2 ring-white"/>}</button><button onClick={() => go('Profile')} aria-label="Demo grower profile" className="grid size-11 place-items-center rounded-full bg-[#e3efde] text-sm font-extrabold text-forest hover:bg-[#d4e7ce]">UG</button></div>
      </div>
    </header>
    <main className="mx-auto max-w-[1200px] px-4 pt-5 pb-28 sm:px-8 sm:pt-7 md:pb-9">
      {page === 'Home' && <>
        <section className="relative isolate mb-5 flex min-h-[300px] items-center overflow-hidden rounded-[24px] bg-[#173926] text-white sm:min-h-[317px]">
          <Photo src="/rooftop.webp" alt="A rooftop vegetable garden overlooking the city at sunset" className="absolute inset-0 -z-20 size-full object-cover object-[center_53%]" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#102c20_0%,#102c20ee_30%,#102c207f_60%,#102c2022_100%)] max-sm:bg-[linear-gradient(90deg,#102c20f7,#102c2099)]" />
          <div className="px-5 py-8 sm:px-9"><div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#a9c8a6]/60 bg-[#21452f] px-3 py-1.5 text-xs font-bold tracking-[.11em] text-[#e0f3cf]"><Icon name="leaf" size={14}/> SMALL SPACES, BIG IMPACT</div>
            <h1 className="font-display text-[clamp(2.4rem,5vw,3.9rem)] leading-[1.02] font-extrabold tracking-[-.055em]">Grow Fresh,<br/><span className="text-[#bce598]">Live Green!</span></h1>
            <p className="mt-3.5 max-w-[360px] text-sm leading-relaxed text-[#f1f6e9] sm:text-base">Turn your balcony, rooftop, or terrace into a thriving garden, one plant at a time.</p>
            <button onClick={() => { setFarmView('trays'); go('My Farm'); }} className="mt-5 inline-flex min-h-11 items-center gap-2.5 rounded-xl bg-[#d4edb6] px-4 text-sm font-extrabold text-[#183b2b] hover:bg-white">Explore My Farm <Icon name="arrow" size={17}/></button>
          </div>
        </section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2"><h2 className="font-display text-xl font-extrabold">Your Farm at a Glance</h2><span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-bold text-muted"><span className="size-1.5 rounded-full bg-[#4e8d53]"/> Sample farm</span></div>
        <div className="mb-5 grid gap-3 sm:grid-cols-3 sm:gap-4">
          <Stat icon="sprout" name="Plants Growing" value={String(plants.length)} note={`Across ${counts.filter(Boolean).length} active trays`}/>
          <Stat icon="drop" color="bg-[#e4f2f6] text-[#286176]" name="Water Saved" value={`${saved} L`} note="Through water recycling"/>
          <Stat icon="basket" color="bg-[#f8efdc] text-[#885827]" name="Ready to Harvest" value={String(ready)} note={ready ? 'Vegetables ready to pick' : 'No vegetables ready yet'}/>
        </div>
        <div className="grid gap-4 lg:grid-cols-[1.65fr_1fr]"><Growth plants={plants} period={period} setPeriod={setPeriod}/>
          <section className={`${box} p-5 sm:p-6`}><h2 className="font-display text-lg font-extrabold">Quick Actions</h2><p className="mt-1 text-sm text-muted">Little steps for a greener day</p>
            <div className="mt-3 divide-y divide-line">{([
              ['plus', 'Add a Plant', 'Start something new', () => add(), undefined],
              ['drop', 'Watering Reminders', due.length ? `${due.length} plants need attention` : 'All caught up', () => setModal('reminders'), 'bg-[#e4f2f6] text-[#286176]'],
              ['leaf', 'Sustainability Tracker', 'See the impact you’re making', () => go('Sustainability'), 'bg-[#f8efdc] text-[#885827]'],
            ] as const).map(([icon, title, desc, action, color]) => <button key={title} onClick={action} className="flex w-full items-center gap-3 rounded-lg py-2.5 text-left hover:bg-paper"><Badge icon={icon} color={color}/><span className="min-w-0 flex-1"><span className="block text-sm font-bold">{title}</span><span className="block text-sm text-muted">{desc}</span></span><Icon name="chevron" size={17}/></button>)}</div>
          </section>
        </div>
        <button onClick={() => go('Community')} className="mt-4 flex w-full items-center gap-3 rounded-[20px] border border-line bg-[#edf3e7] p-4 text-left hover:bg-[#e3efde]"><Badge icon="people" color="bg-white text-forest"/><span className="flex-1"><span className="block font-bold">Grow together</span><span className="block text-sm text-muted">See what local families and schools are growing.</span></span><Icon name="arrow"/></button>
      </>}
      {page === 'My Farm' && <>
        <Heading eyebrow="YOUR GROWING SPACE" title="My Farm" description="Manage your vertical garden and its recirculating water system." action={<button onClick={() => add()} className={primary}><Icon name="plus" size={18}/> Add Plant</button>}/>
        <div className="mb-4 flex flex-wrap gap-2" aria-label="Farm views">{([['trays', 'Vertical Rack', 'rack'], ['water', 'Hydroponics', 'drop']] as const).map(([view, label, icon]) => <button key={view} onClick={() => setFarmView(view)} aria-pressed={farmView === view} className={farmView === view ? primary : secondary}><Icon name={icon} size={17}/>{label}</button>)}</div>
        <div className="grid items-start gap-4 lg:grid-cols-[.8fr_1.2fr]"><section className={`${box} p-5`}><h2 className="font-display text-xl font-extrabold">{farmView === 'trays' ? 'Balcony Rack' : 'Recirculating System'}</h2><p className="mb-3 mt-1 text-sm text-muted">{farmView === 'trays' ? 'Three stacked trays make the most of a small footprint.' : 'Water is pumped up from the tank, feeds the roots, then drains back down to be reused.'}</p><RackArt counts={counts}/><div className="mt-3 flex flex-wrap gap-2">{counts.map((n, i) => <span key={i} className="rounded-full bg-[#eaf3e6] px-3 py-1.5 text-xs font-bold">Tray {i + 1} · {n} {n === 1 ? 'plant' : 'plants'}</span>)}</div></section>
        {farmView === 'trays' ? <div className="space-y-3">{counts.map((_, i) => <section key={i} className={`${box} p-4 sm:p-5`}><div className="mb-2 flex items-center justify-between gap-2"><h2 className="font-display text-lg font-extrabold">Tray {i + 1}</h2><button onClick={() => add(i + 1)} className={secondary}><Icon name="plus" size={16}/> Add</button></div><div className="divide-y divide-line">{plants.filter(p => p.tray === i + 1).map(p => {
          const harvest = plantedDate(p.planted); harvest.setDate(harvest.getDate() + crops[p.crop].days);
          return <details key={p.id} className="group py-1"><summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 rounded-lg hover:bg-paper"><div className="size-11 shrink-0"><PlantArt crop={p.crop}/></div><div className="min-w-0 flex-1"><p className="text-sm font-bold">{p.crop}</p><p className="text-sm text-muted">{p.progress >= 100 ? 'Ready to harvest' : p.progress < 30 ? 'Seedling' : 'Growing'} · {p.progress}%</p></div><span className="hidden rounded-full bg-[#e9f4e7] px-2 py-1 text-xs font-bold sm:inline">{p.watered ? 'Healthy' : 'Care due'}</span><span className="mr-1 group-open:rotate-180"><Icon name="down" size={17}/></span></summary><div className="space-y-3 px-1 pb-3 pt-2 text-sm text-muted"><div className="h-2 overflow-hidden rounded-full bg-[#ecf3e8]" role="progressbar" aria-label="Growth" aria-valuenow={p.progress} aria-valuemin={0} aria-valuemax={100}><div className="h-full bg-[#438451]" style={{ width: `${p.progress}%` }}/></div><p>Planted {dateLabel(plantedDate(p.planted))} · Expected harvest {dateLabel(harvest)}</p><p>{crops[p.crop].care}</p><div className="flex flex-wrap items-center gap-2">{!p.watered ? <button className={secondary} onClick={() => waterPlant(p.id)}><Icon name="drop" size={16}/> Mark watered</button> : <span className="inline-flex items-center gap-1 px-1 text-forest"><Icon name="check" size={16}/> Watered today</span>}{p.progress >= 100 && <button className={primary} onClick={() => harvestPlant(p.id)}><Icon name="basket" size={16}/> Harvest</button>}</div></div></details>;
        })}{!counts[i] && <p className="py-3 text-sm text-muted">No plants in this tray yet.</p>}</div></section>)}</div> : <div className="space-y-4"><section className={`${box} p-5`}><h2 className="font-display text-xl font-extrabold">Tank & Pump</h2><p className="mt-2 text-sm text-muted">Soil-less farming delivers water and dissolved nutrients straight to plant roots. This demonstration uses simulated readings.</p><div className="mt-5 flex justify-between gap-2 text-sm font-bold"><span>Water level</span><span>{water}%</span></div><div className="mb-4 mt-2 h-3 overflow-hidden rounded-full bg-[#e4f2f6]" role="progressbar" aria-label="Tank water level" aria-valuenow={water}><div className="h-full bg-[#458993]" style={{width: `${water}%`}}/></div><p className="mb-4 text-sm font-bold">Recycling status: {pumping ? 'Circulating' : 'Paused'}</p><div className="flex flex-wrap gap-2"><button onClick={() => { setPumping(!pumping); setToast(pumping ? 'Sample pump paused.' : 'Sample pump running.'); }} className={secondary}>{pumping ? 'Pause pump' : 'Start pump'}</button><button onClick={() => { setWater(100); setToast('Sample tank refilled.'); }} className={secondary}>Refill tank</button><button disabled={!pumping || water < 5} onClick={() => { setSaved(n => n + 2); setWater(n => n - 5); setToast('Cycle logged: 2 L estimated water saved.'); }} className={`${primary} disabled:cursor-not-allowed disabled:opacity-60`}><Icon name="refresh" size={16}/> Simulate cycle</button></div></section><Stat icon="drop" name="Water saved" value={`${saved} L`} note="Estimated compared with single-use watering"/></div>}
        </div>
      </>}
      {page === 'Assistant' && <>
        <Heading eyebrow="GROWING GUIDANCE" title="Green Assistant" description="Beginner-friendly answers about plant care, sunlight, and hydroponics."/>
        <section aria-label="Green Assistant chat" className={`${box} mx-auto max-w-3xl overflow-hidden`}><div className="flex items-center gap-3 border-b border-line bg-[#edf5e9] p-4"><Badge icon="spark" color="bg-forest text-white"/><div><h2 className="font-bold">Green Assistant</h2><p className="text-sm text-muted">Demo chatbot · built-in tips, no live AI</p></div></div><div role="log" aria-label="Chat messages" className="max-h-[48vh] min-h-44 space-y-3 overflow-auto p-4 sm:p-5">{messages.map((m, i) => <div key={i} className={`w-fit max-w-[92%] rounded-2xl px-4 py-3 text-sm leading-relaxed [overflow-wrap:anywhere] ${m.who === 'you' ? 'ml-auto bg-forest text-white' : 'bg-paper'}`}><span className="sr-only">{m.who === 'you' ? 'You: ' : 'Green Assistant: '}</span>{m.text}</div>)}<div ref={chatTail}/></div><div className="flex flex-wrap gap-2 px-4 pb-3">{['How often should I water?', 'How much sunlight?', 'How does hydroponics work?'].map(q => <button key={q} onClick={() => ask(q)} className={secondary}>{q}</button>)}</div><form onSubmit={e => { e.preventDefault(); ask(question); }} className="flex gap-2 border-t border-line p-4"><input aria-label="Your farming question" placeholder="Ask a farming question…" value={question} onChange={e => setQuestion(e.target.value)} className={field} maxLength={400} required/><button aria-label="Send question" className={primary}><Icon name="send" size={18}/></button></form></section>
      </>}
      {page === 'Profile' && <>
        <Heading eyebrow="YOUR URBANGROW SPACE" title="Profile" description="Find your community, reminders, and growing impact."/>
        <section className={`${box} mb-4 flex items-center gap-4 p-5`}><span className="grid size-16 shrink-0 place-items-center rounded-full bg-[#e3efde] font-display text-xl font-extrabold">UG</span><div><h2 className="font-display text-xl font-extrabold">UrbanGrow Demo</h2><p className="text-sm text-muted">Balcony grower · Changes reset on reload</p></div></section>
        <div className="grid gap-3 sm:grid-cols-3">{([['leaf', 'Sustainability Tracker', () => go('Sustainability')], ['people', 'Community', () => go('Community')], ['bell', 'Watering Reminders', () => setModal('reminders')]] as const).map(([icon, label, action]) => <button key={label} onClick={action} className={`${box} flex items-center gap-3 p-4 text-left text-sm font-bold hover:bg-[#edf5e9]`}><Badge icon={icon}/><span className="flex-1">{label}</span><Icon name="chevron" size={17}/></button>)}</div>
      </>}
      {page === 'Sustainability' && <>
        <Heading eyebrow="SMALL SPACES, BIG IMPACT" title="Sustainability Tracker" description="See how your growing habits add up over time."/>
        <div className="grid gap-3 sm:grid-cols-3"><Stat icon="drop" name="Estimated Water Saved" value={`${saved} L`} note="From simulated water recycling" color="bg-[#e4f2f6] text-[#286176]"/><Stat icon="basket" name="Vegetables Harvested" value={String(harvested)} note="Sample total plus logged harvests"/><Stat icon="pin" name="Estimated Food Miles Avoided" value={`${harvested * 8} km`} note="Demo estimate: 8 km per harvest" color="bg-[#f8efdc] text-[#885827]"/></div>
        <section className={`${box} mt-4 flex items-start gap-4 p-5`}><Badge icon="leaf"/><div><h2 className="font-display text-xl font-extrabold">UN SDG 2 · Zero Hunger</h2><p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">A small garden can make fresh produce more accessible and teach families and schools how food is grown. Recirculating water reduces the need for fresh water, and growing closer to home can shorten the trip from garden to plate. These demo figures are illustrative, not measured environmental results.</p></div></section>
        <button className={`${secondary} mt-4`} onClick={() => go('Community')}>Explore the community <Icon name="arrow" size={17}/></button>
      </>}
      {page === 'Community' && <>
        <Heading eyebrow="GROW TOGETHER" title="Community" description="A place for families, schools, and neighbors to swap tips and share their gardens."/>
        <div className="grid items-start gap-4 lg:grid-cols-[.85fr_1.15fr]"><form className={`${box} space-y-3 p-5`} onSubmit={e => { e.preventDefault(); if (!postText.trim() || photoError) return; setPosts(prev => [{ id: Date.now(), name: 'UrbanGrow Demo', group: 'Balcony grower', text: postText.trim(), image: postImage || undefined, likes: 0 }, ...prev]); setPostText(''); setPostImage(''); e.currentTarget.reset(); setToast('Post added to this demo session.'); }}><h2 className="font-display text-xl font-extrabold">Share a growing story</h2><p className="text-sm text-muted">Posts are only visible in this demo session.</p><label className="block text-sm font-bold">Your story<textarea required maxLength={600} rows={4} value={postText} onChange={e => setPostText(e.target.value)} className={`${field} mt-1 block`} placeholder="What worked in your garden?"/></label><label className="block text-sm font-bold">Photo (optional)<input type="file" accept="image/*" className={`${field} mt-1 block file:mr-2 file:font-bold`} onChange={e => { const file = e.target.files?.[0]; setPostImage(''); setPhotoError(''); if (!file) return; if (!file.type.startsWith('image/') || file.size > 5_000_000) { setPhotoError('Choose an image smaller than 5 MB.'); return; } const reader = new FileReader(); reader.onload = () => setPostImage(String(reader.result)); reader.onerror = () => setPhotoError('Could not read this photo. Try another image.'); reader.readAsDataURL(file); }}/></label>{photoError && <p role="alert" className="text-sm text-[#8a392b]">{photoError}</p>}{postImage && <Photo src={postImage} alt="Selected photo preview" className="h-28 w-full rounded-xl object-cover"/>}<button className={primary}><Icon name="plus" size={17}/> Publish to demo feed</button></form>
          <div className="space-y-4">{posts.map(post => <article key={post.id} className={`${box} overflow-hidden`}><div className="p-5"><div className="flex items-center gap-3"><Badge icon="user"/><div><h2 className="text-sm font-bold">{post.name}</h2><p className="text-sm text-muted">{post.group}</p></div></div><p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed [overflow-wrap:anywhere]">{post.text}</p>{post.image && <Photo src={post.image} alt={`Garden photo shared by ${post.name}`} className="mt-3 h-44 w-full rounded-xl object-cover"/>}<button aria-pressed={!!post.liked} aria-label={`${post.liked ? 'Remove like from' : 'Like'} ${post.name}'s post (${post.likes} likes)`} onClick={() => setPosts(prev => prev.map(p => p.id === post.id ? { ...p, liked: !p.liked, likes: p.likes + (p.liked ? -1 : 1) } : p))} className={`mt-3 ${post.liked ? primary : secondary}`}><Icon name="heart" size={17}/>{post.likes}</button></div></article>)}</div>
        </div>
      </>}
      <footer className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4 text-sm text-muted"><span className="inline-flex items-center gap-2"><Icon name="sprout" size={16}/> UrbanGrow · Growing toward Zero Hunger</span><span>Interactive demo</span></footer>
    </main>
    <nav aria-label="Mobile navigation" className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-4 gap-1 border-t border-line bg-white px-2 pt-1 pb-[max(.25rem,env(safe-area-inset-bottom))] md:hidden">{nav.map(([name, icon]) => <button key={name} onClick={() => go(name)} aria-current={page === name ? 'page' : undefined} className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-sm font-bold ${page === name ? 'bg-[#e9f3e8] text-forest' : 'text-muted hover:bg-paper'}`}><Icon name={icon} size={18}/>{name}</button>)}</nav>
    <div role="status" aria-live="polite" className={`pointer-events-none fixed inset-x-4 bottom-20 z-30 mx-auto w-fit max-w-[calc(100%-2rem)] rounded-xl bg-ink px-4 py-3 text-sm font-bold text-white shadow-lg md:bottom-5 ${toast ? '' : 'invisible'}`}>{toast}</div>
    {modal === 'add' && <Modal title="Add a Plant" close={() => setModal(null)}><form onSubmit={addPlant} className="space-y-3"><label className="block text-sm font-bold">Vegetable<select name="crop" className={`${field} mt-1`}>{Object.keys(crops).map(crop => <option key={crop}>{crop}</option>)}</select></label><label className="block text-sm font-bold">Tray<select value={tray} onChange={e => setTray(Number(e.target.value))} className={`${field} mt-1`}>{[1, 2, 3].map(t => <option value={t} key={t}>Tray {t}</option>)}</select></label><label className="block text-sm font-bold">Planting date<input required type="date" name="date" defaultValue={dateInput(day())} max={dateInput(day())} className={`${field} mt-1`}/></label><button className={`${primary} mt-2 w-full`}><Icon name="plus" size={17}/> Add to farm</button></form></Modal>}
    {modal === 'reminders' && <Modal title="Watering Reminders" close={() => setModal(null)}>{due.length ? <><p className="mb-2 text-sm text-muted">Check these plants and record your care when you’re done.</p><ul className="divide-y divide-line">{due.map(p => <li key={p.id} className="flex items-center justify-between gap-2 py-2"><div><p className="text-sm font-bold">{p.crop}</p><p className="text-sm text-muted">Tray {p.tray} · Due today</p></div><button onClick={() => waterPlant(p.id)} aria-label={`Mark ${p.crop} in tray ${p.tray} watered`} className={`${secondary} shrink-0`}><Icon name="check" size={16}/> Done</button></li>)}</ul></> : <p className="rounded-xl bg-[#edf5e9] p-4 text-sm">All caught up! There are no watering reminders due.</p>}</Modal>}
  </>;
}
