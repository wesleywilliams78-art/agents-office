# Handover, 27 Nov 2026 (late): Outlook mail reviewed into the Brain

Follows `docs/HANDOVER-27-nov-outlook-calendar-sync.md` (the connector build and the Google calendar copy). Read that one for the connector itself.

## Done in this chat
- **Every Outlook mail read** (YSF Advisory: Inbox, its client folders Qamaria/Creamy/YSF/Imrans/Manual Magic, Sent Items, Dec 2025 to 27 Nov 2026, about 290 mails; Qamaria mailbox: its 4 mails). Not read: YSF Deleted Items (1,413) and Gmail.
- **Six new Brain notes**, facts the Brain did not hold, each line sourced to a mail: `30-Customers/{creamy,qamaria-uk,qamaria-us,imrans-diner,manual-magic}-from-outlook-mail.md` and `10-Business/ysf-advisory-from-outlook-mail.md`. Linked from the foot of `30-Customers/client-list.md`.
- **17 older notes corrected** where the mail is newer (Square 0.79% and its answers, Luke Nolan's title, Nory quote and 4 Dec call, Asmi→Azmi, Hatim→Hatem, Creamy royalty note in the numbers ledger (figures not recalculated), Harlyy intro marked sent, labour-model NI and holiday rates, Imran's site = London Road, Tawheed's and Imran's emails, Manual Magic teaser and Manual.to, billing May and Mary invoice notes, Kayana dates and contacts, pipeline last contact). Backups: `data/brain-backups/outlook-review-20261127-202647/`.
- **16 attachments saved** to Brain `50-Emails/Attachments/{ysfadvisory,qamariacoffee}/<date>/`, listed at the foot of each client note. Strømmen drawings not saved (already in the Brain; Turnor no-copy restriction).
- Kept out on purpose: the Group Operations Director pay terms (Wesley's own pay, not client work; still in the mail), every password, login and payment ID.
- The predecessor chat ("Open Bot", local_b2cefbb9) was archived.

## Waiting on Wesley
1. He said "two things" for the calendar work and gave only one. Ask what the second was. (Asked, not yet answered.)
2. Two past meetings left out of Google as possible duplicates: 23 Sep 16:35 "Regional Director – Virtual Coffee" (vs "Joe & Juice (YSF Email)" 16:30) and 5 Nov 07:00–19:00 "Imran's Diner – Assessment" (vs "Operational Observations: client restaurant" 08:30–17:30). Add either if separate.
3. Calendar flags from the first handover: 2 Feb "Service" 09:00–10:00 in Google vs 09:00–16:00 at BrewDog Waterloo in Outlook (and the Doha–Manchester flight lands 12:20); Imran's Diner Monday visits (30 Nov, 7 Dec) clash with Baker Street at 17:00; Google "Creamy check-in" has no end, Outlook ends 5 Mar 2027.
4. Delete the 20 Nov "runwell login" mail in the YSF inbox once the login is stored safely (password in plain text).
5. Pay terms: file them to the Brain or not (recommend no; they are his own).
6. Read Deleted Items and Gmail the same way? Not asked yet.
7. Chrome on office desks can reach any signed-in mailbox (open from before).
8. Nothing committed. Uncommitted from this work: `connectors/outlook/`, `mcp.mjs`, the `check.mjs` step (that file holds other sessions' changes too), `docs/INDEX.md`, both handover notes. Push only to `fork`.

## Check next
- First `outlook-calendar-sync` run Sat 28 Nov 07:30; first `outlook-review` Mon 30 Nov 08:00. Both need the PC on and classic Outlook open.
- Baker Street design sign-off Mon 30 Nov 18:00 (plans saved in the Brain).

## How the review was done (to repeat it)
Read-only COM scripts (not the connector, which caps at 31 days and fixed folders): export each folder's mail to JSON, split by client on folder and sender, one Sonnet reader per client checks the Brain and drafts only new facts, then file. The scripts were in the chat's scratchpad and are gone; rebuild from this outline.
