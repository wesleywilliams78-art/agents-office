// Wesley runs this himself, in a terminal, to sign the office into his Telegram account and pick which chats it may read.
//   node connectors\telegram-chats\setup.mjs            sign in if needed (a QR code scanned from his phone), then pick the chats
//   node connectors\telegram-chats\setup.mjs --code     sign in with a login code instead (add --sms to ask for a text)
//   node connectors\telegram-chats\setup.mjs --sign-out  end the office's Telegram session and delete it from this PC
// Everything he types (app key, phone, login code, password) stays in this terminal and in %USERPROFILE%\.claude\channels\telegram-user\.
// The chat list is shown here only; no desk ever sees the chats he did not pick.
import fs from 'node:fs';
import readline from 'node:readline';
import { STATE, FILES, makeClient, allowedChats, newDMsOn } from './mcp.mjs';
const read = () => { try { return JSON.parse(fs.readFileSync(FILES.chats, 'utf8')); } catch { return {}; } };

const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
let hide = false;
rl._writeToOutput = s => { if (!hide) rl.output.write(s); else if (/\r?\n/.test(s)) rl.output.write('\n'); }; // hidden answers are not echoed
const ask = (q, secret = false) => new Promise(res => { rl.question(q, a => { hide = false; res(a.trim().replace(/^["']|["']$/g, '')); }); hide = secret; }); // prompt first, then hide what is typed
const save = (f, s) => { fs.mkdirSync(STATE, { recursive: true }); fs.writeFileSync(f, s); };
const kind = d => d.isUser ? 'person' : d.isChannel && !d.isGroup ? 'channel' : 'group';

async function signOut() {
  const session = fs.existsSync(FILES.session) ? fs.readFileSync(FILES.session, 'utf8').trim() : '';
  if (session) {
    const { Api } = await import('telegram');
    const c = await makeClient(session);
    try { await c.connect(); await c.invoke(new Api.auth.LogOut()); console.log('Signed the office out of Telegram.'); } catch (e) { console.log('Telegram did not confirm the sign-out (' + (e.errorMessage || e.message) + '). End it in Telegram: Settings > Devices > Agents Office.'); }
    try { await c.disconnect(); } catch {}
  }
  for (const f of [FILES.session, FILES.chats]) try { fs.unlinkSync(f); } catch {}
  console.log('Deleted the session and the chat list from this PC. The app key is kept for the next sign-in.');
}

async function main() {
  console.log('\nAgents Office - Telegram sign-in\nThe office will read only the chats you pick and save drafts. It cannot send.\n');
  if (process.argv.includes('--sign-out')) return signOut();

  const app = fs.existsSync(FILES.app) ? JSON.parse(fs.readFileSync(FILES.app, 'utf8')) : {};
  if (!app.apiId || !app.apiHash) {
    console.log('From my.telegram.org > API development tools. Paste with a right-click, then press Enter.\n');
    for (;;) { app.apiId = Number(await ask('  App api_id (a number): ')); if (Number.isInteger(app.apiId) && app.apiId > 0) break; console.log('  That is not a number. Try again.'); }
    for (;;) {
      app.apiHash = (await ask('  App api_hash (32 letters and digits): ')).replace(/\s+/g, '');
      if (/^[0-9a-f]{32}$/i.test(app.apiHash)) break;
      console.log(`  That is ${app.apiHash.length} characters; the api_hash is 32 (letters a-f and digits). Copy it again and paste.`);
    }
    console.clear(); console.log('Agents Office - Telegram sign-in\nApp key saved on this PC.\n'); // the hash does not stay on screen
    save(FILES.app, JSON.stringify(app));
  }

  let session = fs.existsSync(FILES.session) ? fs.readFileSync(FILES.session, 'utf8').trim() : '';
  const c = await makeClient(session);
  await c.connect();
  const needed = !session || !(await c.checkAuthorization());
  if (needed && !process.argv.includes('--code')) {
    // 27 Nov 2026: Telegram stopped sending codes after a few tries (SEND_CODE_UNAVAILABLE), so the default is a QR code scanned from his phone
    const { default: qr } = await import('qrcode-terminal');
    await c.signInUserWithQrCode({ apiId: c.apiId, apiHash: c.apiHash }, {
      qrCode: async ({ token }) => {
        console.clear();
        console.log('Agents Office - Telegram sign-in\n\nOn your phone: Telegram > Settings > Devices > Link Desktop Device, then scan this.\nIt refreshes every 30 seconds until you scan it.\n');
        qr.generate('tg://login?token=' + token.toString('base64url'), { small: true }, s => console.log(s));
      },
      password: hint => ask(`Two-step password${hint ? ' (hint: ' + hint + ')' : ''} (hidden): `, true),
      onError: e => { console.log('  ' + (e.errorMessage || e.message)); return true; },
    });
    session = c.session.save();
    save(FILES.session, session);
    console.clear();
    console.log('Signed in. In Telegram this shows under Settings > Devices as "Agents Office".\n');
  } else if (needed) {
    await c.start({
      phoneNumber: async () => (await ask('Phone number (07... or +44...): ')).replace(/[\s-]/g, '').replace(/^0(?=7)/, '+44'),
      forceSMS: process.argv.includes('--sms'),
      phoneCode: viaApp => ask(viaApp ? 'Login code (a message from "Telegram" inside your Telegram app; add --sms to get a text instead): ' : 'Login code (sent by text message): '),
      password: hint => ask(`Two-step password${hint ? ' (hint: ' + hint + ')' : ''} (hidden): `, true),
      onError: e => { console.log('  ' + (e.errorMessage || e.message)); },
    });
    session = c.session.save();
    save(FILES.session, session);
    console.log('Signed in. In Telegram this shows under Settings > Devices as "Agents Office".\n');
  }

  const now = new Set(allowedChats().map(x => String(x.id)));
  const list = (await c.getDialogs({ limit: 300 })).filter(d => d.title);
  list.forEach((d, i) => console.log(`${String(i + 1).padStart(3)}. ${now.has(String(d.id)) ? '[x]' : '[ ]'} ${d.title}  (${kind(d)})`));
  const pick = await ask('\nNumbers of the chats the office may read, e.g. 1,4,7 (Enter keeps the ticked ones, 0 for none): ');
  if (pick !== '') {
    const nums = pick === '0' ? [] : pick.split(/[,\s]+/).map(Number);
    if (nums.some(n => !Number.isInteger(n) || n < 1 || n > list.length)) throw new Error('Use numbers from the list. Nothing was changed.');
    const chats = [...new Set(nums)].map(n => ({ id: String(list[n - 1].id), name: list[n - 1].title, kind: kind(list[n - 1]) }));
    save(FILES.chats, JSON.stringify({ ...read(), chats, savedAt: new Date().toISOString() }, null, 1));
  }
  const dm = (await ask(`\nAlso read new DMs from people NOT in your Telegram contacts (leads from your LinkedIn link)? y/n (Enter keeps ${newDMsOn() ? 'yes' : 'no'}): `)).toLowerCase();
  if (dm === 'y' || dm === 'n') save(FILES.chats, JSON.stringify({ chats: allowedChats(), ...read(), newDMs: dm === 'y', savedAt: new Date().toISOString() }, null, 1));
  const chats = allowedChats();
  console.log(`\nThe office may read ${chats.length} chat${chats.length === 1 ? '' : 's'}${chats.length ? ': ' + chats.map(x => x.name).join(', ') : ''}${newDMsOn() ? ', plus DMs from people not in your contacts' : ''}.`);
  console.log('Run this again any time to change them. You can close this window.');
  await c.disconnect();
}

main().then(() => { rl.close(); process.exit(0); }, e => { console.log('\nStopped: ' + (e.errorMessage || e.message || e)); rl.close(); process.exit(1); });
