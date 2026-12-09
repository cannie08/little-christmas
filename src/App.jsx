import { useEffect, useMemo, useState } from 'react';
import { Gift, Heart, Share2, X, Sparkles, TreePine, LoaderCircle, Music2, Snowflake } from 'lucide-react';
import { supabase } from './supabase';

const ornaments = [
  { id:'bauble', label:'Bauble', icon:'●', color:'#d94f50' },
  { id:'star', label:'Star', icon:'★', color:'#e9bd61' },
  { id:'bow', label:'Ribbon', icon:'🎀', color:'#d88b9a' },
  { id:'bell', label:'Bell', icon:'♧', color:'#d9ad55' },
  { id:'candy', label:'Candy', icon:'🍬', color:'#f2e8d5' },
  { id:'snowflake', label:'Snowflake', icon:'❄', color:'#b9d2d0' },
];
const starter = [
  {id:'demo1',x:48,y:20,color:'#d94f50',ornament_type:'star',message:'May your days be merry and bright ✨',sender:'A little wish'},
  {id:'demo2',x:35,y:38,color:'#e9bd61',ornament_type:'bauble',message:'Hope something lovely finds you this winter.',sender:'A friend'},
  {id:'demo3',x:64,y:43,color:'#d88b9a',ornament_type:'bow',message:'Sending you warmth, wherever you are.',sender:'Someone who cares'},
  {id:'demo4',x:44,y:56,color:'#b9d2d0',ornament_type:'snowflake',message:'Keep a little magic in your pocket.',sender:'A friend'},
  {id:'demo5',x:69,y:64,color:'#d9ad55',ornament_type:'bell',message:'Wishing you a peaceful Christmas.',sender:'A little wish'},
  {id:'demo6',x:28,y:69,color:'#d94f50',ornament_type:'candy',message:'The best gifts are the people we keep close.',sender:'A friend'}
];
function Tree({ wishes, onSelect }) {
 return <div className="tree-stage">
  <div className="tree-halo"/><div className="tree-sparkle s1">✦</div><div className="tree-sparkle s2">✧</div><div className="tree-sparkle s3">✦</div>
  <svg className="christmas-tree" viewBox="0 0 440 570" role="img" aria-label="Christmas tree">
   <defs>
    <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#6f9b78"/><stop offset=".48" stopColor="#3f7557"/><stop offset="1" stopColor="#24513e"/></linearGradient>
    <linearGradient id="leaf2" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#82a987"/><stop offset="1" stopColor="#315f48"/></linearGradient>
    <linearGradient id="wood" x1="0" x2="1"><stop stopColor="#a87954"/><stop offset="1" stopColor="#704b36"/></linearGradient>
    <filter id="soft"><feGaussianBlur stdDeviation="13"/></filter>
   </defs>
   <ellipse cx="220" cy="530" rx="130" ry="15" fill="#66775b" opacity=".16" filter="url(#soft)"/>
   <path d="M220 54 L236 82 L269 76 L249 104 L277 122 L245 127 L265 157 L232 149 L220 182 L208 149 L175 157 L195 127 L163 122 L191 104 L171 76 L204 82Z" fill="#e8bd61"/>
   <path d="M220 105 C198 151 145 190 120 245 Q144 236 167 234 C125 286 91 331 69 382 Q107 371 143 359 C111 410 87 452 76 486 Q220 462 364 486 C353 452 329 410 297 359 Q333 371 371 382 C349 331 315 286 273 234 Q296 236 320 245 C295 190 242 151 220 105Z" fill="url(#leaf)"/>
   <path d="M220 138 C195 181 161 205 140 258 Q172 246 194 248 C156 294 130 331 111 377 Q152 365 179 354 C151 395 128 433 119 463 Q220 449 321 463 C312 433 289 395 261 354 Q288 365 329 377 C310 331 284 294 246 248 Q268 246 300 258 C279 205 245 181 220 138Z" fill="url(#leaf2)" opacity=".48"/>
   <path d="M220 431 L220 520" stroke="url(#wood)" strokeWidth="29" strokeLinecap="round"/>
   <path d="M115 267 Q220 305 325 267 M84 386 Q220 427 356 386" fill="none" stroke="#d6bd83" strokeWidth="3" strokeDasharray="2 9" opacity=".82"/>
   <path d="M130 223 Q220 253 310 223 M103 333 Q220 372 337 333" fill="none" stroke="#e6c77b" strokeWidth="2" opacity=".7"/>
   <g fill="#f7e8b9"><circle cx="177" cy="205" r="3"/><circle cx="260" cy="232" r="3"/><circle cx="140" cy="319" r="3"/><circle cx="293" cy="347" r="3"/><circle cx="188" cy="394" r="3"/><circle cx="245" cy="425" r="3"/></g>
  </svg>
  {wishes.map((w,i)=>{
    const item=ornaments.find(o=>o.id===w.ornament_type)||ornaments[0];
    return <button key={w.id} className={'tree-ornament ornament-'+item.id} style={{left:w.x+'%',top:w.y+'%','--ornament-color':w.color||item.color}} onClick={()=>onSelect(w)} aria-label="Read wish"><span>{item.icon}</span></button>
  })}
  <div className="tree-base"><span>✦</span><span>✦</span><span>✦</span></div>
 </div>;
}
export default function App(){
 const treeSlug=new URLSearchParams(window.location.search).get('tree')||'cannie08';
 const [tree,setTree]=useState(null),[wishes,setWishes]=useState([]),[selected,setSelected]=useState(null),[composer,setComposer]=useState(false);
 const [sender,setSender]=useState(''),[message,setMessage]=useState(''),[chosen,setChosen]=useState('bauble'),[copied,setCopied]=useState(false),[loading,setLoading]=useState(true),[saving,setSaving]=useState(false),[error,setError]=useState('');
 useEffect(()=>{let channel,alive=true;(async()=>{
  const {data:t,error:te}=await supabase.from('trees').select('*').eq('slug',treeSlug).single();
  if(!alive)return;if(te){setError('Database error: '+te.message+(te.code?' (code '+te.code+')':''));setLoading(false);return;}setTree(t);
  const {data:w,error:we}=await supabase.from('wishes').select('*').eq('tree_id',t.id).order('created_at',{ascending:true});
  if(!alive)return;if(we)setError('Wish loading error: '+we.message+(we.code?' (code '+we.code+')':''));else setWishes(w||[]);setLoading(false);
  channel=supabase.channel('tree-'+t.id).on('postgres_changes',{event:'INSERT',schema:'public',table:'wishes',filter:'tree_id=eq.'+t.id},p=>setWishes(cur=>cur.some(x=>x.id===p.new.id)?cur:[...cur,p.new])).subscribe();
 })();return()=>{alive=false;if(channel)supabase.removeChannel(channel)}},[treeSlug]);
 const shareUrl=useMemo(()=>window.location.origin+window.location.pathname+'?tree='+encodeURIComponent(treeSlug),[treeSlug]);
 async function share(){try{await navigator.clipboard.writeText(shareUrl);setCopied(true);setTimeout(()=>setCopied(false),1800)}catch{window.prompt('Copy your tree link',shareUrl)}}
 async function submit(e){e.preventDefault();if(!tree||!message.trim())return;setSaving(true);setError('');
  const deco=ornaments.find(x=>x.id===chosen)||ornaments[0];
  const row={tree_id:tree.id,message:message.trim(),sender:sender.trim()||'A friend',ornament_type:chosen,color:deco.color,x:17+Math.random()*66,y:22+Math.random()*58};
  const {data,error:err}=await supabase.from('wishes').insert(row).select().single();
  if(err){setError('Save error: '+err.message+(err.code?' (code '+err.code+')':''));setSaving(false);return;}
  setWishes(cur=>cur.some(x=>x.id===data.id)?cur:[...cur,data]);setSelected(data);setMessage('');setSender('');setComposer(false);setSaving(false);
 }
 const count=wishes.length;
 return <main className="christmas-page">
  <div className="snowfall snow-a">❄</div><div className="snowfall snow-b">✧</div><div className="snowfall snow-c">❄</div><div className="snowfall snow-d">✦</div>
  <header className="site-header"><a className="wordmark" href="#"><span className="wordmark-icon">✳</span><span>dear december</span></a><div className="header-right"><span className="tree-private"><span/> YOUR LITTLE TREE</span><button className="share-tree" onClick={share}><Share2 size={15}/>{copied?'LINK COPIED':'SHARE TREE'}</button></div></header>
  <section className="hero-copy"><div className="hero-kicker"><Sparkles size={13}/> A LITTLE CHRISTMAS TRADITION</div><h1>Decorate my<br/><em>Christmas tree</em></h1><p>A little ornament, a little message, a little piece of you.<br/>Let's fill this tree with memories.</p></section>
  <section className="main-layout">
   <div className="tree-column"><div className="tree-caption"><span>✦ &nbsp; {tree?.name||'CANNIE’S TREE'} &nbsp; ✦</span><span>{count} / 100 ORNAMENTS</span></div>
    <Tree wishes={wishes.length?wishes:starter} onSelect={setSelected}/>
    <div className="tree-legend"><span><i className="legend-dot red"/> wishes</span><span><i className="legend-dot gold"/> memories</span><span><i className="legend-dot pink"/> love</span></div>
   </div>
   <aside className="guest-panel"><div className="panel-top"><span className="panel-icon"><Gift size={20}/></span><div><h2>Leave a little magic</h2><p>Make this tree a little more you.</p></div></div>
    <div className="panel-rule"><span>✦</span></div>
    <div className="panel-stat"><strong>{count.toString().padStart(2,'0')}</strong><span>little wishes<br/>hanging here</span></div>
    <button className="decorate-button" onClick={()=>setComposer(true)} disabled={loading||!tree}><Sparkles size={16}/> ADD YOUR ORNAMENT</button>
    <p className="panel-hint"><Heart size={13}/> Every ornament holds a message.</p>
    <div className="panel-bottom">MADE WITH LOVE <span>♥</span> IN DECEMBER</div>
   </aside>
  </section>
  <footer className="page-footer"><span>DEAR DECEMBER</span><span>✦</span><span>A TREE FULL OF LITTLE THINGS.</span></footer>
  {loading&&<div className="load-toast"><LoaderCircle size={14}/> Waking up the tree…</div>}
  {error&&<div className="error-toast">{error}</div>}
  {(selected||composer)&&<div className="dialog-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget){setSelected(null);setComposer(false)}}}><section className="wish-dialog"><button className="dialog-close" onClick={()=>{setSelected(null);setComposer(false)}}><X size={18}/></button>
   {selected?<><div className="dialog-decoration" style={{background:selected.color}}>{(ornaments.find(x=>x.id===selected.ornament_type)||ornaments[0]).icon}</div><div className="dialog-eyebrow">A MESSAGE JUST FOR YOU</div><h2>{selected.message}</h2><p className="dialog-signature">with love, {selected.sender}</p><button className="dialog-action" onClick={()=>{setSelected(null);setComposer(true)}}><Gift size={15}/> ADD YOUR OWN ORNAMENT</button></>
   :<form onSubmit={submit}><div className="dialog-decoration" style={{background:'#e7bd68'}}>✦</div><div className="dialog-eyebrow">MAKE THIS TREE YOURS</div><h2>Choose your ornament</h2><div className="ornament-grid">{ornaments.map(o=><button type="button" key={o.id} className={'ornament-option '+(chosen===o.id?'is-selected':'')} onClick={()=>setChosen(o.id)}><span style={{color:o.color}}>{o.icon}</span><small>{o.label}</small></button>)}</div><label className="field-label">YOUR NAME <span>OPTIONAL</span><input value={sender} onChange={e=>setSender(e.target.value)} maxLength={40} placeholder="A name or nickname"/></label><label className="field-label">YOUR LITTLE MESSAGE<textarea value={message} onChange={e=>setMessage(e.target.value)} maxLength={180} required placeholder="A wish, a memory, a little hello…"/></label><div className="dialog-form-footer"><small>{message.length}/180</small><button className="dialog-action" disabled={!message.trim()||saving}>{saving?'HANGING…':'HANG IT ON THE TREE ↗'}</button></div></form>}
  </section></div>}
 </main>;
}
