import { Resend } from 'resend';
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  const { fromName, fromEmail, to, subject, message, template, attachments } = await req.json();
  if (!fromEmail || !fromEmail.toLowerCase().endsWith('@afridti.com')) {
    return Response.json({ error: 'From must end with @afridti.com' }, { status: 400 });
  }

  const html = `
  <div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;background:#ffffff;border:1px solid #E2E8F0;border-radius:8px;overflow:hidden">
    <div style="background:#0A0F1E;padding:28px 32px;">
      <div style="color:#ffffff;font-size:24px;font-weight:900;letter-spacing:1px;">AFRIDTI<span style="color:#F5A623;">.</span></div>
      <div style="color:#94A3B8;font-size:12px;margin-top:6px;letter-spacing:2px;text-transform:uppercase;">African Business • ${template || 'Business Communication'}</div>
    </div>
    <div style="padding:32px;">
      <p style="font-size:16px;line-height:1.7;color:#1E293B;white-space:pre-wrap;margin:0;">${message.replace(/</g, '&lt;')}</p>
      ${attachments && attachments.length ? `<p style="margin-top:20px;font-size:13px;color:#64748B;">📎 Attachment: ${attachments[0].filename}</p>` : ''}
      <div style="margin-top:32px;padding-top:20px;border-top:1px solid #E2E8F0;">
        <p style="margin:0;font-size:14px;color:#64748B;">Best regards,</p>
        <p style="margin:6px 0 0;font-size:16px;font-weight:bold;color:#0A0F1E;">${fromName || fromEmail}</p>
        <p style="margin:4px 0 0;font-size:13px;color:#64748B;">${fromEmail} • Afridti</p>
      </div>
    </div>
    <div style="background:#F8FAFC;padding:18px 32px;text-align:center;">
      <p style="margin:0;font-size:12px;color:#94A3B8;">© 2026 Afridti • www.afridti.com • Made in Africa</p>
    </div>
  </div>`;

  const { data, error } = await resend.emails.send({
    from: `${fromName || 'Afridti'} <${fromEmail}>`,
    to,
    subject,
    html,
    attachments: attachments || [],
  });

  if (error) return Response.json({ error }, { status: 500 });
  return Response.json({ success: true, data });
}
