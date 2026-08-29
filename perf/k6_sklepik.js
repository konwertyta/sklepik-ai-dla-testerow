// Test wydajnościowy k6 dla API Sklepiku.
// Uruchomienie (natywnie):  k6 run k6_sklepik.js
// Uruchomienie (docker):    docker run --rm -i grafana/k6 run - < k6_sklepik.js
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '10s', target: 20 },  // rozgrzewka do 20 wirtualnych użytkowników
    { duration: '20s', target: 20 },  // utrzymanie obciążenia
    { duration: '10s', target: 0 },   // wygaszanie
  ],
  thresholds: {
    http_req_duration: ['p(95)<300'], // 95% zapytań poniżej 300 ms
  },
};

const BASE = __ENV.BASE || 'http://localhost:3100';

export default function () {
  const res = http.get(`${BASE}/api/products`);
  check(res, {
    'status 200': (r) => r.status === 200,
    'zwraca 6 produktów': (r) => r.json('count') === 6,
    'czas < 300 ms': (r) => r.timings.duration < 300,
  });
  sleep(1);
}
