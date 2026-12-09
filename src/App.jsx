import { useEffect, useMemo, useState } from 'react';
import { Copy, Gift, Heart, Plus, Share2, Sparkles, X } from 'lucide-react';

const starterOrnaments = [
  { id: 'a1', x: 48, y: 24, color: '#d95d50', message: 'May your days be merry and bright ✨', from: 'A little wish' },
  { id: 'a2', x: 35, y: 39, color: '#e8bd62', message: 'Hope something lovely finds you this winter.', from: 'A friend' },
  { id: 'a3', x: 62, y: 46, color: '#d8a5a0', message: 'Sending you warmth, wherever you are.', from: 'Someone who cares' },
  { id: 'a4', x: 43, y: 58, color: '#e9e2d1', message: 'Keep a little magic in your pocket.', from: 'A friend' },
  { id: 'a5', x: 69, y: 64, color: '#b7c6a5', message: 'Wishing you a soft and peaceful Christmas.', from: 'A little wish' },
  { id: 'a6', x: 28, y: 70, color: '#d95d50', message: 'The best gifts are the people we keep close.', from: 'A friend' },
];

const colors = ['#d95d50', '#e8bd62', '#d8a5a0', '#b7c6a5', '#e9e2d1', '#8fa9b2'];

function Tree({ ornaments, onSelect }) {
  return <div className="tree-wrap">
    <div className="tree-glow" />
    <svg className="tree" viewBox="0 0 360 470" role="img" aria-label="A decorated Christmas tree">
      <defs>
        <linearGradient id="pine" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#789078"/><stop offset="1" stopColor="#344f42"/></linearGradient>
        <linearGradient id="trunk" x1="0" x2="1"><stop stopColor="#9a6c4c"/><stop offset="1" stopColor="#694833"/></linearGradient>
      </defs>
      <path d="M180 18 L194 48 L226 42 L207 68 L229 84 L199 88 L218 116 L190 108 L180 136 L170 108 L142 116 L161 88 L131 84 L153 68 L134 42 L166 48 Z" fill="#d8b66b"/>
      <path d="M180 65 C160 105 112 142 92 190 C112 184 126 184 139 179 C105 224 74 264 54 309 C88 299 112 296 132 288 C103 329 79 366 65 401 C128 390 232 390 295 401 C281 366 257 329 228 288 C248 296 272 299 306 309 C286 264 255 224 221 179 C234 184 248 184 268 190 C248 142 200 105 180 65Z" fill="url(#pine)"/>
      <path d="M180 345 L180 431" stroke="url(#trunk)" strokeWidth="27" strokeLinecap="round"/>
      <path d="M106 209 Q180 242 254 209 M76 318 Q180 352 284 318" fill="none" stroke="#d9c69a" strokeWidth="3" strokeDasharray="2 8" opacity=".8"/>
      <path d="M110 177 Q180 205 250 177 M83 275 Q180 310 277 275" fill="none" stroke="#e8bd62" strokeWidth="2" opacity=".55"/>
      <g fill="#f5e8b8"><circle cx="150" cy="150" r="3"/><circle cx="214" cy="190" r="3"/><circle cx="118" cy="258" r="3"/><circle cx="244" cy="291" r="3"/><circle cx="166" cy="332" r="3"/><circle cx="204" cy="365" r="3"/></g>
    </svg>
    {ornaments.map((o) => <button key={o.id} className="ornament" style={{ left: o.x + '%', top: o.y + '%', '--ornament': o.color }} onClick={() => onSelect(o)} aria-label="Open Christmas wish">
      <span />
    </button>)}
    <div className="tree-shadow" />
  </div>;
}

export default function App() {
  const [ornaments, setOrnaments] = useState(() => {
    try { return JSON.parse(localStorage.getItem('little-christmas-ornaments')) || starterOrnaments; }
    catch { return starterOrnaments; }
  });
  const [selected, setSelected] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const [from, setFrom] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => localStorage.setItem('little-christmas-ornaments', JSON.stringify(ornaments)), [ornaments]);
  const guestbookUrl = useMemo(() => window.location.href, []);

  function addWish(e) {
    e.preventDefault();
    if (!message.trim()) return;
    const id = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
    const next = { id, x: 22 + Math.random() * 56, y: 28 + Math.random() * 48, color: colors[ornaments.length % colors.length], message: message.trim(), from: from.trim() || 'A friend' };
    setOrnaments(current => [...current, next]);
    setMessage(''); setFrom(''); setShowCreate(false); setSelected(next);
  }

  async function copyLink() {
    try { await navigator.clipboard.writeText(guestbookUrl); setCopied(true); setTimeout(() => setCopied(false), 1800); }
    catch { window.prompt('Copy your tree link:', guestbookUrl); }
  }

  return <main className="page">
    <div className="snow snow-one">✳</div><div className="snow snow-two">✦</div><div className="snow snow-three">✳</div>
    <header className="topbar"><a className="brand" href="#"><span className="brand-mark">✳</span> little christmas</a><button className="share-btn" onClick={copyLink}><Share2 size={16}/><span>{copied ? 'Copied!' : 'Share tree'}</span></button></header>
    <section className="intro">
      <div className="eyebrow"><Sparkles size={13}/> A LITTLE CORNER OF CHRISTMAS</div>
      <h1>A tree full of<br/><em>little wishes.</em></h1>
      <p>Leave a little note, hang it on the tree,<br className="desktop-break"/> and make this Christmas a little warmer.</p>
    </section>
    <section className="tree-section">
      <div className="tree-heading"><span>OUR CHRISTMAS TREE</span><span className="wish-count">{ornaments.length} little wishes</span></div>
      <Tree ornaments={ornaments} onSelect={setSelected}/>
      <div className="tree-actions"><button className="primary-btn" onClick={() => setShowCreate(true)}><Plus size={17}/> Hang a wish</button><div className="hint"><Heart size={13}/> tap an ornament to read</div></div>
    </section>
    <footer><span>made with a little bit of magic</span><span>✦</span><span>little christmas · 2026</span></footer>

    {(selected || showCreate) && <div className="overlay" onMouseDown={e => { if (e.target === e.currentTarget) { setSelected(null); setShowCreate(false); } }}>
      <section className="modal">
        <button className="close-btn" onClick={() => { setSelected(null); setShowCreate(false); }} aria-label="Close"><X size={18}/></button>
        {selected ? <><div className="modal-icon" style={{background:selected.color}}>✦</div><div className="modal-kicker">A LITTLE CHRISTMAS WISH</div><h2>{selected.message}</h2><p className="signed">with love, {selected.from}</p><button className="secondary-btn" onClick={() => { setSelected(null); setShowCreate(true); }}><Gift size={16}/> Hang one of your own</button></>
        : <form onSubmit={addWish}><div className="modal-icon gift-icon"><Gift size={23}/></div><div className="modal-kicker">ADD A LITTLE MAGIC</div><h2>Write a wish</h2><label>Your name <span>(optional)</span><input value={from} onChange={e=>setFrom(e.target.value)} placeholder="Who is this from?"/></label><label>Your little message<textarea value={message} onChange={e=>setMessage(e.target.value)} placeholder="A wish, a thought, a little hello..." maxLength={180} required/></label><div className="form-bottom"><span>{message.length}/180</span><button className="primary-btn" type="submit" disabled={!message.trim()}>Hang it on the tree <span>↗</span></button></div></form>}
      </section>
    </div>}
  </main>;
}