const base = (process.argv[2] || 'http://127.0.0.1:4173').replace(/\/$/, '');

const checks = [
  { path: '/', expectedStatus: 200, mustContain: 'LIVING NETWORK' },
  { path: '/styles.css', expectedStatus: 200, mustContain: '--brass' },
  { path: '/app.js', expectedStatus: 200, mustContain: 'STORAGE_KEY' },
  { path: '/station/forgotten-relay', expectedStatus: 404, mustContain: 'THE LINE // CENTRAL EXCHANGE' },
  { path: '/messages/0317', expectedStatus: 404, mustContain: 'THE LINE // CENTRAL EXCHANGE' },
  { path: '/anything/that/does/not/exist', expectedStatus: 404, mustContain: 'THE LINE // CENTRAL EXCHANGE' }
];

(async () => {
  let failed = 0;
  for (const c of checks) {
    const res = await fetch(`${base}${c.path}`, { redirect: 'manual' });
    const body = await res.text();
    const okStatus = res.status === c.expectedStatus;
    const okBody = body.includes(c.mustContain);
    console.log(`${okStatus && okBody ? 'PASS' : 'FAIL'} ${c.path} -> HTTP ${res.status} (expected ${c.expectedStatus})`);
    if (!okStatus || !okBody) failed++;
  }
  process.exit(failed > 0 ? 1 : 0);
})();
