// A task that was running when the office stopped has no process behind it any more, and would sit at "doing" for ever.
// On start-up each one is put right: a task that was still on its first pass only reads and drafts, so it simply starts
// again; a task still queued at "next" (never started) is started too; one that was already past the owner's OK is put back in front of the owner instead of being repeated,
// because its outbound step (a draft, a post) may or may not have gone through.
// An approval or send-back still waiting its turn (queuedAt: the run deletes it as it starts) never ran either, so it is
// started as the owner asked (queuedRun). Without that record the card is released for the owner to answer again.
export function recover(list) {
  const requeue = [], held = [];
  for (const t of list) {
    if (t.state === 'next' && !t.piece) { requeue.push(t.id); continue; } // queued but never started: the in-memory queue died with the old process (a routine that fired just before a restart)
    if (t.state === 'waiting' && t.queuedAt) {
      if (t.queuedRun) requeue.push(t.id);
      else { delete t.queuedAt; t.ask = `The office restarted before your answer on "${t.title}" was carried out. Nothing ran. Answer it again.`; held.push(t.id); }
      continue;
    }
    if (t.state !== 'doing') continue;
    if (t.draft && t.waitingAt) {
      t.state = 'waiting';
      t.ask = `The office restarted while "${t.title}" was being carried out after your OK. Check whether it went through before you approve it again.`;
      held.push(t.id);
    } else {
      t.state = 'next'; delete t.ask;
      for (const p of t.team?.pieces || []) if (p.state === 'doing') p.state = 'next';
      requeue.push(t.id);
    }
  }
  return { requeue, held };
}
