import { useEffect, useRef, useState } from 'react';

// Email links do nothing on computers with no mail app set up. Whenever a mailto link is clicked,
// this panel also offers Gmail, Outlook on the web, or copying the address.
export default function MailPanel() {
  const [mail, setMail] = useState(null);
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest('a[href^="mailto:"]');
      if (!a || a.hasAttribute('data-no-panel')) return;
      const url = new URL(a.getAttribute('href'));
      setMail({ to: decodeURIComponent(url.pathname), subject: url.searchParams.get('subject') || '' });
      setCopied(false);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setMail(null), 12000);
    };
    const onKey = (e) => e.key === 'Escape' && setMail(null);
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey); clearTimeout(timer.current); };
  }, []);

  if (!mail) return null;
  const to = encodeURIComponent(mail.to);
  const su = encodeURIComponent(mail.subject);
  const copy = async () => {
    try { await navigator.clipboard.writeText(mail.to); setCopied(true); } catch { /* clipboard blocked */ }
  };

  return (
    <div className="mailpanel" role="dialog" aria-label="Ways to send an email">
      <p className="mailpanel-head">
        <span>Email didn’t open? Use one of these</span>
        <button type="button" className="mailpanel-x" onClick={() => setMail(null)} aria-label="Close">✕</button>
      </p>
      <p className="mailpanel-to">{mail.to}</p>
      <div className="mailpanel-actions">
        <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${su}`} target="_blank" rel="noreferrer">Open in Gmail ↗</a>
        <a href={`https://outlook.live.com/mail/0/deeplink/compose?to=${to}&subject=${su}`} target="_blank" rel="noreferrer">Open in Outlook ↗</a>
        <button type="button" onClick={copy}>{copied ? 'Copied ✓' : 'Copy email'}</button>
      </div>
    </div>
  );
}
