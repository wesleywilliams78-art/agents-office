// Build: tasks. Open action items from the latest Plaud call notes, tick them off on the widget.
const M = Modifier, { Normal, SemiBold, Bold } = FontWeight, middle = Alignment.CenterVertically;
const K = { ground: ColorProvider("#B5EBEF", "#0A3A42"), ink: ColorProvider("#06343B", "#FFFFFF"), soft: ColorProvider("#39696F", "#B6C4C6"), muted: ColorProvider("#3A6B71", "#8CA2A6"), box: ColorProvider("#D6F4F6", "#082D33"), line: ColorProvider("#73A5AB", "#67858A"), accent: ColorProvider("#0A5A66", "#8EE3EB"), onAccent: ColorProvider("#FFFFFF", "#0A3A42"), track: ColorProvider("#97CCD0", "#345B62") };
const edge = ctx => (ctx.width < 150 || ctx.height < 130 ? 16 : 20);
const say = (text, size, weight, color, m = M, more) => Text(String(text), m, { fontSize: size, fontWeight: weight, color, letterSpacing: 0, maxLines: 1, overflow: TextOverflow.Ellipsis, ...(more?.maxLines > 1 && size < 20 ? { lineHeight: size * 1.3 } : {}), ...more });
const well = (m, ...kids) => Column(m.background(K.box, RoundedCornerShape(16)).padding({ horizontal: 14, vertical: 12 }), ...kids);
const pill = (text, onClick, m = M, high = 40) => Button(m.height(high), { onClick, shape: CircleShape, colors: ButtonDefaults.buttonColors({ containerColor: K.accent, contentColor: K.onAccent }), contentPadding: PaddingValues({ horizontal: 14 }) }, say(text, 15, SemiBold));
const disc = (icon, says, onClick, size = 32) => FilledIconButton(M.size(size), { onClick, colors: IconButtonDefaults.filledIconButtonColors({ containerColor: K.track, contentColor: K.ink }) }, Icon(icon, M.size(20), { bold: true, contentDescription: says }));
const tick = done => Box(done ? M.size(22).background(K.accent, CircleShape) : M.size(22).border(2, K.line, CircleShape),{ contentAlignment: Alignment.Center }, done ? Icon("check", M.size(14), { tint: K.onAccent, bold: true }) : null);
const fits = (room, pitch, ctx) => Math.max(1, Math.floor(room / (pitch * Math.min(ctx.fontScale, 1.2)) + (ctx.fontScale > 1 ? 0.15 : 0)));
const EVERY = 30, LATE = (EVERY - 1) * 60000, str = v => (typeof v === "string" ? v : "");

// Plaud notes list each action item as a checkbox line: text, a dash, owner, a semicolon, date.
const hash = t => [...t].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7).toString(36);
const short = d => d.replace(/,? \d{4}$/, "").replace(/\b([A-Z][a-z]{2})[a-z]+(?= \d)/, "$1");
const itemsOf = (text, fid, rec) => {
  const sec = text.split(/^## /m).find(p => /^action items/i.test(p));
  if (!sec) return [];
  return sec.split("\n").map(l => l.match(/^\s*- \[( |x|X)\]\s+(.+)$/)).filter(m => m && m[1] === " ").map(m => {
    const body = m[2].trim().replace(/\.$/, ""), i = body.lastIndexOf(" — ");
    let t = body, who = "", due = "";
    if (i > 0) { t = body.slice(0, i); const rest = body.slice(i + 3), j = rest.indexOf(";"); who = (j < 0 ? rest : rest.slice(0, j)).trim(); due = j < 0 ? "" : rest.slice(j + 1).trim(); }
    if (/not specified|not stated|no date/i.test(who)) who = "";
    if (/no dates? stated|not stated|^he said|^she said/i.test(due)) due = "";
    due = short(due.replace(/^week of /i, "")); if (due.length > 14) due = "";
    return { id: fid.slice(-5) + hash(t), t: t.slice(0, 160), meta: [who.split(" - ")[0].slice(0, 12), due].filter(Boolean).join(" · ") || rec.slice(0, 14) };
  });
};
const bodyOf = r => { let d = r.data ?? null; if (d && typeof d.result === "string") d = JSON.parse(d.result); else if (d && d.result && typeof d.result === "object") d = d.result; if (!d && r.text) d = JSON.parse(r.text); if (!d || typeof d !== "object") throw new Error("Plaud gave another shape"); return d; };

widget = {
  initialState: { items: [], done: {}, at: 0, byTap: false, armed: null }, refreshMinutes: EVERY,
  leftOut: { small: ["refresh"] },
  timeline(ctx) { const a = ctx.state.armed; return a && a.until > ctx.now ? [{ at: a.until, state: { armed: null } }] : []; },
  // Some servers do not mark reads as reads: then the host refuses load(), and the list loads by a tap.
  async load(ctx, tap) {
    if (ctx.state.byTap && !tap) return;
    try { await widget.pull(ctx); } catch (e) { if (!tap && /changes things/.test(String(e.message))) { ctx.state.byTap = true; return; } throw e; }
  },
  async pull(ctx) {
    const lf = await connector.call("list_files", { page_size: 10 });
    if (!lf.text && lf.data == null) return;
    const files = bodyOf(lf).data;
    if (!Array.isArray(files)) throw new Error("list_files gave another shape");
    const recent = files.filter(f => f && f.id && f.duration > 60000).slice(0, 6);
    const notes = await Promise.all(recent.map(async f => { try { return { f, text: str(bodyOf(await connector.call("get_note", { file_id: f.id, note_index: 0, limit: 16000 })).text) }; } catch (e) { return null; } }));
    if (recent.length && !notes.some(Boolean)) throw new Error("get_note failed");
    const seen = new Set(), items = [];
    for (const n of notes) if (n) for (const it of itemsOf(n.text, n.f.id, str(n.f.name).replace(/^\d\d-\d\d\s+/, "").split(":")[0].slice(0, 30))) if (!seen.has(it.id)) { seen.add(it.id); items.push(it); }
    ctx.state.items = items.slice(0, 40); ctx.state.at = ctx.now;
    for (const k of Object.keys(ctx.state.done)) if (!seen.has(k)) delete ctx.state.done[k];
  },
  actions: {
    async refresh(ctx) { try { await widget.load(ctx, true); ctx.state.armed = null; } catch (e) { if (!e.declined) throw e; ctx.state.armed = e.confirm ? { until: ctx.now + 20000 } : null; } },
    tick(ctx, a) { if (a.value === false) delete ctx.state.done[a.id]; else ctx.state.done[a.id] = 1; },
  },
  render(ctx) {
    const W = ctx.width, H = ctx.height, E = edge(ctx), s = ctx.state, done = s.done, small = ctx.size === "small", wide = ctx.size === "wide", flat =H < 130 && !small, narrow = W < 150;
    const items = s.items, open = items.filter(i => !done[i.id]), first = open[0];
    const failed = !!ctx.loadError && ctx.now - s.at > LATE;
    const [big, note] = failed ? ["Not loaded", "Try again"] : !s.at ? ["Reading calls", "From Plaud"] : ["All clear", "No open actions"];
    const level = h => LinearProgressIndicator(M.fillMaxWidth().height(h), { progress: items.length ? (items.length - open.length) / items.length : 0, color: K.accent, trackColor: K.track });   // share ticked off
    const total = open.length + " open", wait = s.byTap && !items.length, armed = !!s.armed && s.armed.until > ctx.now;
    const loadBtn = (m, high) => pill(armed ? "Tap again" : "Load", action("refresh"), m, high);
    if (small) return Surface({ color: K.ground, contentColor: K.ink }, Column(M.fillMaxSize().padding(E), { verticalArrangement: Arrangement.spacedBy(4) },
      first ? say(total, total.length > 6 ? 20 : 28, Bold, K.ink) : say(big, 20, Bold, K.ink, M, { maxLines: 2 }),
      level(10),
      first ? say(first.t, 13, Normal, K.ink, M.weight(1), { maxLines: H >= 160 ? 3 : 2 }) : Spacer(M.weight(1)),
      first ? pill("Done", action("tick", { id: first.id }), M.fillMaxWidth(), H >= 170 ? 40 : 32) : wait ? loadBtn(M.fillMaxWidth(), 32) : disc("arrowClockwise", "Refresh", action("refresh"))));
    const again = wait ? null : disc("arrowClockwise", "Refresh", action("refresh")), noun = narrow ? total : total + " actions";
    const head = flat ? Column(M.width(W * 0.3).fillMaxHeight(), { verticalArrangement: Arrangement.spacedBy(4) }, say(noun, 15, SemiBold, K.ink, M, { maxLines: 2 }), again)
      : Column(M.fillMaxWidth(), { verticalArrangement: Arrangement.spacedBy(8) }, Row(M.fillMaxWidth(), { horizontalArrangement: Arrangement.spacedBy(8), verticalAlignment: middle }, say(items.length ? noun : big, 17, SemiBold, K.ink, M.weight(1), { maxLines: 2 }), again), items.length ? level(12) : null);
    let body;
    if (!items.length) body = well(flat ? M.weight(1).fillMaxHeight() : M.fillMaxWidth().weight(1), { verticalArrangement: Arrangement.spacedBy(8, middle), horizontalAlignment: Alignment.CenterHorizontally }, wait ? null : say(big, 17, SemiBold, K.ink, M, { maxLines: 2 }), wait ? loadBtn(M, 40) : say(note, 15, Normal, K.soft, M, { maxLines: 2 }));
    else {
      const k = Math.min(items.length, fits(flat ? H - 24 : H - 2 * E - 64, flat ? 40 : narrow ? 70 : wide ? 48 : W < 250 ? 88 : 62, ctx));
      const row = (i, it) => { const d = !!done[it.id];
        return Row(M.fillMaxWidth().fillParentMaxHeight(1 / k).toggleable(d, action("tick", { id: it.id })).padding({ vertical: 6 }).semantics({ contentDescription: (d ? "Done" : "Not done") + ", action " + (i + 1) }), { horizontalArrangement: Arrangement.spacedBy(narrow ? 8 : 12), verticalAlignment: middle },
          tick(d),
          Column(M.weight(1), { verticalArrangement: Arrangement.spacedBy(4) },
            say(it.t, 13, d ? Normal : SemiBold, d ? K.muted : K.ink, M, { maxLines: flat || wide ? 1 : narrow ? 3 : 2, textDecoration: d ? TextDecoration.LineThrough : TextDecoration.None }),
            flat || narrow ? null : say(it.meta, 13, Normal, K.soft, M, { maxLines: W < 250 ? 2 : 1 }))); };
      body = LazyColumn(flat ? M.weight(1).fillMaxHeight() : M.fillMaxWidth().weight(1), itemsIndexed(items, { key: (i, it) => it.id }, row));
    }
    return Surface({ color: K.ground, contentColor: K.ink }, flat ? Row(M.fillMaxSize().padding({ horizontal: E, vertical: 12 }), { horizontalArrangement: Arrangement.spacedBy(12) }, head, body)
      : Column(M.fillMaxSize().padding(E), { verticalArrangement: Arrangement.spacedBy(12) }, head, body));
  },
};
