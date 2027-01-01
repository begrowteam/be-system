/* Perfil de la empresa: cada empresa ve solo las áreas que le sirven, con los nombres de su negocio.
   Se guarda en 'be-extra-perfil' (sube a la nube con lo demás). Si no hay perfil, el sistema queda como la plantilla. */
const PERFIL = (() => { try { return JSON.parse(localStorage.getItem('be-extra-perfil') || 'null') || {} } catch { return {} } })();
(function () {
  const P = PERFIL, pon = (a, b) => { if (Array.isArray(a) && Array.isArray(b) && b.length) { a.length = 0; a.push(...b) } };
  try { if (typeof CATALOGO !== 'undefined') pon(CATALOGO, P.catalogo) } catch {}
  try { if (typeof PROTOCOLOS !== 'undefined') pon(PROTOCOLOS, P.protocolos) } catch {}
  try { if (typeof RECORRIDOS !== 'undefined') pon(RECORRIDOS, P.recorridos) } catch {}
  try { if (typeof PAGINAS !== 'undefined' && P.paginas) P.paginas.forEach(x => { const p = PAGINAS.find(y => y.id === x.id); if (p) Object.assign(p, x) }) } catch {}
  try { if (typeof CLIENTES !== 'undefined' && P.clientes) for (const k in P.clientes) if (CLIENTES[k]) Object.assign(CLIENTES[k], P.clientes[k]) } catch {}
  try { if (typeof VOZ !== 'undefined' && P.voz) Object.assign(VOZ, P.voz) } catch {}

  /* menú: quita las áreas que la empresa no usa y pone los títulos de su negocio */
  window.BE_MENU = (MENU, V) => {
    const oc = new Set(P.oculta || []), nom = P.nombres || {}, gr = P.grupos || {};
    for (const g of MENU) { if (gr[g[0]]) g[0] = gr[g[0]]; g[1] = g[1].filter(x => !oc.has(x[0])); g[1].forEach(x => { if (nom[x[0]]) x[1] = nom[x[0]] }) }
    for (let i = MENU.length - 1; i >= 0; i--) if (!MENU[i][1].length) MENU.splice(i, 1);
    if (V) oc.forEach(k => { if (k !== 'panel') delete V[k] });
  };
  /* enlaces y bloques de las áreas quitadas */
  try { const oc = P.oculta || []; if (oc.length && typeof document !== 'undefined') { const st = document.createElement('style'); st.textContent = oc.map(k => `a[href^="#/${k}"],[data-ir="${k}"]`).join(',') + '{display:none!important}' + (oc.includes('paginas') ? '.pags{display:none!important}' : '') + '#pon{display:none!important}'; document.head.appendChild(st) } } catch {}
  /* formularios: listas y etiquetas propias. Llave 'tabla.campo' */
  window.BE_FORMS = F => {
    for (const [k, v] of Object.entries(P.opciones || {})) { const [t, c] = k.split('.'), f = F[t] && F[t].c.find(x => x[0] === c); if (f && Array.isArray(v) && v.length) f[2] = v }
    for (const [k, v] of Object.entries(P.etiquetas || {})) { const [t, c] = k.split('.'), f = F[t] && F[t].c.find(x => x[0] === c); if (f) f[1] = v }
  };

  /* palabras: cambia en pantalla las palabras de la plantilla por las del negocio (no toca lo guardado) */
  const may = s => s.charAt(0).toUpperCase() + s.slice(1), M = new Map();
  for (const [a, b] of P.palabras || []) { M.set(a, b); M.set(may(a), may(b)); M.set(a.toUpperCase(), b.toUpperCase()) }
  if (!M.size || typeof document === 'undefined') return;
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const RE = new RegExp('(?<![\\p{L}\\p{N}])(' + [...M.keys()].sort((a, b) => b.length - a.length).map(esc).join('|') + ')(?![\\p{L}\\p{N}])', 'gu');
  const cambia = t => t.replace(RE, m => M.get(m) ?? m), NO = /^(SCRIPT|STYLE|TEXTAREA|OPTION|CODE)$/;
  const fuera = n => { for (let e = n.parentNode; e && e.nodeType === 1; e = e.parentNode) if (NO.test(e.nodeName) || e.id === 'nube' || e.dataset.fijo != null) return true; return false };
  const texto = n => { if (fuera(n)) return; const v = n.nodeValue, r = cambia(v); if (r !== v) n.nodeValue = r };
  const ATR = ['placeholder', 'title', 'aria-label'];
  const recorre = n => {
    if (n.nodeType === 3) return texto(n); if (n.nodeType !== 1) return;
    const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT); let x; while (x = w.nextNode()) texto(x);
    [n, ...n.querySelectorAll('[placeholder],[title],[aria-label]')].forEach(e => ATR.forEach(a => { const v = e.getAttribute && e.getAttribute(a); if (v) { const r = cambia(v); if (r !== v) e.setAttribute(a, r) } }));
  };
  const inicia = () => { recorre(document.documentElement); new MutationObserver(l => { for (const m of l) { if (m.type === 'characterData') texto(m.target); else m.addedNodes.forEach(recorre) } }).observe(document.documentElement, { childList: true, subtree: true, characterData: true }) };
  if (document.body) inicia(); else addEventListener('DOMContentLoaded', inicia);
})();
