'use client';
import Link from 'next/link';
export default function Landing() {
  return (
    <div style={{ minHeight: '100vh', background: '#0A0F1E', color: '#fff', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '18px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontWeight: 900, fontSize: 22 }}>AFRIDTI<span style={{ color: '#F5A623' }}>.</span></div>
        <div style={{ fontSize: 13, background: '#1A2338', padding: '7px 12px', borderRadius: 20 }}>● Africa • Business • Growth</div>
      </div>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '34px 20px 20px', textAlign: 'center' }}>
        <div style={{ display: 'inline-block', background: '#1A2338', border: '1px solid #F5A623', color: '#F5A623', padding: '7px 14px', borderRadius: 20, fontSize: 12, fontWeight: 'bold' }}>TRUSTED AFRICAN BUSINESS MAIL</div>
        <h1 style={{ fontSize: 44, lineHeight: 1.05, margin: '20px 0 14px', fontWeight: 900 }}>Send Professional<br />Emails From<br /><span style={{ color: '#F5A623' }}>@afridti.com</span></h1>
        <p style={{ color: '#B0B8CC', fontSize: 17, lineHeight: 1.6, maxWidth: 560, margin: '0 auto' }}>For African businesses, founders, creators & teams. Clean, fast and professional — no spam, no stress.</p>
        <Link href="/send" style={{ display: 'block', background: '#F5A623', color: '#0A0F1E', padding: '17px', borderRadius: 14, fontWeight: 900, fontSize: 17, textDecoration: 'none', maxWidth: 420, margin: '28px auto 12px', textAlign: 'center' }}>Open Mail Sender →</Link>
        <p style={{ fontSize: 13, color: '#7A869F' }}>No login needed • Works on mobile • Delivered instantly</p>
      </div>
      <div style={{ textAlign: 'center', padding: '10px 20px 30px', color: '#7A869F', fontSize: 13 }}>© 2026 Afridti • Made in Africa • afridti.com</div>
    </div>
  );
}
