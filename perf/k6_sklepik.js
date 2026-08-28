// Test wydajnosciowy k6 dla API Sklepiku.
// Uruchomienie (natywnie):  k6 run k6_sklepik.js
import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate } from 'k6/metrics';

const bledy = new Rate('bledy');

export const options = {
  stages: [
    { duration: '10s', target: 20 },
    { duration: '20s', target: 20 },
    { duration: '10s', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(95)<300'],
    bledy: ['rate<0.01'],
  },
};

const BASE = __ENV.BASE || 'http://localhost:3100';

export default function () {
  const res = http.get(`${BASE}/api/products`);
  const ok = check(res, {
    'status 200': (r) => r.status === 200,
    'zwraca 6 produktow': (r) => r.json('count') === 6,
    'czas < 300 ms': (r) => r.timings.duration < 300,
  });
  bledy.add(!ok);
  sleep(1);
}
