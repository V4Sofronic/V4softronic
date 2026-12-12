export async function lookupRdap(domain) {
  const response = await fetch(`https://rdap.org/domain/${encodeURIComponent(domain)}`, { headers: { Accept: 'application/rdap+json, application/json' } });
  if (!response.ok) throw new Error('RDAP lookup failed');
  const payload = await response.json();
  const events = Array.isArray(payload.events) ? payload.events : [];
  const dateFor = (actions) => events.find((event) => actions.includes(event.eventAction))?.eventDate || null;
  return { domain, registrationDate: dateFor(['registration']), expiryDate: dateFor(['expiration', 'expiry']) };
}
