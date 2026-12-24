(function () {
'use strict';
const RS = window.RS = window.RS || {};
const CHIAVE = 'rilsin:logo:';
const VUOTO = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
const NOMI = { logoCC: 'Logo del Comando', emblema: 'Emblema dell\'intestazione' };
const DOVE = { logoCC: 'planimetria e cartiglio della tavola', emblema: 'in cima a verbale, fascicolo fotografico e scambio dati' };
const predefiniti = {};
const leggi = prop => { try { return localStorage.getItem(CHIAVE + prop) || ''; } catch (e) { return ''; } };
const pronti = () => RS.LOGHI_PRONTI || [];
const immagineDi = v => { const p = v.indexOf('pronto:') === 0 && pronti().find(x => x.id === v.slice(7)); return p ? p.img : /^data:image\/png;base64,/.test(v) ? v : ''; };
function applica() {
['logoCC', 'emblema'].forEach(prop => {
const v = leggi(prop);
if (v === 'nessuno') RS[prop] = VUOTO;
else if (immagineDi(v)) RS[prop] = immagineDi(v);
else if (predefiniti[prop]) RS[prop] = predefiniti[prop];
});
}
function daFile(file) {
return new Promise((ok, ko) => {
if (!file || !/^image\//.test(file.type || '')) { ko(new Error('Non è un\'immagine')); return; }
const url = URL.createObjectURL(file), img = new Image();
img.onload = () => {
try {
const k = Math.min(1, 800 / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
const w = Math.max(1, Math.round((img.naturalWidth || 1) * k)), h = Math.max(1, Math.round((img.naturalHeight || 1) * k));
const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
cv.getContext('2d').drawImage(img, 0, 0, w, h);
ok(cv.toDataURL('image/png'));
} catch (e) { ko(e); } finally { URL.revokeObjectURL(url); }
};
img.onerror = () => { URL.revokeObjectURL(url); ko(new Error('Immagine non leggibile')); };
img.src = url;
});
}
RS.loghi = {
VUOTO,
nessuno: prop => leggi(prop) === 'nessuno',
predefinito(prop, dati) { if (dati) predefiniti[prop] = dati; applica(); },
imposta(prop, valore) {
try {
if (!valore || valore === 'predefinito') localStorage.removeItem(CHIAVE + prop);
else localStorage.setItem(CHIAVE + prop, valore);
} catch (e) { if (RS.ui && RS.ui.toast) RS.ui.toast('Il logo non si può salvare: memoria del browser piena'); return false; }
if (!valore || valore === 'predefinito') RS[prop] = predefiniti[prop] || RS[prop];
applica();
return true;
},
html() {
return '<div class="lg-box"><div class="lg-t">Loghi negli atti</div>' +
['logoCC', 'emblema'].map(p => `<div class="lg-riga" data-lg="${p}">
          <div class="lg-img"><img alt=""></div>
          <div class="lg-tx" title="${NOMI[p]}: ${DOVE[p]}"><b>${NOMI[p]}</b><small class="lg-stato"></small></div>
          <div class="lg-bt"><button class="mini" type="button" data-lga="cambia">${p === 'logoCC' ? 'Dal dispositivo…' : 'Cambia…'}</button><button class="mini" type="button" data-lga="nessuno">Nessuno</button>${p === 'logoCC' ? '' : '<button class="mini" type="button" data-lga="predefinito">Originale</button>'}</div>
          ${p === 'logoCC' ? '<div class="lg-pronti" role="group" aria-label="Loghi pronti">' + [{ id: '', nome: 'Arma dei Carabinieri' }].concat(pronti()).map(l =>
`<button type="button" class="lg-p" data-lga="${l.id ? 'pronto:' + l.id : 'predefinito'}"><img alt=""${l.img ? ` src="${l.img}"` : ''}><span>${l.nome}</span></button>`).join('') + '</div>' : ''}
        </div>`).join('') + '</div>';
},
collega(radice) {
if (!radice) return;
const aggiorna = () => radice.querySelectorAll('[data-lg]').forEach(r => {
const p = r.dataset.lg, v = leggi(p), img = r.querySelector('img');
const src = v === 'nessuno' ? '' : (immagineDi(v) || predefiniti[p] || RS[p] || '');
if (src) { img.src = src; img.hidden = false; } else { img.removeAttribute('src'); img.hidden = true; }
const pr = pronti().find(x => 'pronto:' + x.id === v);
r.querySelector('.lg-stato').textContent = v === 'nessuno' ? 'nessun logo' : pr ? pr.nome : v ? 'logo scelto da te' : p === 'logoCC' ? 'Arma dei Carabinieri' : 'originale';
r.querySelectorAll('.lg-p').forEach(b => {
const orig = b.dataset.lga === 'predefinito', on = orig ? !v : b.dataset.lga === v;
if (orig && predefiniti[p]) b.querySelector('img').src = predefiniti[p];
b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
});
});
aggiorna();
radice.addEventListener('click', ev => {
const b = ev.target.closest('[data-lga]'); if (!b) return;
const p = b.closest('[data-lg]').dataset.lg, a = b.dataset.lga;
if (a !== 'cambia') { if (this.imposta(p, a) && a !== 'nessuno' && RS.ui && RS.ui.toast) RS.ui.toast(NOMI[p] + ': vale per tutti gli atti'); aggiorna(); return; }
const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/png,image/jpeg,image/webp,image/gif';
i.onchange = () => {
const f = i.files && i.files[0]; if (!f) return;
daFile(f).then(d => { if (this.imposta(p, d)) { aggiorna(); if (RS.ui && RS.ui.toast) RS.ui.toast(NOMI[p] + ' cambiato: vale per tutti gli atti'); } })
.catch(e => { if (RS.ui && RS.ui.toast) RS.ui.toast(String(e && e.message || e)); });
};
i.click();
});
},
_daFile: daFile
};
applica();
})();
