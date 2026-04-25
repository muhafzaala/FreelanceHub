// ─── API Layer ────────────────────────────────────────────
const API = {
  base: '/api',

  async get(path) {
    const res = await fetch(this.base + path);
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Request failed');
    return data;
  },

  async post(path, body) {
    const res = await fetch(this.base + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Request failed');
    return data;
  },

  getServices: () => API.get('/services'),
  getService: (id) => API.get(`/services/${id}`),
  saveService: (id) => API.post('/save', { serviceId: id }),
  hireService: (id) => API.post('/hire', { serviceId: id }),
  getSaved: () => API.get('/saved'),
  getHired: () => API.get('/hired'),
};
