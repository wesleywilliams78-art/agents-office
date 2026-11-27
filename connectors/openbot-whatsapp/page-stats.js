// The fixed script OpenBot runs on WhatsApp Web for the daily counts (daily.mjs sends it; OPTS is filled in there).
// It reads the browser's own records, read-only: names, times, direction and kind, never message text, and opens no chat.
(async () => {
  const OPTS = __OPTS__;
  const db = (await indexedDB.databases()).some(d => d.name === 'model-storage') && await new Promise((y, n) => { const r = indexedDB.open('model-storage'); r.onsuccess = () => y(r.result); r.onerror = () => n(r.error); });
  if (!db) return JSON.stringify({ ok: false, why: 'WhatsApp Web has no message records here' });
  const all = s => ![...db.objectStoreNames].includes(s) ? Promise.resolve([]) : new Promise((y, n) => { const r = db.transaction(s, 'readonly').objectStore(s).getAll(); r.onsuccess = () => y(r.result); r.onerror = () => n(r.error); });
  const [msgs, chats, contacts, groups] = await Promise.all(['message', 'chat', 'contact', 'group-metadata'].map(all));
  db.close();
  const str = v => typeof v === 'string' ? v : (v && v._serialized) || '';
  const map = a => new Map(a.map(x => [str(x.id), x]));
  const C = map(contacts), H = map(chats), G = map(groups);
  const named = id => {
    const end = '…' + id.split('@')[0].slice(-4);
    if (id.endsWith('@g.us')) return (G.get(id) || {}).subject || (H.get(id) || {}).name || 'Unnamed group ' + end;
    const c = C.get(id) || {}, p = C.get(str(c.phoneNumber)) || {};
    return c.name || p.name || (H.get(id) || {}).name || c.pushname || p.pushname || 'Unnamed ' + end;
  };
  const NOT = new Set(['unknown', 'reaction', 'protocol', 'revoked', 'notification', 'notification_template', 'e2e_notification', 'gp2', 'call_log', 'ciphertext', 'poll_vote', 'album', 'newsletter_notification']);
  const parts = m => str(m.id).split('_');
  const self = new Set();
  for (const m of msgs) { const p = parts(m); if (p[0] !== 'true') continue; if (p[1] && p[1].endsWith('@g.us') && p[3]) self.add(p[3]); if (str(m.from) && str(m.from) === str(m.to)) self.add(p[1]); }
  const day = t => new Date(t * 1000).toLocaleDateString('en-CA');
  const now = new Date(), since = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6) / 1000;
  const week = msgs.filter(m => m.t >= since).sort((a, b) => a.t - b.t);
  const list = new Map(), grid = Array.from({ length: 7 }, () => Array(24).fill(0)), types = {}, days = new Set(), left = { ignored: 0, self: 0, notMessages: 0 }, skipped = new Set();
  for (const m of week) {
    const p = parts(m), id = p[1] || '';
    if (p.length < 3 || NOT.has(m.type) || !/@(lid|c\.us|g\.us)$/.test(id)) { left.notMessages++; continue; }
    if (self.has(id)) { left.self++; continue; }
    if (OPTS.ignore.includes(id)) { left.ignored++; skipped.add(id); continue; }
    const mine = p[0] === 'true', way = mine ? 'out' : 'in';
    let c = list.get(id);
    if (!c) list.set(id, c = { name: String(named(id)).slice(0, 60), group: id.endsWith('@g.us'), in: 0, out: 0, lags: [], pending: 0 });
    c[way]++;
    const kind = { chat: 'text', ptt: 'voice' }[m.type] || m.type;
    (types[kind] = types[kind] || { in: 0, out: 0 })[way]++;
    days.add(day(m.t));
    if (!mine) { const d = new Date(m.t * 1000); grid[(d.getDay() + 6) % 7][d.getHours()]++; if (!c.group && !c.pending) c.pending = m.t; }
    else if (c.pending) { c.lags.push(m.t - c.pending); c.pending = 0; }
  }
  const median = a => { if (!a.length) return null; const s = a.slice().sort((x, y) => x - y), h = s.length >> 1; return Math.round((s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2) / 60); };
  const rows = [...list.values()].sort((a, b) => b.in + b.out - a.in - a.out);
  const sum = k => rows.reduce((n, c) => n + c[k], 0);
  return JSON.stringify({
    ok: true, from: day(since), to: days.size ? [...days].sort().pop() : '', days: days.size, in: sum('in'), out: sum('out'), replyMin: median(rows.flatMap(c => c.lags)),
    chats: rows.map(c => ({ name: c.name, group: c.group, in: c.in, out: c.out, replies: c.lags.length, replyMin: median(c.lags) })), grid, types,
    left: { ignoredChats: skipped.size, ignored: left.ignored, self: left.self, notMessages: left.notMessages },
  });
})()
