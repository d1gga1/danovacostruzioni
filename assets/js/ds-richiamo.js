/* Danova Stand e Danova Costruzioni — "Ti chiamiamo noi": richiesta con il solo numero di telefono (24/12/2026).
   STESSO FILE sui due siti: testi e colori cambiano in base al dominio. Lo carica ds-live.js, solo sulle pagine nelle lingue in cui rispondiamo al telefono: italiano, inglese e rumeno.
   - riquadro sopra il modulo del preventivo (.rc-card)
   - pulsante da computer in basso a destra, accanto a WhatsApp (.rc-bot)
   - finestra (data-rc su qualsiasi pulsante, oppure window.dsRichiamo())
   Va alla stessa funzione dei moduli (ds/richiesta): arriva via email e nella scheda Richieste dell'area privata. */
(function () {
  'use strict';
  if (window.__dsRc) return; window.__dsRc = 1;
  var D = document, P = location.pathname, LG = String(D.documentElement.lang || 'it').slice(0, 2).toLowerCase();
  if (!/^(it|en|ro)$/.test(LG)) return;
  var SITO = window.DS_SITO || { 'danovastand.com': 'stand', 'danovacostruzioni.it': 'costruzioni' }[location.hostname.replace(/^www\./, '')];
  if (!SITO) return;
  var API = window.DS_RICHIESTA || 'https://hqodsztwzcofdsunnpxa.supabase.co/functions/v1/ds/richiesta', TEL = '+393884706887', TELV = '+39 388 470 6887';
  var COL = SITO === 'costruzioni' ? { a: '#b4c9a9', tx: '#10160e', bg: '#0b0f09', bd: 'rgba(180,201,169,.32)', lk: '#cfe0c6' } : { a: '#FFC93C', tx: '#0b0b0b', bg: '#0f0d07', bd: 'rgba(255,217,122,.3)', lk: '#ffe49f' };
  var X = {
    it: { n: 'Ti chiamiamo noi', h: 'Hai fretta? Ti chiamiamo noi', s: 'Lascia solo il numero: ti richiamiamo entro 24 ore lavorative.', t: 'Il tuo telefono', b: 'Richiamatemi', o: 'oppure raccontaci di più', ok: 'Ricevuto! Ti chiamiamo a questo numero:',
      ko: 'Invio non riuscito. Riprova, oppure scrivici o chiamaci subito:', e: 'Controlla il numero: sembra incompleto.', x: 'Chiudi', pr: '/privacy/', inv: 'Invio…' },
    en: { n: 'Call me back', h: 'In a hurry? We will call you', s: 'Just leave your number: we call you back within 24 working hours.', t: 'Your phone number', b: 'Call me back', o: 'or tell us more', ok: 'Received! We will call you on this number:',
      ko: 'It could not be sent. Try again, or message or call us now:', e: 'Please check the number: it looks incomplete.', x: 'Close', pr: '/en/privacy/', inv: 'Sending…' },
    ro: { n: 'Vă sunăm noi', h: 'Vă grăbiți? Vă sunăm noi', s: 'Lăsați doar numărul: vă sunăm în 24 de ore lucrătoare.', t: 'Telefonul dvs.', b: 'Sunați-mă', o: 'sau spuneți-ne mai multe', ok: 'Am primit! Vă sunăm la acest număr:',
      ko: 'Trimiterea a eșuat. Încercați din nou sau scrieți-ne ori sunați-ne acum:', e: 'Verificați numărul: pare incomplet.', x: 'Închide', pr: SITO === 'costruzioni' ? '/ro/confidentialitate/' : '/en/privacy/', inv: 'Se trimite…' }
  };
  var DUE = {
    stand: {
      it: ['Facoltativo: così ti chiamiamo già preparati', 'Quando preferisci?', ['Mattina', 'Pomeriggio', 'Va bene sempre'], 'Quanto è grande lo stand?', ['Fino a 20 mq', '21–50 mq', 'Oltre 50 mq', 'Non lo so ancora'], 'Vuoi aggiungere altro?', 'Fiera, date, idee…', 'Invia', 'Grazie, abbiamo tutto. A presto!'],
      en: ['Optional: so we can prepare before we call', 'When suits you best?', ['Morning', 'Afternoon', 'Any time'], 'How big is the stand?', ['Up to 20 sqm', '21–50 sqm', 'Over 50 sqm', 'Not sure yet'], 'Anything to add?', 'Trade fair, dates, ideas…', 'Send', 'Thank you, we have everything. Speak soon!'],
      ro: ['Opțional: ca să vă sunăm deja pregătiți', 'Când preferați?', ['Dimineața', 'După-amiaza', 'Oricând'], 'Cât de mare este standul?', ['Până la 20 mp', '21–50 mp', 'Peste 50 mp', 'Nu știu încă'], 'Doriți să adăugați ceva?', 'Târg, date, idei…', 'Trimite', 'Mulțumim, avem tot. Pe curând!'] },
    costruzioni: {
      it: ['Facoltativo: così ti chiamiamo già preparati', 'Quando preferisci?', ['Mattina', 'Pomeriggio', 'Va bene sempre'], 'Che lavoro devi fare?', ['Bagno', 'Casa completa', 'Tetto o facciata', 'Altro'], 'Vuoi aggiungere altro?', 'Città, metri quadri, urgenze…', 'Invia', 'Grazie, abbiamo tutto. A presto!'],
      en: ['Optional: so we can prepare before we call', 'When suits you best?', ['Morning', 'Afternoon', 'Any time'], 'What work do you need?', ['Bathroom', 'Whole house', 'Roof or facade', 'Something else'], 'Anything to add?', 'Town, size, urgency…', 'Send', 'Thank you, we have everything. Speak soon!'],
      ro: ['Opțional: ca să vă sunăm deja pregătiți', 'Când preferați?', ['Dimineața', 'După-amiaza', 'Oricând'], 'Ce lucrare aveți de făcut?', ['Baie', 'Casă completă', 'Acoperiș sau fațadă', 'Altceva'], 'Doriți să adăugați ceva?', 'Oraș, metri pătrați, urgențe…', 'Trimite', 'Mulțumim, avem tot. Pe curând!'] }
  }[SITO];
  var T = X[LG], Q = DUE[LG], QI = DUE.it, DOM = { stand: ['Metratura', 'Danova Stand', 'uno stand', 'an exhibition stand', 'un stand'], costruzioni: ['Lavoro', 'Danova Costruzioni', 'dei lavori', 'some building works', 'niște lucrări'] }[SITO];
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var ev = function (k, x) { try { if (window.dsEvento) window.dsEvento(k, x); } catch (e) {} };
  var IC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>';
  var wa = function (n) { var u = 'https://wa.me/393884706887?text=' + encodeURIComponent(LG === 'ro' ? 'Bună ziua, ' + DOM[1] + '! Aș dori să fiu sunat pentru ' + DOM[4] + '.' + (n ? ' Numărul meu: ' + n : '') : LG === 'it' ? 'Ciao ' + DOM[1] + '! Vorrei essere richiamato per ' + DOM[2] + '.' + (n ? ' Il mio numero: ' + n : '') : 'Hello ' + DOM[1] + '! Please call me back about ' + DOM[3] + '.' + (n ? ' My number: ' + n : '')); try { return window.dsConRif ? window.dsConRif(u) : u; } catch (e) { return u; } };

  var st = D.createElement('style'); st.id = 'ds-rc-css';
  st.textContent = '.rc-card{max-width:620px;margin:18px auto 14px;padding:16px 18px;border:1px solid ' + COL.bd + ';border-radius:16px;background:rgba(255,255,255,.035);text-align:left;color:#e9edf7}'
    + '.rc-card h3,.rc-box h2{margin:0;color:#fff;font:700 19px/1.25 Sora,system-ui,sans-serif;letter-spacing:-.01em}.rc-card .rc-s,.rc-box .rc-s{margin:5px 0 12px;color:#c3c9d6;font-size:14.5px;line-height:1.5;max-width:none;text-align:left}'
    + '.rc-s a,.rc-er a{color:' + COL.lk + ';text-decoration:underline}.rc-f{display:grid;grid-template-columns:1fr auto;gap:9px;margin:0}.rc-f label{grid-column:1/-1;font:600 13px Inter,system-ui,sans-serif;color:#c3c9d6}'
    + '.rc-f input[type=tel],.rc-due input{width:100%;box-sizing:border-box;min-height:48px;padding:11px 14px;border:1px solid rgba(255,255,255,.28);border-radius:12px;background:rgba(255,255,255,.05);color:#fff;font:500 16px Inter,system-ui,sans-serif}'
    + '.rc-f input:focus-visible,.rc-due input:focus-visible,.rc-b:focus-visible,.rc-due button:focus-visible,.rc-x:focus-visible,.rc-bot:focus-visible{outline:2px solid ' + COL.a + ';outline-offset:2px}.rc-f input.err{border-color:#ff8b98}'
    + '.rc-b{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:11px 20px;border:0;border-radius:999px;background:' + COL.a + ';color:' + COL.tx + '!important;font:700 15px Inter,system-ui,sans-serif;cursor:pointer;white-space:nowrap}.rc-b[disabled]{opacity:.6}'
    + '.rc-b svg,.rc-bot svg,.rc-ok svg{width:18px;height:18px;flex:none}.rc-hp{position:absolute!important;left:-9999px!important;width:1px;height:1px;opacity:0}.rc-er{grid-column:1/-1;margin:0;color:#ff9aa6;font-size:14px;line-height:1.5}.rc-er[hidden]{display:none}'
    + '.rc-ok{display:flex;gap:12px;align-items:center;margin-top:12px;padding:14px 16px;border-radius:14px;background:rgba(61,220,132,.12);border:1px solid rgba(61,220,132,.4);color:#e9fff2}.rc-ok p{margin:0;color:inherit;font-size:15px;text-align:left}.rc-ok svg{color:#3ddc84;width:24px;height:24px}'
    + '.rc-o{max-width:620px;margin:0 auto 4px;text-align:center;color:#9aa2b1;font-size:13.5px}'
    + '.rc-due{margin:14px 0 0;display:grid;gap:12px}.rc-due .rc-dt{margin:0;color:#c3c9d6;font-size:14px;max-width:none;text-align:left}.rc-due fieldset{border:0;margin:0;padding:0;min-width:0;display:flex;flex-wrap:wrap;gap:8px}.rc-due legend{padding:0;margin-bottom:7px;font:600 13.5px Inter,system-ui,sans-serif;color:#e9edf7}'
    + '.rc-due fieldset button{min-height:42px;padding:8px 15px;border:1px solid rgba(255,255,255,.26);border-radius:999px;background:transparent;color:#e9edf7;font:500 14px Inter,system-ui,sans-serif;cursor:pointer}.rc-due fieldset button[aria-pressed=true]{background:' + COL.a + ';border-color:' + COL.a + ';color:' + COL.tx + '}.rc-due label{display:grid;gap:6px;font:600 13.5px Inter,system-ui,sans-serif;color:#e9edf7}.rc-due .rc-b{justify-self:start}'
    + '.rc-dl{position:fixed;inset:0;z-index:2147483050;display:grid;place-items:center;padding:14px}.rc-vel{position:absolute;inset:0;background:rgba(5,6,10,.78)}'
    + '.rc-box{position:relative;width:min(460px,100%);max-height:calc(100dvh - 28px);overflow:auto;box-sizing:border-box;padding:24px 22px 20px;border:1px solid ' + COL.bd + ';border-radius:20px;background:' + COL.bg + ';color:#e9edf7;box-shadow:0 24px 70px rgba(0,0,0,.6)}.rc-box h2{padding-right:44px;font-size:22px}'
    + '.rc-x{position:absolute;top:12px;right:12px;width:44px;height:44px;border:1px solid rgba(255,255,255,.18);border-radius:50%;background:rgba(255,255,255,.06);color:#fff;font:400 24px/1 sans-serif;cursor:pointer}'
    + '.rc-alt{display:flex;flex-wrap:wrap;gap:16px;margin:14px 0 0;font-size:14.5px;max-width:none}.rc-alt a{color:' + COL.lk + ';text-decoration:underline;padding:6px 0}'
    + '.rc-bot{position:fixed;z-index:7990;display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border:1px solid ' + COL.bd + ';border-radius:999px;background:' + COL.bg + ';color:#fff;font:600 14px Inter,system-ui,sans-serif;cursor:pointer;box-shadow:0 10px 28px rgba(0,0,0,.4);transition:opacity .25s,border-color .2s}.rc-bot svg{color:' + COL.a + '}.rc-bot:hover{border-color:' + COL.a + '}.rc-bot.via{opacity:0;pointer-events:none}'
    + 'html.rc-aperta,html.rc-aperta body{overflow:hidden}@media(max-width:760px){.rc-bot{display:none}.rc-dl{place-items:end center;padding:0}.rc-box{width:100%;border-radius:20px 20px 0 0;padding-bottom:calc(20px + env(safe-area-inset-bottom))}}@media(max-width:480px){.rc-f{grid-template-columns:1fr}.rc-b{width:100%}.rc-due .rc-b{justify-self:stretch}}';
  D.head.appendChild(st);

  /* ---------- numero di telefono ---------- */
  function numero(v) {
    var s = String(v || '').trim().replace(/[^\d+]/g, '').replace(/(?!^)\+/g, '').replace(/^00/, '+');
    var c = s.replace(/\D/g, ''); if (c.length < 8 || c.length > 15) return '';
    if (/^(\d)\1+$/.test(c)) return '';
    if (LG === 'it' && s.charAt(0) !== '+' && /^3\d{8,9}$/.test(s)) s = '+39' + s;
    return s;
  }
  function manda(oggetto, campi) {
    var v = '', s = ''; try { v = window.dsVisitatore ? window.dsVisitatore() : ''; s = v ? (JSON.parse(localStorage.getItem('ds_s') || 'null') || {}).id || '' : ''; } catch (e) {}
    var ctl = window.AbortController ? new AbortController() : null, tm = setTimeout(function () { if (ctl) ctl.abort(); }, 20000);
    var o = { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ si: SITO, v: v, s: s, p: P, t: (D.title || '').slice(0, 200), l: LG, oggetto: oggetto, email: '', campi: campi }) }; if (ctl) o.signal = ctl.signal;
    return fetch(API, o).then(function (r) { return r.json(); }).then(function (j) { clearTimeout(tm); if (!j || j.ok !== true) throw 0; }, function (e) { clearTimeout(tm); throw e; });
  }
  function modulo(id) {
    return '<form class="rc-f" novalidate aria-label="' + esc(T.n) + '"><label for="' + id + '">' + esc(T.t) + '</label><input type="tel" id="' + id + '" name="Telefono" autocomplete="tel" inputmode="tel" maxlength="24" required aria-describedby="' + id + 'e"><button type="submit" class="rc-b">' + IC + '<span>' + esc(T.b) + '</span></button>'
      + '<input type="text" name="_honey" class="rc-hp" tabindex="-1" autocomplete="off" aria-hidden="true"><p class="rc-er" id="' + id + 'e" role="alert" hidden></p></form>';
  }
  function invia(f) {
    var i = f.querySelector('input[type=tel]'), b = f.querySelector('[type=submit]'), er = f.querySelector('.rc-er'), lb = b.querySelector('span'), n = numero(i.value);
    if ((f.querySelector('[name=_honey]') || {}).value) return;
    if (!n) { er.textContent = T.e; er.hidden = false; i.classList.add('err'); i.setAttribute('aria-invalid', 'true'); i.focus(); return; }
    if (f.dataset.via) return; f.dataset.via = '1'; b.disabled = true; lb.textContent = T.inv; er.hidden = true;
    manda('DA RICHIAMARE: ' + n + ' (' + LG.toUpperCase() + ')', [['Telefono', n], ['Richiesta', 'Ha lasciato solo il numero: chiede di essere richiamato'], ['Lingua', LG.toUpperCase()]]).then(function () { fatto(f, n); }).catch(function () {
      delete f.dataset.via; b.disabled = false; lb.textContent = T.b; ev('preventivo', 'INVIO NON RIUSCITO (richiamata): ' + P);
      er.innerHTML = esc(T.ko) + ' <a href="' + esc(wa(n)) + '" target="_blank" rel="noopener">WhatsApp</a> · <a href="tel:' + TEL + '">' + TELV + '</a>'; er.hidden = false;
    });
  }
  function fatto(f, n) {
    var d = D.createElement('div'); d.className = 'rc-ok'; d.setAttribute('role', 'status'); d.tabIndex = -1;
    d.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg><p><b>' + esc(T.ok) + '</b> ' + esc(n) + '</p>';
    var s = f.parentNode.querySelector('.rc-s'); if (s) s.remove();
    f.parentNode.replaceChild(d, f); d.focus({ preventScroll: true });
    try { localStorage.setItem('ds_rq', '1'); sessionStorage.setItem('dsRcOk', '1'); } catch (e) {}   // ha già lasciato i dati: niente popup sconto
    if (BOT) BOT.remove(), BOT = null;
    try { if (window.gtag) window.gtag('event', 'generate_lead', { method: 'richiamata' }); } catch (e) {}
    dopo(d, n);
  }
  /* due domande facoltative: il numero è già arrivato, chi non risponde non perde niente */
  function dopo(box, n) {
    var g = D.createElement('form'), sc = {}; g.className = 'rc-due'; g.setAttribute('aria-label', Q[0]); g.noValidate = true;
    var gruppo = function (k, t, l) { return '<fieldset><legend>' + esc(t) + '</legend>' + l.map(function (x, i) { return '<button type="button" data-g="' + k + '" data-i="' + i + '" aria-pressed="false">' + esc(x) + '</button>'; }).join('') + '</fieldset>'; };
    g.innerHTML = '<p class="rc-dt">' + esc(Q[0]) + '</p>' + gruppo('q', Q[1], Q[2]) + gruppo('n', Q[3], Q[4]) + '<label>' + esc(Q[5]) + '<input type="text" name="nota" maxlength="300" autocomplete="off" placeholder="' + esc(Q[6]) + '"></label><button type="submit" class="rc-b">' + esc(Q[7]) + '</button>';
    box.parentNode.insertBefore(g, box.nextSibling);
    g.addEventListener('click', function (e) { var b = e.target.closest('[data-g]'); if (!b) return; var k = b.dataset.g, su = b.getAttribute('aria-pressed') === 'true'; [].forEach.call(g.querySelectorAll('[data-g=' + k + ']'), function (x) { x.setAttribute('aria-pressed', 'false'); }); if (su) delete sc[k]; else { b.setAttribute('aria-pressed', 'true'); sc[k] = +b.dataset.i; } });
    g.addEventListener('submit', function (e) {
      e.preventDefault(); e.stopPropagation(); var no = g.querySelector('[name=nota]').value.trim(), b = g.querySelector('[type=submit]'); if (sc.q == null && sc.n == null && !no) { g.remove(); return; }
      var c = [['Telefono', n]]; if (sc.q != null) c.push(['Quando chiamare', QI[2][sc.q]]); if (sc.n != null) c.push([DOM[0], QI[4][sc.n]]); if (no) c.push(['Messaggio', no]);
      b.disabled = true; manda('DETTAGLI PER CHI È DA RICHIAMARE: ' + n + ' (' + LG.toUpperCase() + ')', c).then(function () { g.innerHTML = '<p class="rc-dt" role="status">' + esc(Q[8]) + '</p>'; }).catch(function () { b.disabled = false; });
    });
  }
  window.addEventListener('submit', function (e) { var f = e.target; if (!f || !f.classList || !f.classList.contains('rc-f')) return; e.preventDefault(); invia(f); });
  D.addEventListener('input', function (e) { var i = e.target; if (i.classList && i.form && i.form.classList.contains('rc-f')) { i.classList.remove('err'); i.removeAttribute('aria-invalid'); i.form.querySelector('.rc-er').hidden = true; } });

  /* ---------- finestra ---------- */
  var dl = null, prima = null, BOT = null;
  function apri(da) {
    prima = da && da.focus ? da : D.activeElement; if (dl) dl.remove();
    dl = D.createElement('div'); dl.className = 'rc-dl'; dl.setAttribute('role', 'dialog'); dl.setAttribute('aria-modal', 'true'); dl.setAttribute('aria-labelledby', 'rc-t');
    dl.innerHTML = '<div class="rc-vel" data-rc-x></div><div class="rc-box"><button type="button" class="rc-x" data-rc-x aria-label="' + esc(T.x) + '">×</button><h2 id="rc-t">' + esc(T.n) + '</h2><p class="rc-s">' + esc(T.s) + ' <a href="' + T.pr + '">Privacy</a></p>' + modulo('rc-tel')
      + '<p class="rc-alt"><a href="' + esc(wa()) + '" target="_blank" rel="noopener">WhatsApp</a><a href="tel:' + TEL + '">' + TELV + '</a></p></div>';
    D.body.appendChild(dl); D.documentElement.classList.add('rc-aperta'); setTimeout(function () { var i = D.getElementById('rc-tel'); if (i) i.focus(); }, 60);
    ev('aiuto', 'aperto "Ti chiamiamo noi"');
  }
  function chiudi() { if (!dl) return; dl.remove(); dl = null; D.documentElement.classList.remove('rc-aperta'); if (prima && prima.focus) try { prima.focus({ preventScroll: true }); } catch (e) {} }
  window.dsRichiamo = apri; window.dsRcTxt = T.n;
  D.addEventListener('click', function (e) { var t = e.target.closest ? e.target.closest('[data-rc],[data-rc-x]') : null; if (!t) return; e.preventDefault(); if (t.hasAttribute('data-rc-x')) chiudi(); else apri(t); });
  D.addEventListener('keydown', function (e) {
    if (!dl) return; if (e.key === 'Escape') { e.stopPropagation(); chiudi(); return; }
    if (e.key === 'Tab') { var l = [].filter.call(dl.querySelectorAll('button,a,input'), function (x) { return x.getClientRects().length && x.tabIndex >= 0; }), a = l[0], z = l[l.length - 1]; if (e.shiftKey && D.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && D.activeElement === z) { e.preventDefault(); a.focus(); } }
  }, true);

  /* ---------- riquadro sopra il modulo e pulsante da computer ---------- */
  function via() {
    var gia = false; try { gia = !!sessionStorage.getItem('dsRcOk'); } catch (e) {}
    var f = D.querySelector('main form.dt-lead,main form.fr-req,form.dt-lead,form.fr-req');
    if (f && !gia && !D.querySelector('.rc-card')) {
      var c = D.createElement('div'); c.className = 'rc-card'; c.innerHTML = '<h3>' + esc(T.h) + '</h3><p class="rc-s">' + esc(T.s) + ' <a href="' + T.pr + '">Privacy</a></p>' + modulo('rc-tel2');
      var r = f.getBoundingClientRect(), sotto = r.top < innerHeight + 200 && r.bottom > 0;   // modulo già sullo schermo: il riquadro va sotto, così la pagina non si sposta
      f.parentNode.insertBefore(c, sotto ? f.nextSibling : f);
      if (!sotto) { var o = D.createElement('p'); o.className = 'rc-o'; o.textContent = T.o; f.parentNode.insertBefore(o, f); }
    }
    var fab = D.querySelector('.wa-fab'), bg = fab && fab.getBoundingClientRect();
    if (!gia && innerWidth > 760 && bg && bg.width) {
      BOT = D.createElement('button'); BOT.type = 'button'; BOT.className = 'rc-bot'; BOT.setAttribute('data-rc', ''); BOT.innerHTML = IC + '<span>' + esc(T.n) + '</span>';
      var cs = getComputedStyle(fab), nr = function (x, y) { x = parseFloat(x); return isNaN(x) ? y : x; };   // non dal riquadro: il pulsante WhatsApp entra con un'animazione
      BOT.style.right = Math.round(nr(cs.right, 24) + fab.offsetWidth + 16) + 'px'; BOT.style.bottom = Math.max(12, Math.round(nr(cs.bottom, 24) + (fab.offsetHeight - 46) / 2)) + 'px'; D.body.appendChild(BOT);
      if (window.IntersectionObserver) { var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (BOT) BOT.classList.toggle('via', x.isIntersecting); }); }); [].forEach.call(D.querySelectorAll('.rc-card'), function (x) { io.observe(x); }); }
    }
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', via); else via();
})();
