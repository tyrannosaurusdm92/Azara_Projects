/* Pass 8 — user-managed alternate histories. Local, bounded, and never merged.
 * Snapshots preserve exact state, draw deck, event IDs and Covenant evidence.
 * No third-party dependency; conforms to canonical Save_System.md.
 */
window.RR_BRANCHES = (() => {
  'use strict';
  const B = window.RR_BRIDGE;
  const PREFIX = 'rise-of-ruqorakai:branch-v1:';
  const MAX_SLOTS = 4;
  const FORMAT = 'rise-of-ruqorakai-branch-v1';
  const esc = B.esc;
  const $ = id => document.getElementById(id);
  const key = n => window.RRQ_CLOUD.scopeKey(PREFIX + n);
  const goodSlot = n => Number.isInteger(n) && n >= 1 && n <= MAX_SLOTS;
  const trim = text => String(text || '').replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, 70);
  const shortDate = value => { const d = new Date(value); return Number.isFinite(d.getTime()) ? d.toLocaleString() : 'unknown date'; };

  function read(n) {
    if (!goodSlot(n)) return { error: 'Invalid slot.' };
    let raw;
    try { raw = localStorage.getItem(key(n)); }
    catch { return { error: 'Browser storage is unavailable.' }; }
    if (!raw) return { empty: true };
    try {
      const envelope = JSON.parse(raw);
      if (!envelope || envelope.format !== FORMAT || envelope.number !== n || !envelope.state) throw Error('Unrecognized checkpoint.');
      const problem = window.RR_VALIDATION.check(envelope.state);
      if (problem) throw Error(problem);
      if (envelope.sha256 !== B.R.hashHex(JSON.stringify(envelope.state))) throw Error('Checkpoint checksum mismatch.');
      return { envelope };
    } catch (err) { return { error: 'Checkpoint is damaged or incompatible: ' + err.message }; }
  }

  function checkpoint(n, name) {
    const active = B.state;
    if (!active || !goodSlot(n)) return B.toast('An active, playable journey is required to create a checkpoint.');
    const before = read(n), fallback = `${active.character.name} · ${active.year} CE`;
    const label = trim(name) || (before.envelope && before.envelope.name) || fallback;
    const save = () => {
      const state = JSON.parse(JSON.stringify(B.state));
      const envelope = { format: FORMAT, number: n, name: label, createdAt: before.envelope?.createdAt || new Date().toISOString(), savedAt: new Date().toISOString(), sha256: B.R.hashHex(JSON.stringify(state)), state };
      try { localStorage.setItem(key(n), JSON.stringify(envelope)); }
      catch (err) { B.toast('Checkpoint could not be stored; browser space or access is insufficient. Export a portable JSON save instead.'); return false; }
      render(); B.toast('Branch ' + n + ' was saved. It will not follow later choices unless you update it.'); return true;
    };
    if (before.envelope || before.error && !before.empty) B.confirmAction('Replace branch ' + n + '?', 'The old checkpoint in this slot will be overwritten. Your active game will not change.', save);
    else save();
  }
  function restore(n) {
    const data = read(n);
    if (!data.envelope) return B.toast(data.error || 'The slot is empty.');
    const entry = data.envelope;
    B.confirmAction('Return to this earlier history?', `Restore ${entry.state.character.name} at revision ${entry.state.revision} in ${entry.state.year} CE? The browser autosave will be replaced. Other checkpoints remain untouched.`, () => {
      // Validate again at commitment in case the slot was changed meanwhile.
      const latest = read(n);
      if (!latest.envelope) return B.toast('Checkpoint has changed or is invalid.');
      try { B.restoreCampaign(latest.envelope.state); $('branch-archive-dialog')?.close(); }
      catch (err) { B.toast('Restore refused: ' + err.message); }
    });
  }
  function erase(n) {
    if (!goodSlot(n)) return;
    B.confirmAction('Delete branch ' + n + '?', 'This permanently erases only the named checkpoint in this browser. The active autosave and portable exports are unaffected.', () => {
      try { localStorage.removeItem(key(n)); render(); B.toast('Checkpoint deleted.'); }
      catch { B.toast('Browser storage cannot be changed.'); }
    });
  }
  function rename(n, name) {
    const result = read(n);
    if (!result.envelope) return B.toast(result.error || 'This branch is empty.');
    const label = trim(name);
    if (!label) return B.toast('Enter a checkpoint name first.');
    result.envelope.name = label;
    try { localStorage.setItem(key(n), JSON.stringify(result.envelope)); render(); B.toast('Branch renamed.'); }
    catch { B.toast('Unable to rename the branch.'); }
  }
  function slotView(n) {
    const result = read(n), data = result.envelope, name = data ? data.name : '', live = !!B.state;
    const status = data ? `${data.state.character.name} · ${data.state.year} CE, day ${data.state.day} · revision ${data.state.revision} · ${shortDate(data.savedAt)}` : result.error ? result.error : 'Unused checkpoint';
    return `<article class="branch-slot${result.error ? ' branch-corrupt' : ''}" aria-label="Branch checkpoint ${n}"><div class="branch-heading"><strong>Branch ${n}</strong><small>${esc(data ? 'Saved history' : result.error ? 'Invalid archive' : 'Empty')}</small></div><p class="small">${esc(status)}</p><label class="field">Branch name<input id="branch-name-${n}" maxlength="70" value="${esc(name)}" placeholder="A name for this alternate journey"></label><div class="inline-actions"><button class="btn ghost" type="button" data-branch-action="save:${n}" ${live ? '' : 'disabled'}>${data ? 'Update checkpoint' : 'Save current journey'}</button><button class="btn ghost" type="button" data-branch-action="restore:${n}" ${data ? '' : 'disabled'}>Restore</button><button class="btn ghost" type="button" data-branch-action="rename:${n}" ${data ? '' : 'disabled'}>Rename</button><button class="btn ghost" type="button" data-branch-action="delete:${n}" ${data || result.error ? '' : 'disabled'}>Delete</button></div></article>`;
  }
  function contents() {
    return `<div class="notice"><strong>Four separate, user-managed histories.</strong> Create a checkpoint before a consequential choice, then return to it to explore another outcome. Checkpoints are immutable until you explicitly update them. They preserve the current draw deck, story evidence, character sheet and quest states; never merge two histories. Your normal autosave remains separate.</div><div class="branch-grid">${[1,2,3,4].map(slotView).join('')}</div><p class="help">These checkpoints stay in this browser only. Export your full JSON save from the Chronicle for portable backup. Storage may be limited or unavailable in private browsing.</p>`;
  }
  function render() {
    const inGame = $('branch-archive-root'), dialog = $('branch-archive-dialog-content');
    if (inGame) inGame.innerHTML = contents();
    if (dialog) dialog.innerHTML = contents();
  }
  function renderInChronicle() {
    const root = $('tab-chronicle'); if (!root) return;
    let section = $('branch-archive-root');
    if (!section) { section = document.createElement('section'); section.id = 'branch-archive-root'; section.className = 'sheet-block branch-archive-section'; root.prepend(section); }
    render();
  }
  function openDialog() { render(); const el = $('branch-archive-dialog'); if (el && !el.open) el.showModal(); }
  document.addEventListener('click', ev => {
    if (ev.target.closest('#archive-open-title')) { openDialog(); return; }
    if (ev.target.closest('#branch-archive-close') || ev.target.closest('#branch-archive-close-bottom')) { $('branch-archive-dialog')?.close(); return; }
    const btn = ev.target.closest('[data-branch-action]'); if (!btn || btn.disabled) return;
    const [verb, num] = btn.dataset.branchAction.split(':'), n = Number(num);
    if (!goodSlot(n)) return;
    const name = $('branch-archive-dialog')?.open && btn.closest('#branch-archive-dialog') ? $(`branch-archive-dialog-content`).querySelector(`#branch-name-${n}`)?.value : $('branch-archive-root')?.querySelector(`#branch-name-${n}`)?.value;
    if (verb === 'save') checkpoint(n, name);
    else if (verb === 'restore') restore(n);
    else if (verb === 'rename') rename(n, name);
    else if (verb === 'delete') erase(n);
  });
  return { read, checkpoint, restore, erase, rename, render, renderInChronicle, openDialog };
})();
