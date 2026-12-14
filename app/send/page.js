'use client';
import { useState } from 'react';
import Link from 'next/link';
export default function SendPage() {
  const [fromName, setFromName] = useState('Afridti Team');
  const [fromEmail, setFromEmail] = useState('info@afridti.com');
  const [to, setTo] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [template, setTemplate] = useState('Business Proposal');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const presets = ['info@afridti.com','hello@afridti.com','support@afridti.com','sales@afridti.com','partnerships@afridti.com'];
  const templates = {'Business Proposal':'Dear Sir/Madam,\n\nI hope this email finds you well.\n\nI am writing on behalf of Afridti to explore a business opportunity...','Partnership Inquiry':'Hello,\n\nWe at Afridti would like to discuss a potential partnership...','Client Follow-up':'Hello,\n\nThank you for your time. Following up on...','Invoice / Payment':'Dear Client,\n\nPlease find details regarding your invoice / payment...','Meeting Request':'Hello,\n\nI would like to request a meeting to discuss...','General Business':''};
  async function send() {
    if (!to || !subject || !message) { setStatus('❌ Please fill To, Subject and Message'); return; }
    if (!fromEmail.toLowerCase().endsWith('@afridti.com')) { setStatus('❌ From must end with @afridti.com'); return; }
    setLoading(true); setStatus('Sending...');
    try {
      const res = await fetch('/api/send', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ fromName, fromEmail, to, subject, message, template }) });
      const d = await res.json();
      setStatus(d.success ? '✅ Email sent successfully!' : '❌ ' + (d.error?.message || 'Failed'));
      if (d.success) { setTo(''); setSubject(''); setMessage(''); }
    } catch { setStatus('❌ Network error. Try again.'); }
    setLoading(false);
  }
  const label = { fontSize:13, fontWeight:'bold', color:'#334155', marginBottom:4, display:'block' };
  const input = { width:'100%', padding:14, borderRadius:12, border:'1px solid #E2E8F0', fontSize:15, boxSizing:'border-box', background:'#fff' };
  return (
    <div style={{ minHeight:'100vh', background:'#F1F5F9', fontFamily:'Arial, sans-serif', padding:'0 0 30px' }}>
      <div style={{ background:'#0A0F1E', color:'#fff', padding:'16px 20px' }}><div style={{ maxWidth:640, margin:'0 auto', display:'flex', justifyContent:'space-between', alignItems:'center' }}><Link href="/" style={{ color:'#fff', textDecoration:'none', fontWeight:900, fontSize:19 }}>AFRIDTI<span style={{ color:'#F5A623' }}>.</span></Link><span style={{ fontSize:12, background:'#1A2338', padding:'6px 10px', borderRadius:20 }}>Business Mail</span></div></div>
      <div style={{ maxWidth:640, margin:'20px auto 0', padding:'0 16px' }}>
        <h1 style={{ fontSize:24, margin:'0 0 4px', color:'#0A0F1E' }}>Compose Email</h1><p style={{ color:'#64748B', fontSize:14, margin:'0 0 18px' }}>Send professional business email from @afridti.com</p>
        <div style={{ background:'#fff', borderRadius:20, padding:20 }}>
          <label style={label}>YOUR NAME / COMPANY</label><input style={{...input, marginBottom:14}} value={fromName} onChange={e=>setFromName(e.target.value)} placeholder="Afridti Team" />
          <label style={label}>FROM EMAIL</label><input style={{...input, marginBottom:8}} value={fromEmail} onChange={e=>setFromEmail(e.target.value)} placeholder="info@afridti.com" />
          <div style={{ display:'flex', gap:6, flexWrap:'wrap', marginBottom:14 }}>{presets.map(p=><button key={p} onClick={()=>setFromEmail(p)} style={{ padding:'7px 11px', borderRadius:20, border: fromEmail===p?'2px solid #0A0F1E':'1px solid #E2E8F0', background: fromEmail===p?'#0A0F1E':'#fff', color: fromEmail===p?'#fff':'#334155', fontSize:12, cursor:'pointer', fontWeight:'bold' }}>{p}</button>)}</div>
          <label style={label}>TO (RECIPIENT)</label><input style={{...input, marginBottom:14}} value={to} onChange={e=>setTo(e.target.value)} placeholder="client@company.com" />
          <label style={label}>SUBJECT</label><input style={{...input, marginBottom:14}} value={subject} onChange={e=>setSubject(e.target.value)} placeholder="e.g. Business Proposal - Afridti" />
          <label style={label}>EMAIL TYPE</label><div style={{ display:'flex', gap:6, flexWrap:'wrap', marginBottom:14 }}>{Object.keys(templates).map(t=><button key={t} onClick={()=>{setTemplate(t); if(templates[t]) setMessage(templates[t]);}} style={{ padding:'8px 12px', borderRadius:20, border: template===t?'2px solid #F5A623':'1px solid #E2E8F0', background: template===t?'#FFF7E6':'#fff', fontSize:13, cursor:'pointer', fontWeight:'bold' }}>{t}</button>)}</div>
          <label style={label}>MESSAGE</label><textarea style={{...input, height:180, lineHeight:1.6}} value={message} onChange={e=>setMessage(e.target.value)} placeholder="Write your professional message here..." />
          <button onClick={send} disabled={loading} style={{ width:'100%', padding:16, background: loading?'#94A3B8':'#0A0F1E', color:'#fff', border:'none', borderRadius:14, fontSize:16, fontWeight:900, cursor:'pointer', marginTop:10 }}>{loading?'Sending...':'Send Email →'}</button>
          {status && <p style={{ textAlign:'center', fontWeight:'bold', fontSize:14, marginTop:14 }}>{status}</p>}
        </div>
      </div>
    </div>
  );
}
