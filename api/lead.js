// Vercel serverless function: proxies lead submissions to the CRM-QM API.
// Keeps the Bearer token server-side only — never exposed to the browser.

const CRM_ENDPOINT = 'https://thequotemasters.com/crm_api/api.php?action=push_lead';

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function sanitizeText(value, maxLength) {
  return String(value).trim().slice(0, maxLength);
}

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', 'https://officecleaninghampton.com');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const token = process.env.CRM_API_TOKEN;
  if (!token) {
    res.status(500).json({ error: 'Server misconfiguration' });
    return;
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const { name, company, phone, email, message, sqft, source, utm_source } = body;

  if (!isNonEmptyString(name) || !isNonEmptyString(phone)) {
    res.status(400).json({ error: 'Name and phone are required' });
    return;
  }

  const [firstName, ...rest] = sanitizeText(name, 120).split(' ');
  const lastName = rest.join(' ') || '-';

  const notesParts = [];
  if (isNonEmptyString(sqft)) notesParts.push(`Sq ft: ${sanitizeText(sqft, 60)}`);
  if (isNonEmptyString(message)) notesParts.push(sanitizeText(message, 1000));
  if (isNonEmptyString(source)) notesParts.push(`Form: ${sanitizeText(source, 60)}`);

  const payload = {
    zip: '',
    customer: {
      company_name: isNonEmptyString(company) ? sanitizeText(company, 200) : '',
      first_name: sanitizeText(firstName || '-', 100),
      last_name: sanitizeText(lastName, 100),
      position: '',
      phone: sanitizeText(phone, 30),
      email: isNonEmptyString(email) ? sanitizeText(email, 200) : '',
      email2: '',
      address: '',
      service_address: '',
      notes: notesParts.join(' | ').slice(0, 1000)
    },
    industry: 23,
    questions: [],
    appointments: [],
    number_of_quotes: '1',
    utm_source: isNonEmptyString(utm_source) ? sanitizeText(utm_source, 255) : ''
  };

  try {
    const crmResponse = await fetch(CRM_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(payload)
    });

    const text = await crmResponse.text();

    if (!crmResponse.ok) {
      res.status(502).json({ error: 'CRM rejected the lead' });
      return;
    }

    res.status(200).json({ ok: true, crm: text });
  } catch (err) {
    res.status(502).json({ error: 'Unable to reach CRM' });
  }
};
