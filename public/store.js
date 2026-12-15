// Couche de données : traduit les chemins de l'app en requêtes Supabase.
//   data/users/<moi>/<doc>  -> private_docs    (privé)
//   members/<id>            -> duo_members     (partagé dans le duo)
//   duo/current             -> duos.challenge  (partagé dans le duo)
window.openStore = function (sb, uid) {
  const POLL = 20000, subs = new Map(), meta = { fromCache: false };
  let duo = null, writes = 0, running = null, again = false;

  const check = r => {
    if (!r.error) return r.data;
    const network = !r.status || r.status === 429 || r.status >= 500;
    throw { code: network ? 'unavailable' : 'refused', message: r.error.message };
  };
  const call = async q => {
    try { return check(await q); }
    catch (e) { throw e.code ? e : { code: 'unavailable', message: String(e) }; }
  };
  const snap = (id, data) => ({ id, exists: !!data, data: () => data || undefined, metadata: meta });
  const list = rows => ({ docs: rows.map(([id, d]) => snap(id, d)), metadata: meta });

  // PostgREST limite le nombre de lignes par réponse : on lit par pages.
  async function allDocs() {
    const out = [];
    for (let from = 0; ; from += 500) {
      const page = await call(sb.from('private_docs').select('id,data').order('id').range(from, from + 499));
      out.push(...page);
      if (page.length < 500) return out;
    }
  }
  async function read() {
    do {
      again = false;
      const at = writes;
      const [docs, members, duos] = await Promise.all([
        allDocs(),
        call(sb.from('duo_members').select('user_id,data')),
        call(sb.from('duos').select('id,challenge,invite_code,invite_expires'))
      ]);
      // Une écriture a eu lieu pendant la lecture : le résultat peut être périmé.
      if (at !== writes) { again = true; continue; }
      duo = duos[0] || null;
      subs.get('data/users/' + uid)?.(list(docs.map(d => [d.id, d.data])));
      subs.get('members')?.(list(members.map(m => [m.user_id, m.data])));
      subs.get('duo/current')?.(snap('current', duo?.challenge));
    } while (again);
  }
  const refresh = () => {
    if (running) { again = true; return running; }
    return running = read().finally(() => { running = null; });
  };
  const write = async q => { writes++; try { return await call(q); } finally { writes++; } };

  async function save(path, data) {
    const p = path.split('/'), id = p.at(-1);
    if (p[0] === 'data') return write(data
      ? sb.from('private_docs').upsert({ user_id: uid, id, data, updated_at: new Date().toISOString() })
      : sb.from('private_docs').delete().eq('user_id', uid).eq('id', id));
    if (path === 'members/' + uid && data) {
      const r = await write(sb.from('duo_members').update({ data }).eq('user_id', uid).select('user_id'));
      if (!r.length) throw { code: 'refused', message: 'not_member' };
      return;
    }
    if (path === 'duo/current' && duo) return write(sb.from('duos').update({ challenge: data }).eq('id', duo.id));
    throw { code: 'refused', message: 'path' };
  }
  const on = (path, cb) => { subs.set(path, cb); };
  const quiet = () => refresh().catch(() => {});
  setInterval(() => { if (!document.hidden) quiet(); }, POLL);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) quiet(); });
  addEventListener('online', quiet);

  return {
    collection: path => ({ onSnapshot: cb => on(path, cb) }),
    doc: path => ({ set: d => save(path, d), delete: () => save(path, null), onSnapshot: cb => on(path, cb) }),
    refresh,
    invite: () => duo?.invite_code && new Date(duo.invite_expires) > new Date() ? duo.invite_code : null,
    newInvite: async name => { await write(sb.rpc('invite_to_duo', { p_name: name })); await refresh(); },
    join: async (code, name) => { await write(sb.rpc('join_duo', { p_code: code, p_name: name })); await refresh(); },
    leave: async () => { await write(sb.from('duo_members').delete().eq('user_id', uid)); await refresh(); }
  };
};
