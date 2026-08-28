// Sklepik JSystems - aplikacja demo do artykulu "AI dla testerow".
// Prosty sklep: REST API + kilka stron. Wspolny cel dla Postman/Cypress/K6/Artillery/ZAP.
// Uruchomienie: npm install && npm start  (domyslnie http://localhost:3100)
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3100;

app.use(express.json());

// --- Dane w pamieci (demo) ---
const products = [
  { id: 1, name: 'Kubek programisty', price: 39.0, stock: 40, category: 'gadzety' },
  { id: 2, name: 'Koszulka "git push --force"', price: 79.0, stock: 25, category: 'odziez' },
  { id: 3, name: 'Naklejki DevOps (zestaw 20)', price: 19.0, stock: 120, category: 'gadzety' },
  { id: 4, name: 'Notes w kratke A5', price: 24.5, stock: 60, category: 'biuro' },
  { id: 5, name: 'Mysz pionowa ergonomiczna', price: 149.0, stock: 12, category: 'sprzet' },
  { id: 6, name: 'Podkladka pod mysz XXL', price: 45.0, stock: 0, category: 'sprzet' }
];
let orders = [];
let orderSeq = 1000;

// --- API ---
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'sklepik', time: new Date().toISOString() });
});

app.get('/api/products', (req, res) => {
  const { search, category } = req.query;
  let list = products;
  if (search) list = list.filter(p => p.name.toLowerCase().includes(String(search).toLowerCase()));
  if (category) list = list.filter(p => p.category === category);
  res.json({ count: list.length, items: list });
});

app.get('/api/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const p = products.find(x => x.id === id);
  if (!p) return res.status(404).json({ error: 'not_found', message: 'Nie ma takiego produktu' });
  res.json(p);
});

app.post('/api/login', (req, res) => {
  const { username, password } = req.body || {};
  if (username === 'tester' && password === 'Test123!') {
    return res.json({ token: 'demo-token-' + Date.now(), user: { name: 'tester', role: 'qa' } });
  }
  res.status(401).json({ error: 'unauthorized', message: 'Zle dane logowania' });
});

app.post('/api/orders', (req, res) => {
  const { productId, qty } = req.body || {};
  const p = products.find(x => x.id === Number(productId));
  if (!p) return res.status(404).json({ error: 'not_found', message: 'Produkt nie istnieje' });
  // UWAGA (demo): brak walidacji qty > 0 - to celowy blad, ktory lapie test brzegowy z AI.
  if (p.stock < qty) return res.status(409).json({ error: 'out_of_stock', message: 'Brak wystarczajacej ilosci' });
  const order = {
    id: ++orderSeq,
    productId: p.id,
    productName: p.name,
    qty: Number(qty),
    total: Math.round(p.price * Number(qty) * 100) / 100,
    createdAt: new Date().toISOString()
  };
  orders.push(order);
  res.status(201).json(order);
});

app.get('/api/orders/:id', (req, res) => {
  const o = orders.find(x => x.id === Number(req.params.id));
  if (!o) return res.status(404).json({ error: 'not_found' });
  res.json(o);
});

// --- Strony statyczne ---
app.use('/', express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
  console.log(`Sklepik demo dziala na http://localhost:${PORT}`);
});
