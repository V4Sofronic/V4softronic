import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Pill, SectionHeading } from '../components/SiteShell';
import { apiRequest, domainLabel, formatPKR, whatsappUrl } from '../lib/site';

const extensions = ['.com', '.net', '.co', '.io', '.dev', '.app', '.store', '.studio', '.pk'];
const suggestions = ['v4soft.studio', 'v4softronic', 'getv4soft', 'v4soft.pk'];

function hasAmount(value) {
  return value !== null && value !== undefined && value !== '' && Number.isFinite(Number(value));
}

function formatPrice(value, currency) {
  if (!hasAmount(value)) return 'Price on request';
  if (!/^[A-Z]{3}$/.test(currency || '')) return 'Currency not verified';
  const amount = Number(value);
  return currency === 'USD' ? `$${amount.toFixed(2)}` : `${currency} ${amount.toFixed(2)}`;
}

function Status({ value }) {
  const label = value === 'available' ? 'Available' : value === 'taken' ? 'Taken' : 'Ask us';
  return <span className={`domain-status ${value}`}><i></i>{label}</span>;
}

function DomainOrbit() {
  return <div className="domain-orbit" aria-hidden="true">
    <div className="domain-orbit-path"></div>
    <div className="domain-globe"><i></i><i></i><i></i></div>
    <span className="domain-orbit-label orbit-com">.com</span>
    <span className="domain-orbit-label orbit-app">.app</span>
    <span className="domain-orbit-label orbit-io">.io</span>
    <span className="domain-orbit-label orbit-dev">.dev</span>
    <span className="domain-orbit-label orbit-store">.store</span>
  </div>;
}

export default function Domains() {
  const [params] = useSearchParams();
  const [name, setName] = useState(() => params.get('name') || '');
  const [selectedExts, setSelectedExts] = useState([...extensions]);
  const [selectedDomains, setSelectedDomains] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [liveChecked, setLiveChecked] = useState(false);
  const [lookup, setLookup] = useState(null);
  const searchName = (domainLabel(name) || '').trim().replace(/[^a-z0-9-]/g, '');

  const rows = useMemo(() => selectedExts.map((ext) => {
    const domain = `${searchName || 'yourname'}${ext}`;
    return results.find((row) => row.name?.toLowerCase() === domain) || {
      name: domain,
      status: 'ask',
      registrationCost: null,
      renewalCost: null,
      currency: null,
      pkrRegistration: null
    };
  }), [searchName, results, selectedExts]);
  const available = rows.filter((row) => row.status === 'available');
  const selectedRows = available.filter((row) => selectedDomains.includes(row.name));
  const currencies = [...new Set(selectedRows.map((row) => row.currency).filter(Boolean))];
  const canShowTotal = selectedRows.length > 0
    && currencies.length === 1
    && selectedRows.every((row) => hasAmount(row.registrationCost) && row.currency === currencies[0]);
  const total = canShowTotal ? selectedRows.reduce((sum, row) => sum + Number(row.registrationCost), 0) : null;
  const totalLabel = selectedRows.length === 0
    ? 'Select available domains'
    : currencies.length > 1
      ? 'Compare currencies'
      : canShowTotal
        ? formatPrice(total, currencies[0])
        : 'Price on request';
  const takenRow = rows.find((row) => row.status === 'taken');

  function clearSearchResults() {
    setResults([]);
    setSelectedDomains([]);
    setLiveChecked(false);
    setLookup(null);
    setMessage('');
  }

  function toggleExt(ext) {
    setSelectedExts((current) => current.includes(ext)
      ? current.filter((item) => item !== ext)
      : [...current, ext]);
  }

  function toggleAllExtensions(checked) {
    setSelectedExts(checked ? [...extensions] : []);
    if (!checked) setSelectedDomains([]);
  }

  function useSuggestion(value) {
    const normalized = value.toLowerCase();
    const extension = extensions.find((item) => normalized.endsWith(item));
    setName(extension ? normalized.slice(0, -extension.length) : normalized);
    setSelectedExts(extension ? [extension] : [...extensions]);
    clearSearchResults();
  }

  async function checkDomains(event) {
    event.preventDefault();
    const clean = searchName;
    if (!clean || !selectedExts.length) {
      setMessage('Add a business name and choose at least one extension.');
      return;
    }

    setLoading(true);
    setMessage('Checking the registry…');
    setResults([]);
    setSelectedDomains([]);
    setLiveChecked(false);
    setLookup(null);

    try {
      const response = await apiRequest('/api/domains/check', {
        method: 'POST',
        body: JSON.stringify({ name: clean, extensions: selectedExts })
      });
      const checkedDomains = Array.isArray(response.domains) ? response.domains : [];
      setResults(checkedDomains);
      setSelectedDomains(checkedDomains.filter((row) => row.status === 'available').map((row) => row.name));
      setLiveChecked(response.liveChecked === true);

      if (response.message === 'Live registrar is not configured') {
        setMessage('Live domain checking is not configured on this server. Availability and prices are not verified; ask us to check.');
      } else if (response.message === 'Live provider unavailable') {
        setMessage('The live registrar could not be reached. Availability and prices are not verified; please try again.');
      } else if (response.liveChecked) {
        const checkedAt = response.checkedAt
          ? ` at ${new Date(response.checkedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
          : '';
        const askCount = checkedDomains.filter((row) => row.status === 'ask').length;
        setMessage(`Live check completed${checkedAt}. Prices appear only when returned by the registrar.${askCount ? ` ${askCount} extension${askCount === 1 ? '' : 's'} need manual verification.` : ''}`);
      } else {
        setMessage('These extensions are not available for a live check. Availability and prices are not verified.');
      }
    } catch (error) {
      setResults([]);
      setSelectedDomains([]);
      setMessage(error.status === 503
        ? 'The server is waking up. No availability or price was invented; try again shortly.'
        : 'We could not complete a live check. Please ask us and we will verify it.');
    } finally {
      setLoading(false);
    }
  }

  async function lookupDomain(domain) {
    setLookup({ loading: true, domain });
    try {
      const response = await apiRequest(`/api/domains/lookup/${encodeURIComponent(domain)}`);
      setLookup({ ...response, domain });
    } catch {
      setLookup({ domain, error: 'Public record unavailable right now. No private data is shown.' });
    }
  }

  function toggleDomain(domain) {
    setSelectedDomains((current) => current.includes(domain)
      ? current.filter((item) => item !== domain)
      : [...current, domain]);
  }

  const selectedDomainNames = selectedRows.map((row) => row.name);
  const requestMessage = selectedDomainNames.length
    ? `Hello V4 Softronic, please help me register ${selectedDomainNames.join(', ')}.`
    : `Hello V4 Softronic, please help me check ${searchName || 'a domain'} and a website package.`;

  return <>
    <section className="shell domains-hero">
      <div className="domain-hero-copy">
        <h1>Find the right domain for your <em>business.</em></h1>
        <p className="lede">Enter a business name to check supported extensions. Live prices and PKR conversions appear when available.</p>
        <form className="domain-search" onSubmit={checkDomains}>
          <span className="domain-prefix">www.</span>
          <input value={name} onChange={(event) => { setName(event.target.value); clearSearchResults(); }} placeholder="v4soft" aria-label="Business name" />
          <details className="extension-menu">
            <summary>{selectedExts.length === extensions.length ? 'All extensions' : `${selectedExts.length} extensions`} <span aria-hidden="true">⌄</span></summary>
            <div className="extension-menu-list">
              <label><input type="checkbox" checked={selectedExts.length === extensions.length} onChange={(event) => toggleAllExtensions(event.target.checked)} /> All extensions</label>
              {extensions.map((ext) => <label key={ext}><input type="checkbox" checked={selectedExts.includes(ext)} onChange={() => toggleExt(ext)} /> {ext}</label>)}
            </div>
          </details>
          <button type="submit" disabled={loading}>{loading ? 'Checking…' : 'Check availability'}</button>
        </form>
        <div className="domain-suggestions"><span>Try also:</span>{suggestions.map((suggestion) => <Pill key={suggestion} onClick={() => useSuggestion(suggestion)}>{suggestion}</Pill>)}</div>
        {message && <p className="inline-message" role="status">{message}</p>}
      </div>
      <DomainOrbit />
    </section>

    <section className="shell section-pad domain-layout">
      <div className="panel domain-results">
        <div className="panel-heading">
          <div><p className="eyebrow">Domain availability</p><h2>Results for {searchName || 'your name'}</h2></div>
          <span className="sample-label">{liveChecked ? 'Live response' : 'Not verified'}</span>
        </div>
        <div className="domain-table" role="table" aria-label="Domain availability and prices">
          <div className="domain-row domain-row-header" role="row">
            <span role="columnheader">Select</span>
            <span role="columnheader">Domain</span>
            <span role="columnheader">Status</span>
            <span role="columnheader">Register</span>
            <span role="columnheader">Approx. PKR</span>
            <span role="columnheader">Renewal</span>
          </div>
          {rows.map((row) => <div className="domain-row" role="row" key={row.name}>
            <label className="domain-check" role="cell">
              <input type="checkbox" checked={selectedDomains.includes(row.name)} disabled={row.status !== 'available'} onChange={() => toggleDomain(row.name)} aria-label={`Select ${row.name}`} />
              <span></span>
            </label>
            <strong role="cell">{row.name}</strong>
            <span role="cell"><Status value={row.status} /></span>
            <span role="cell">{formatPrice(row.registrationCost, row.currency)}</span>
            <span role="cell">{hasAmount(row.pkrRegistration) ? `≈ ${formatPKR(row.pkrRegistration)}` : '—'}</span>
            <span role="cell">{hasAmount(row.renewalCost) ? `Renews ${formatPrice(row.renewalCost, row.currency)}` : 'Not verified'}</span>
          </div>)}
        </div>
        <p className="muted tiny-note">Prices are shown only when returned by the configured registrar. PKR amounts use the server’s configured USD exchange rate.</p>
      </div>

      <aside className="domain-side">
        <div className="panel selection-card">
          <p className="eyebrow">Your selection</p>
          {selectedRows.length
            ? selectedRows.map((row) => <div className="selection-row" key={row.name}><span>{row.name}</span><strong>{formatPrice(row.registrationCost, row.currency)}</strong></div>)
            : <p className="muted">Select an available domain to compare first-year prices.</p>}
          <div className="selection-total" aria-live="polite"><span>First-year total</span><strong>{totalLabel}</strong></div>
          <a className="button button-teal full-button" href={whatsappUrl(requestMessage)} target="_blank" rel="noreferrer">Request on WhatsApp ↗</a>
        </div>

        <div className="panel lookup-card">
          <p className="eyebrow">Who owns a taken domain?</p>
          <h3>Public record only.</h3>
          <p className="muted">RDAP lookup shows registration and expiry dates only. No private data is shown.</p>
          <button className="button button-ghost" type="button" disabled={!takenRow || lookup?.loading} onClick={() => takenRow && lookupDomain(takenRow.name)}>See public record</button>
          {!takenRow && <p className="tiny-note">Run a check to find a taken domain before looking up its public record.</p>}
          {lookup && <div className="lookup-result">{lookup.loading ? 'Looking up…' : lookup.error || <><strong>{lookup.domain}</strong><span>Registered: {lookup.registrationDate || 'Not published'}</span><span>Expires: {lookup.expiryDate || 'Not published'}</span></>}</div>}
        </div>
      </aside>
    </section>

    <section className="shell section-pad">
      <SectionHeading eyebrow="Ownership matters" title="Keep the domain in the client account." />
      <div className="principles-grid domain-trust">
        <article><span>01</span><h3>Client owns the domain</h3><p>We help set it up and connect DNS, but the account stays with the business.</p></article>
        <article><span>02</span><h3>No hidden fees</h3><p>The registry price is shown first. Any setup service is listed separately.</p></article>
        <article><span>03</span><h3>Free SSL and DNS setup</h3><p>Included when the client hosts the website with us.</p></article>
      </div>
    </section>
  </>;
}
