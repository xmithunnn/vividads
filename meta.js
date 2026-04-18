export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();

  const { token, account_id, date_preset, level, method, endpoint, body } = req.body || req.query;

  try {
    let url, fetchOptions;

    if (method === 'POST' && endpoint) {
      url = `https://graph.facebook.com/v19.0/${endpoint}?access_token=${token}`;
      fetchOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body || {})
      };
    } else {
      const fields = 'campaign_name,adset_name,ad_name,spend,impressions,clicks,ctr,actions,cost_per_action_type,frequency,reach,cpm';
      url = `https://graph.facebook.com/v19.0/act_${account_id}/insights?fields=${fields}&date_preset=${date_preset}&level=${level}&access_token=${token}&limit=100`;
      fetchOptions = { method: 'GET' };
    }

    const response = await fetch(url, fetchOptions);
    const data = await response.json();
    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({ error: { message: err.message } });
  }
}
