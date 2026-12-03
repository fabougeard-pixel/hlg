export default async function reviewRequestsCron() {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) {
    console.warn('[review-requests-cron] CRON_SECRET is not configured; skipping run.');
    return new Response(JSON.stringify({ skipped: true, reason: 'CRON_SECRET not configured' }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    });
  }

  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.URL ||
    'https://hlghausgeraete.de'
  ).replace(/\/+$/, '');

  const response = await fetch(`${baseUrl}/api/cron/review-requests`, {
    method: 'GET',
    headers: {
      authorization: `Bearer ${cronSecret}`,
    },
  });

  const body = await response.text();
  if (!response.ok) {
    console.error(`[review-requests-cron] Endpoint returned ${response.status}: ${body}`);
  }

  return new Response(body, {
    status: response.status,
    headers: { 'content-type': 'application/json' },
  });
}

export const config = {
  schedule: '0 9 * * *',
};
