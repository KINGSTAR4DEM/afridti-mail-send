'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
export default function HistoryPage() {
  const [history, setHistory] = useState([]);
  const [open, setOpen] = useState(null);
  useEffect(()=>{ try{ setHistory(JSON.parse(localStorage.getItem('afridti_history')||'[]')); }catch{} },[]);
  function clearAll(){ if(!confirm('Delete all history?')) return; localStorage.removeItem('afridti_history'); setHistory([]); }
  function delOne(i){ const h=[...history]; h.splice(i,1); setHistory(h); localStorage.setItem('afridti_history', JSON.stringify(h)); }
  return (
    <div style={{ minHeight:'100vh', background:'#F1F5F9', fontFamily:'Arial, sans-serif', padding:'0 0 30px' }}>
      <div style={{ background:'#0A0F1E', color:'#fff', padding:'16px 20px' }}><div style={{ maxWidth:640, margin:'0 auto', display:'flex', justifyContent:'space-between', alignItems:'center' }}><Link href="/" style={{ color:'#fff', textDecoration:'none', fontWeight:900, fontSize:19 }}>AFRIDTI<span style={{ color:'#F5A623' }}>.</span></Link><Link href="/send" style={{ fontSize:12, background:'#F5A623', color:'#000', padding:'7px 12px', borderRadius:20, textDecoration:'none', fontWeight:'bold' }}>+ New Email</Link></div></div>
      <div style={{ maxWidth:640, margin:'20px auto 0', padding:'0 16px' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}><div><h1 style={{ fontSize:24, margin:0, color:'#0A0F1E' }}>Sent History 📜</h1><p style={{ color:'#64748B', fontSize:14, margin:'4px 0 18px' }}>{history.length} emails sent</p></div>{history.length>0 && <button onClick={clearAll} style={{ padding:'8px 12px', borderRadius:10, border:'1px solid #FECACA', background:'#FFF1F2', color:'#DC2626', fontWeight:'bold', cursor:'pointer', fontSize:12 }}>Clear All</button>}</div>
        {history.length===0 && <div style={{ background:'#fff', borderRadius:20, padding:40, textAlign:'center' }}><div style={{ fontSize:40 }}>📭</div><p style={{ fontWeight:'bold' }}>No emails yet</p><p style={{ color:'#64748B', fontSize:14 }}>Send your first email and it will appear here.</p><Link href="/send" style={{ display:'inline-block', marginTop:10, background:'#0A0F1E', color:'#fff', padding:'12px 20px', borderRadius:12, textDecoration:'none', fontWeight:'bold' }}>Send Email →</Link></div>}
        {history.map((h,i)=>(
          <div key={i} style={{ background:'#fff', borderRadius:16, padding:16, marginBottom:12 }}>
            <div style={{ display:'flex', justifyContent:'space-between' }}><span style={{ fontWeight:'bold', fontSize:14 }}>✅ {h.to}</span><button onClick={()=>delOne(i)} style={{ border:'none', background:'none', cursor:'pointer', fontSize:16 }}>🗑️</button></div>
            <p style={{ margin:'6px 0 0', fontSize:14, color:'#0A0F1E' }}>{h.subject}</p>
            <p style={{ margin:'4px 0 0', fontSize:12, color:'#64748B' }}>{h.template} • From: {h.fromEmail} • {h.date}</p>
            <button onClick={()=>setOpen(open===i?null:i)} style={{ marginTop:10, background:'none', border:'none', color:'#2563EB', fontWeight:'bold', cursor:'pointer', fontSize:13, padding:0 }}>{open===i?'Hide message ▲':'View message ▼'}</button>
            {open===i && <p style={{ background:'#F8FAFC', padding:12, borderRadius:10, fontSize:13, lineHeight:1.6, whiteSpace:'pre-wrap', marginTop:8 }}>{h.message}</p>}
            <Link href={`/send?to=${encodeURIComponent(h.to)}&subject=${encodeURIComponent(h.subject)}`} style={{ display:'inline-block', marginTop:10, fontSize:13, fontWeight:'bold', color:'#0A0F1E' }}>↩ Resend similar →</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
