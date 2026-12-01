const recipient = '919866384827';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ accepted: false });
  }

  const { name, phone, project, consent } = req.body ?? {};
  const fields = [name, phone, project];
  if (consent !== true ||
      !fields.every((field) => typeof field === 'string' && field.trim() && field.length <= 120 && !/[\r\n\t]/.test(field)) ||
      !/^\+?[\d ()-]+$/.test(phone.trim()) ||
      !/^\d{10,15}$/.test(phone.replace(/\D/g, ''))) {
    return res.status(400).json({ accepted: false });
  }

  const {
    WHATSAPP_ACCESS_TOKEN: token,
    WHATSAPP_PHONE_NUMBER_ID: senderId,
    WHATSAPP_GRAPH_VERSION: version,
    WHATSAPP_SITE_VISIT_TEMPLATE: template,
    WHATSAPP_TEMPLATE_LANGUAGE: language = 'en_US',
  } = process.env;

  if (!token || !/^\d+$/.test(senderId ?? '') || !/^v\d+\.\d+$/.test(version ?? '') || !template) {
    return res.status(503).json({ accepted: false });
  }

  try {
    const response = await fetch(`https://graph.facebook.com/${version}/${senderId}/messages`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: recipient,
        type: 'template',
        template: {
          name: template,
          language: { code: language },
          components: [{
            type: 'body',
            parameters: fields.map((field) => ({ type: 'text', text: field.trim().replace(/\s+/g, ' ') })),
          }],
        },
      }),
      signal: AbortSignal.timeout(10000),
    });
    const result = await response.json();
    if (response.ok && result.messages?.[0]?.id) {
      return res.status(200).json({ accepted: true });
    }
  } catch {
    return res.status(502).json({ accepted: false });
  }
  return res.status(502).json({ accepted: false });
}
