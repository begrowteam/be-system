/* BE SYSTEM · cuentas por empresa.
   1) Puerta: sin sesión no se entra al sistema.
   2) Copia en la nube: todo lo que el sistema guarda en el navegador sube a la base de BeGrow,
      en la fila de la empresa que inició sesión. */
(function () {
  const C = window.BE_NUBE || {}, KS = 'be-sesion', KD = 'be-nube-sucio';
  const FIJAS = ['sistema-empresa-v1', 'mi-empresa', 'mi-logo', 'mis-inspi', 'mi-drive', 'be-bot-pasos'];
  const propia = k => FIJAS.includes(k) || String(k).startsWith('be-extra-');
  const set0 = Storage.prototype.setItem, rem0 = Storage.prototype.removeItem;
  const lee = k => { try { return JSON.parse(localStorage.getItem(k) || 'null') } catch { return null } };
  const ENTRAR = new URL('../entrar.html', location.href).href;
  let ses = lee(KS);

  const limpiar = () => { for (const k of Object.keys(localStorage)) if (propia(k)) rem0.call(localStorage, k); rem0.call(localStorage, KD) };
  const fuera = () => { limpiar(); rem0.call(localStorage, KS); location.replace(ENTRAR) };

  if (!C.url || !C.llave || !ses || !ses.refresh || !ses.empresa) {
    document.documentElement.style.visibility = 'hidden'; location.replace(ENTRAR); return;
  }

  async function token() {
    if (ses.exp - 60 > Date.now() / 1000) return ses.access;
    const r = await fetch(C.url + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: { apikey: C.llave, 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: ses.refresh }) });
    if (r.status === 400 || r.status === 401) { fuera(); throw new Error('sesión vencida') }
    if (!r.ok) throw new Error('sin conexión');
    const j = await r.json();
    ses = { ...ses, access: j.access_token, refresh: j.refresh_token, exp: Math.floor(Date.now() / 1000) + j.expires_in };
    set0.call(localStorage, KS, JSON.stringify(ses)); return ses.access;
  }
  const cab = async () => ({ apikey: C.llave, Authorization: 'Bearer ' + await token(), 'Content-Type': 'application/json' });

  const sucio = new Set(lee(KD) || []);
  let reloj, subiendo = false, estado = 'ok';
  const pinta = () => { const e = document.getElementById('nube-est'); if (e) { e.textContent = estado === 'ok' ? 'Guardado' : estado === 'sube' ? 'Guardando' : 'Sin conexión'; e.dataset.e = estado } };
  function marca(k) { sucio.add(k); set0.call(localStorage, KD, JSON.stringify([...sucio])); estado = 'sube'; pinta(); clearTimeout(reloj); reloj = setTimeout(subir, 1500) }

  async function subir(alSalir) {
    if (subiendo || !sucio.size) return; subiendo = true;
    const ks = [...sucio], filas = ks.map(k => ({ empresa_id: ses.empresa.id, clave: k, valor: localStorage.getItem(k) }));
    try {
      const r = await fetch(C.url + '/rest/v1/be_datos?on_conflict=empresa_id,clave', { method: 'POST', keepalive: !!alSalir && JSON.stringify(filas).length < 60000, headers: { ...await cab(), Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify(filas) });
      if (!r.ok) throw new Error(r.status);
      for (const k of ks) if (localStorage.getItem(k) === filas.find(f => f.clave === k).valor) sucio.delete(k);
      set0.call(localStorage, KD, JSON.stringify([...sucio])); ses.visto = new Date().toISOString(); set0.call(localStorage, KS, JSON.stringify(ses));
      estado = sucio.size ? 'sube' : 'ok';
    } catch { estado = 'mal'; clearTimeout(reloj); reloj = setTimeout(subir, 15000) }
    subiendo = false; pinta(); if (sucio.size && estado !== 'mal') { clearTimeout(reloj); reloj = setTimeout(subir, 1500) }
  }

  /* solo sube lo que de verdad cambió: al abrir, el sistema vuelve a guardar lo mismo y eso no debe pisar la nube */
  Storage.prototype.setItem = function (k, v) { const era = this === localStorage && propia(k) ? this.getItem(k) : null; set0.call(this, k, v); if (this === localStorage && propia(k) && era !== String(v)) marca(k) };
  Storage.prototype.removeItem = function (k) { const era = this === localStorage && propia(k) ? this.getItem(k) : null; rem0.call(this, k); if (this === localStorage && propia(k) && era !== null) marca(k) };

  /* Si la empresa guardó algo desde otro computador, se trae al abrir. */
  async function bajar() {
    if (sucio.size) return subir();
    try {
      const r = await fetch(C.url + '/rest/v1/be_datos?select=clave,valor,actualizado&empresa_id=eq.' + ses.empresa.id + (ses.visto ? '&actualizado=gt.' + encodeURIComponent(ses.visto) : ''), { headers: await cab() });
      if (!r.ok) return; const filas = await r.json(); let cambio = false;
      for (const f of filas) { if (!propia(f.clave)) continue; const a = localStorage.getItem(f.clave); if (a !== f.valor) { cambio = true; if (f.valor == null) rem0.call(localStorage, f.clave); else set0.call(localStorage, f.clave, f.valor) } }
      ses.visto = new Date().toISOString(); set0.call(localStorage, KS, JSON.stringify(ses));
      if (cambio) location.reload();
    } catch { estado = 'mal'; pinta() }
  }

  addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') subir(true) });
  addEventListener('pagehide', () => subir(true));
  addEventListener('online', () => subir());

  addEventListener('DOMContentLoaded', () => {
    const barra = document.getElementById('barra'); if (!barra) return;
    const st = document.createElement('style');
    st.textContent = '#nube{display:flex;align-items:center;gap:8px;font-size:12px;white-space:nowrap}#nube b{font-weight:600;max-width:150px;overflow:hidden;text-overflow:ellipsis}#nube-est{opacity:.6}#nube-est[data-e=mal]{color:#EA5228;opacity:1}#nube button{font:inherit;padding:6px 10px;border-radius:8px;border:1px solid currentColor;background:none;color:inherit;opacity:.75;cursor:pointer}#nube button:hover{opacity:1}@media(max-width:720px){#nube b,#nube-est{display:none}}';
    document.head.appendChild(st);
    const d = document.createElement('div'); d.id = 'nube';
    const b = document.createElement('b'); b.textContent = ses.empresa.nombre; b.title = 'Empresa con la que entraste';
    const e = document.createElement('span'); e.id = 'nube-est';
    const s = document.createElement('button'); s.type = 'button'; s.textContent = 'Salir';
    s.onclick = async () => { s.disabled = true; clearTimeout(reloj); await subir(); if (sucio.size && !confirm('Hay cambios que no se han guardado en la nube porque no hay conexión. Si sales ahora se pierden. ¿Salir de todos modos?')) { s.disabled = false; return } try { await fetch(C.url + '/auth/v1/logout?scope=local', { method: 'POST', headers: await cab() }) } catch {} fuera() };
    d.append(b, e);
    if (ses.varias) { const c = document.createElement('button'); c.type = 'button'; c.textContent = 'Cambiar'; c.title = 'Entrar a otra de tus empresas';
      c.onclick = async () => { c.disabled = true; clearTimeout(reloj); await subir(); if (sucio.size) { c.disabled = false; return alert('Hay cambios sin guardar en la nube porque no hay conexión. Espera a que diga Guardado.') } location.href = new URL('../entrar.html?cambiar=1', location.href).href }; d.append(c) }
    d.append(s); barra.insertBefore(d, document.getElementById('nueva')); pinta(); bajar();
  });
})();
