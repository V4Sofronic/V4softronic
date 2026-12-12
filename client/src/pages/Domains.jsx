import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ButtonLink, PageIntro, Pill, SectionHeading } from '../components/SiteShell';
import { apiRequest, domainLabel, formatPKR, whatsappUrl } from '../lib/site';

const extensions = ['.com', '.net', '.io', '.dev', '.app', '.store', '.pk'];

function Status({ value }) {
  const label = value === 'available' ? 'Available' : value === 'taken' ? 'Taken' : 'Ask us';
  return <span className={`domain-status ${value}`}><i></i>{label}</span>;
}

export default function Domains() {
  const [params] = useSearchParams();
  const [name, setName] = useState(() => params.get('name') || '');
  const [selectedExts, setSelectedExts] = useState(extensions.slice(0, 3));
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [lookup, setLookup] = useState(null);
  const toggleExt = (ext) => setSelectedExts((current) => current.includes(ext) ? current.filter((item) => item !== ext) : [...current, ext]);
  const rows = useMemo(() => selectedExts.map((ext) => results.find((row) => row.name?.endsWith(ext)) || { name: `${domainLabel(name) || 'yourname'}${ext}`, status: 'ask', registrationCost: null, renewalCost: null }), [name, results, selectedExts]);
  const available = rows.filter((row) => row.status === 'available');
  const total = available.reduce((sum, row) => sum + Number(row.registrationCost || 0), 0);
  async function checkDomains(event) {
    event.preventDefault();
    const clean = domainLabel(name).replace(/[^a-z0-9-]/g, '');
    if (!clean || !selectedExts.length) { setMessage('Add a business name and choose at least one extension.'); return; }
    setLoading(true); setMessage('Checking the registry…'); setLookup(null);
    try {
      const response = await apiRequest('/api/domains/check', { method: 'POST', body: JSON.stringify({ name: clean, extensions: selectedExts }) });
      setResults(response.domains || []);
      setMessage(response.checkedAt ? `Checked at ${new Date(response.checkedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}. Prices are returned by the registry when available.` : 'Registry check complete.');
    } catch (error) {
      setResults([]);
      setMessage(error.status === 503 ? 'The server is waking up or the live registrar is not configured. No availability or price was invented.' : 'We could not complete a live check. Please ask us and we will verify it.');
    } finally { setLoading(false); }
  }
  async function lookupDomain(domain) {
    setLookup({ loading: true, domain });
    try { const response = await apiRequest(`/api/domains/lookup/${encodeURIComponent(domain)}`); setLookup({ ...response, domain }); } catch { setLookup({ domain, error: 'Public record unavailable right now. No private data is shown.' }); }
  }
  return <>
    <PageIntro eyebrow="Domain checker" title={<>Find the right domain for your <em>business.</em></>} copy="Type your name and choose extensions. We check supported registries live and show real prices when the provider returns them. Unsupported extensions and .pk stay Ask us." />
    <section className="shell section-pad domain-search-section"><form className="domain-search" onSubmit={checkDomains}><span>www.</span><input value={name} onChange={(event) => setName(event.target.value)} placeholder="your-business-name" aria-label="Business name" /><button type="submit" disabled={loading}>{loading ? 'Checking…' : 'Check availability ↗'}</button></form><div className="extension-picker"><span>Extensions:</span>{extensions.map((ext) => <Pill key={ext} active={selectedExts.includes(ext)} onClick={() => toggleExt(ext)}>{ext}</Pill>)}</div>{message && <p className="inline-message" role="status">{message}</p>}</section>
    <section className="shell section-pad domain-layout"><div className="panel domain-results"><div className="panel-heading"><div><p className="eyebrow">Live registry response</p><h2>Results for {domainLabel(name) || 'your name'}</h2></div><span className="sample-label">No guesses</span></div><div className="domain-table">{rows.map((row) => <div className="domain-row" key={row.name}><label className="domain-check"><input type="checkbox" checked={row.status === 'available'} readOnly aria-label={`Select ${row.name}`} /><span></span></label><strong>{row.name}</strong><Status value={row.status} /><span>{row.registrationCost ? `$${row.registrationCost} / yr` : 'Price on request'}</span><span>{row.registrationCost ? `≈ ${formatPKR(Number(row.registrationCost) * 280)}` : '—'}</span><span>{row.renewalCost ? `Renews $${row.renewalCost}` : 'Not verified'}</span></div>)}</div><p className="muted tiny-note">Prices are returned by the configured registrar. PKR is shown only when `FX_USD_PKR` is configured on the server.</p></div><aside className="domain-side"><div className="panel selection-card"><p className="eyebrow">Your selection</p>{available.length ? available.map((row) => <div className="selection-row" key={row.name}><span>{row.name}</span><strong>${row.registrationCost}</strong></div>) : <p className="muted">Select a live Available result to see a first-year total.</p>}<div className="selection-total"><span>First-year total</span><strong>{total ? `$${total.toFixed(2)}` : 'Ask us'}</strong></div><a className="button button-teal full-button" href={whatsappUrl(`Hello V4 Softronic, please help me with ${domainLabel(name) || 'a domain'} and a website package.`)} target="_blank" rel="noreferrer">Request on WhatsApp ↗</a></div><div className="panel lookup-card"><p className="eyebrow">Who owns a taken domain?</p><h3>Public record only.</h3><p className="muted">RDAP lookup shows registration and expiry dates only. No private data is shown.</p><button className="button button-ghost" type="button" onClick={() => lookupDomain(rows.find((row) => row.status === 'taken')?.name || rows[0]?.name)}>See public record</button>{lookup && <div className="lookup-result">{lookup.loading ? 'Looking up…' : lookup.error || <><strong>{lookup.domain}</strong><span>Registered: {lookup.registrationDate || 'Not published'}</span><span>Expires: {lookup.expiryDate || 'Not published'}</span></>}</div>}</div></aside></section>
    <section className="shell section-pad"><SectionHeading eyebrow="Ownership matters" title="Keep the domain in the client account." /><div className="principles-grid domain-trust"><article><span>01</span><h3>Client owns the domain</h3><p>We help set it up and connect DNS, but the account stays with the business.</p></article><article><span>02</span><h3>No hidden fees</h3><p>The registry price is shown first. Any setup service is listed separately.</p></article><article><span>03</span><h3>Free SSL and DNS setup</h3><p>Included when the client hosts the website with us.</p></article></div></section>
  </>;
}
