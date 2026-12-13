/* =========================================================
   Mock Supabase — HANYA UNTUK PENGUJIAN LOKAL
   Meniru endpoint yang dipakai Mandarin Journey agar alur
   cloud (signup, login, profil, admin) bisa diuji tanpa
   project Supabase sungguhan.

   Jalankan: node tools/mock-supabase.js
   Lalu arahkan aplikasi ke http://localhost:54321
   ========================================================= */

const http = require('http');

const PORT = 54321;
const ANON_KEY = 'mock-anon-key-for-local-testing-only';

const users = [];      // { id, email, password, display_name }
const profiles = [];   // { id, email, display_name, progress, created_at, updated_at }
const tokens = new Map();

function uid() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

function cors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PATCH,DELETE,OPTIONS');
  res.setHeader('Access-Control-Expose-Headers', '*');
}

function send(res, status, body) {
  cors(res);
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(body === undefined ? '' : JSON.stringify(body));
}

function readBody(req) {
  return new Promise(function (resolve) {
    let raw = '';
    req.on('data', function (c) { raw += c; });
    req.on('end', function () {
      try { resolve(raw ? JSON.parse(raw) : {}); } catch (e) { resolve({}); }
    });
  });
}

function authUser(req) {
  const header = req.headers.authorization || '';
  const token = header.replace(/^Bearer\s+/i, '');
  return tokens.get(token) || null;
}

function publicUser(u) {
  return {
    id: u.id,
    email: u.email,
    user_metadata: { display_name: u.display_name }
  };
}

const server = http.createServer(async function (req, res) {
  const url = new URL(req.url, 'http://localhost:' + PORT);
  const path = url.pathname;

  if (req.method === 'OPTIONS') return send(res, 204);

  // ---- Auth: signup ----
  if (path === '/auth/v1/signup' && req.method === 'POST') {
    const body = await readBody(req);
    const email = String(body.email || '').toLowerCase();
    if (users.some(function (u) { return u.email === email; })) {
      return send(res, 400, { error_code: 'user_already_exists', msg: 'User already registered' });
    }
    const user = {
      id: uid(),
      email: email,
      password: body.password,
      display_name: (body.data && body.data.display_name) || email.split('@')[0]
    };
    users.push(user);
    profiles.push({
      id: user.id,
      email: user.email,
      display_name: user.display_name,
      progress: {},
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    });
    const token = 'token-' + uid();
    tokens.set(token, user);
    return send(res, 200, {
      access_token: token,
      refresh_token: 'refresh-' + uid(),
      expires_in: 3600,
      user: publicUser(user)
    });
  }

  // ---- Auth: password login ----
  if (path === '/auth/v1/token' && req.method === 'POST') {
    const body = await readBody(req);
    const email = String(body.email || '').toLowerCase();
    const user = users.find(function (u) { return u.email === email; });
    if (!user || user.password !== body.password) {
      return send(res, 400, { error_code: 'invalid_grant', msg: 'Invalid login credentials' });
    }
    const token = 'token-' + uid();
    tokens.set(token, user);
    return send(res, 200, {
      access_token: token,
      refresh_token: 'refresh-' + uid(),
      expires_in: 3600,
      user: publicUser(user)
    });
  }

  // ---- Auth: logout ----
  if (path === '/auth/v1/logout' && req.method === 'POST') {
    const header = req.headers.authorization || '';
    tokens.delete(header.replace(/^Bearer\s+/i, ''));
    return send(res, 204);
  }

  // ---- REST: profiles ----
  if (path === '/rest/v1/profiles') {
    const user = authUser(req);
    if (!user) return send(res, 401, { message: 'JWT required' });

    if (req.method === 'GET') {
      const idFilter = url.searchParams.get('id');
      let rows = profiles;
      if (idFilter && idFilter.startsWith('eq.')) {
        const wanted = idFilter.slice(3);
        rows = rows.filter(function (p) { return p.id === wanted; });
      }
      return send(res, 200, rows);
    }

    if (req.method === 'POST') {
      const body = await readBody(req);
      const existing = profiles.find(function (p) { return p.id === body.id; });
      if (existing) {
        Object.assign(existing, body, { updated_at: new Date().toISOString() });
      } else {
        profiles.push(Object.assign({ created_at: new Date().toISOString() }, body));
      }
      return send(res, 201);
    }
  }

  send(res, 404, { message: 'Not found: ' + path });
});

server.listen(PORT, function () {
  console.log('Mock Supabase berjalan di http://localhost:' + PORT);
  console.log('Anon key: ' + ANON_KEY);
});
