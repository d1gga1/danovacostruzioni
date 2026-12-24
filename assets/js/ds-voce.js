/* Danova Stand e Danova Costruzioni — "Hai trovato quello che cercavi?" (24/12/2026). Domanda facoltativa in fondo alle pagine:
   nessuna finestra che si apre, niente che copre la pagina. Le risposte arrivano nell'area privata, scheda Centro.
   STESSO FILE sui due siti. Lo carica ds-live.js. Per vederla dal proprio computer: ?voce=prova in fondo all'indirizzo. */
(function () {
  'use strict';
  if (window.__dsVo) return; window.__dsVo = 1;
  var D = document, LG = String(D.documentElement.lang || 'it').slice(0, 2).toLowerCase();
  var T = {
    it: ['Hai trovato quello che cercavi?', 'Sì', 'Non del tutto', 'Che cosa manca?', ['Il prezzo', 'La mia zona', 'Più foto', 'I tempi', 'Il servizio che cerco', 'Altro'], 'Vuoi dirci di più? (facoltativo, senza dati personali)', 'Invia', 'Grazie, ci aiuta a migliorare.', 'Preferisco parlarne: richiamatemi'],
    en: ['Did you find what you were looking for?', 'Yes', 'Not quite', 'What is missing?', ['The price', 'My area', 'More photos', 'Timing', 'The service I need', 'Something else'], 'Would you like to tell us more? (optional, no personal data)', 'Send', 'Thank you, this helps us improve.', 'I would rather talk: call me back'],
    de: ['Haben Sie gefunden, was Sie suchen?', 'Ja', 'Nicht ganz', 'Was fehlt?', ['Der Preis', 'Meine Region', 'Mehr Fotos', 'Termine', 'Die gesuchte Leistung', 'Etwas anderes'], 'Möchten Sie mehr dazu sagen? (freiwillig, ohne persönliche Daten)', 'Senden', 'Danke, das hilft uns weiter.', ''],
    fr: ['Avez-vous trouvé ce que vous cherchiez ?', 'Oui', 'Pas tout à fait', 'Que manque-t-il ?', ['Le prix', 'Ma région', 'Plus de photos', 'Les délais', 'Le service que je cherche', 'Autre chose'], 'Souhaitez-vous préciser ? (facultatif, sans données personnelles)', 'Envoyer', 'Merci, cela nous aide à progresser.', ''],
    es: ['¿Has encontrado lo que buscabas?', 'Sí', 'No del todo', '¿Qué falta?', ['El precio', 'Mi zona', 'Más fotos', 'Los plazos', 'El servicio que busco', 'Otra cosa'], '¿Quieres contarnos más? (opcional, sin datos personales)', 'Enviar', 'Gracias, nos ayuda a mejorar.', ''],
    ro: ['Ați găsit ce căutați?', 'Da', 'Nu tocmai', 'Ce lipsește?', ['Prețul', 'Zona mea', 'Mai multe fotografii', 'Termenele', 'Serviciul căutat', 'Altceva'], 'Doriți să ne spuneți mai multe? (opțional, fără date personale)', 'Trimite', 'Mulțumim, ne ajută să ne îmbunătățim.', 'Prefer să vorbim: sunați-mă'],
    sq: ['A e gjetët atë që kërkonit?', 'Po', 'Jo plotësisht', 'Çfarë mungon?', ['Çmimi', 'Zona ime', 'Më shumë foto', 'Afatet', 'Shërbimi që kërkoj', 'Diçka tjetër'], 'Doni të na tregoni më shumë? (jo e detyrueshme, pa të dhëna personale)', 'Dërgo', 'Faleminderit, na ndihmon të përmirësohemi.', '']
  }[LG];
  var MOT = ['prezzo', 'zona', 'foto', 'tempi', 'servizio', 'altro'];
  var prova = /[?&]voce=prova/.test(location.search); if (!T || (!window.dsEvento && !prova)) return; try { if (sessionStorage.getItem('dsVo') && !prova) return; } catch (e) {}
  var A = /costruzioni/.test(location.hostname) || window.DS_SITO === 'costruzioni' ? ['#b4c9a9', '#10160e'] : ['#FFC93C', '#0b0b0b'];
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var manda = function (x) { if (window.dsEvento) window.dsEvento('voce', x); try { sessionStorage.setItem('dsVo', '1'); } catch (e) {} };
  function via() {
    var ft = D.querySelector('body footer'); if (!ft || D.querySelector('.ds-voce')) return;
    var st = D.createElement('style'); st.textContent = '.ds-voce{max-width:1180px;margin:26px auto 34px;padding:0 20px;box-sizing:border-box}.ds-voce>div{border:1px solid rgba(255,255,255,.16);border-radius:16px;background:rgba(255,255,255,.035);color:#e9edf7;padding:16px 20px;display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center}.ds-voce p{margin:0;font:600 16.5px/1.4 Inter,system-ui,sans-serif;color:#fff;flex:1 1 260px;max-width:none}.ds-voce button{min-height:44px;padding:9px 18px;border:1px solid rgba(255,255,255,.3);border-radius:999px;background:transparent;color:#e9edf7;font:500 15px Inter,system-ui,sans-serif;cursor:pointer}.ds-voce button:hover{border-color:' + A[0] + '}.ds-voce button:focus-visible,.ds-voce textarea:focus-visible{outline:2px solid ' + A[0] + ';outline-offset:2px}.ds-voce button[aria-pressed=true],.ds-voce .dv-i{background:' + A[0] + ';border-color:' + A[0] + ';color:' + A[1] + ';font-weight:700}.ds-voce .dv-m{display:flex;flex-wrap:wrap;gap:8px;flex:1 1 100%}.ds-voce label{flex:1 1 100%;display:grid;gap:6px;font:500 14px Inter,system-ui,sans-serif;color:#c3c9d6}.ds-voce textarea{min-height:74px;padding:10px 12px;border:1px solid rgba(255,255,255,.28);border-radius:12px;font:400 16px Inter,system-ui,sans-serif;color:#fff;background:rgba(255,255,255,.05);box-sizing:border-box;width:100%}'; D.head.appendChild(st);
    var s = D.createElement('section'); s.className = 'ds-voce'; s.setAttribute('aria-label', T[0]);
    s.innerHTML = '<div><p>' + esc(T[0]) + '</p><button type="button" data-r="si">' + esc(T[1]) + '</button><button type="button" data-r="no">' + esc(T[2]) + '</button></div>';
    ft.parentNode.insertBefore(s, ft);
    var chiama = function () { return window.dsRichiamo && T[8] ? '<button type="button" data-rc>' + esc(T[8]) + '</button>' : ''; };
    var box = s.firstChild, scelti = {}, grazie = function () { box.innerHTML = '<p role="status" tabindex="-1">' + esc(T[7]) + '</p>' + chiama(); box.firstChild.focus({ preventScroll: true }); };
    s.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.r === 'si') { manda('sì'); grazie(); return; }
      if (b.dataset.r === 'no') {
        manda('no'); box.innerHTML = '<p tabindex="-1">' + esc(T[3]) + '</p><div class="dv-m">' + T[4].map(function (x, i) { return '<button type="button" data-m="' + i + '" aria-pressed="false">' + esc(x) + '</button>'; }).join('') + '</div><label>' + esc(T[5]) + '<textarea maxlength="160"></textarea></label><button type="button" class="dv-i">' + esc(T[6]) + '</button>' + chiama(); box.firstChild.focus({ preventScroll: true }); return;
      }
      if (b.dataset.m) { var su = b.getAttribute('aria-pressed') === 'true'; b.setAttribute('aria-pressed', String(!su)); if (su) delete scelti[b.dataset.m]; else scelti[b.dataset.m] = 1; return; }
      if (b.className === 'dv-i') {
        // via email e numeri di telefono scritti per sbaglio: qui non servono
        var tx = s.querySelector('textarea').value.replace(/\S+@\S+/g, '[email]').replace(/\+?\d[\d\s.\-\/]{6,}\d/g, '[numero]').replace(/\s+/g, ' ').trim(), l = Object.keys(scelti).map(function (i) { return MOT[i]; });
        if (l.length || tx) manda('manca: ' + (l.join(', ') || 'altro') + (tx ? ' · ' + tx : '')); grazie();
      }
    });
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', via); else via();
})();
