/* Next Station · κάρτες από σημειώσεις (PDF / κείμενο), χωρίς AI, offline.
   Χρησιμοποιείται από το index.html (φορτώνεται ως <script>) και από δοκιμές στο node. */
(function (root) {
  const BUL = /^[\s]*([•●◦▪■□◆◇►▸‣⁃∙·\-–—*✓✔➢➤→]|[\uF000-\uF8FF]|\d{1,2}[.)]\s|[α-ωa-z][.)]\s)\s*/;
  const STOP = new Set(('και του της των τον την το τα τη στο στη στην στον στα στις στους για από με που να θα δεν μια μία ένα ενός μιας είναι ήταν οποία οποίο οποίος οποίοι όπως όταν αυτό αυτή αυτά αυτές αυτός αυτοί επίσης μεταξύ μπορεί μπορούν έχει έχουν όλα όλες όλοι κάθε πολύ πιο ενώ αλλά ή αν ως προς κατά μέσω χωρίς πρέπει γίνεται καθώς εκείνο εκείνη εκείνος εφόσον δηλαδή ακόμα ακόμη τότε όσο όσους τόσες ' +
    'the and with from that this these there their about which into have been were will would could should also such than then them they only more most other some what when where who why how').split(' '));
  const PRON = /(^|\s)(του|της|τους|αυτό|αυτή|αυτός|αυτοί|αυτά|αυτές|αυτών|εκείνο|εκείνη|εκείνος|it|this|they)(\s|$)/i;
  const clean = s => s.replace(/[\uF000-\uF8FF]/g, '').replace(/\s+/g, ' ').replace(/«\s+/g, '«').replace(/\s+»/g, '»').replace(/\s+([.,;:!?)])/g, '$1').replace(/\(\s+/g, '(').trim();
  const dedupe = s => { const w = s.split(' '), n = w.length; if (n % 2 === 0 && w.slice(0, n / 2).join(' ') === w.slice(n / 2).join(' ')) return w.slice(0, n / 2).join(' '); return s; };
  const CONJ = /^(εφόσον|αν|όταν|για|δηλαδή|επειδή|καθώς|ενώ|αφού|μόνο|ακόμα|έτσι|επομένως|άρα|όμως|αλλά|και|ή|if|when|since|because|so|but|and|or)\s/i;
  const numy = s => { const w = s.split(' '); return w.filter(x => /\d/.test(x)).length / w.length > 0.3; };
  const endsSent = s => /[.;!?·:…»)]$/.test(s);
  const capFirst = s => s ? s[0].toUpperCase() + s.slice(1) : s;

  /* 1. Γραμμές από τα κομμάτια κειμένου μιας σελίδας PDF (pdf.js getTextContent().items) */
  function pdfLines(items) {
    const its = items.filter(i => i.str && i.str.trim()).map(i => ({ s: i.str, x: i.transform[4], y: i.transform[5], h: Math.abs(i.transform[3]) || i.height || 10 }));
    its.sort((a, b) => b.y - a.y || a.x - b.x);
    const lines = [];
    for (const it of its) {
      const L = lines[lines.length - 1];
      if (L && Math.abs(L.y - it.y) < Math.max(2, Math.min(L.h, it.h) * 0.5)) { L.parts.push(it); L.h = Math.max(L.h, it.h); }
      else lines.push({ y: it.y, h: it.h, parts: [it] });
    }
    return lines.map(L => { L.parts.sort((a, b) => a.x - b.x); let t = ''; for (const p of L.parts) t += (t && !/\s$/.test(t) && !/^\s/.test(p.s) ? ' ' : '') + p.s; return { t: t.replace(/\s+/g, ' ').trim(), size: L.h, x: L.parts[0].x }; }).filter(l => l.t);
  }

  /* 2. Ενότητες: τίτλος + κουκκίδες/προτάσεις. pages = [[{t,size,x}], …] */
  function sections(pages) {
    const all = pages.flat().map(l => l.size).sort((a, b) => a - b);
    const med = all.length ? all[Math.floor(all.length / 2)] : 10;
    const out = [];
    pages.forEach((lines, pi) => {
      if (!lines.length) return;
      const pmax = Math.max(...lines.map(l => l.size));
      let sec = null, last = null;
      const minX = Math.min(...lines.map(l => l.x));
      lines.forEach((l, li) => {
        const t = l.t, isHead = (pmax > med * 1.15 && l.size >= pmax * 0.88 && t.length < 90) || /^#{1,3}\s/.test(t);
        if (isHead) {
          const tt = dedupe(clean(t.replace(/^#+\s*/, '')));
          if (sec && !sec.items.length && sec.page === pi + 1) { sec.parts = sec.parts || [sec.title]; if (!sec.parts.includes(tt)) { sec.parts.push(tt); sec.title = clean(sec.parts.join(' ')); } return; }
          sec = { title: dedupe(tt), items: [], page: pi + 1 }; out.push(sec); last = null; return;
        }
        if (!sec) { sec = { title: '', items: [], page: pi + 1 }; out.push(sec); }
        const isBul = BUL.test(t), lvl = l.x - minX > 25 ? 1 : 0;
        const txt = clean(t.replace(BUL, ''));
        if (!txt) return;
        if (last && !isBul && (!endsSent(last.t) || /^[a-zα-ωά-ώ(«"]/.test(txt)) && Math.abs(l.size - last.size) < 1.5) { last.t = clean(last.t.replace(/-$/, '') + (last.t.endsWith('-') ? '' : ' ') + txt); return; }
        last = { t: txt, lvl: isBul ? lvl : (last ? last.lvl : 0), size: l.size, bul: isBul }; sec.items.push(last);
      });
    });
    out.forEach(s => { s.title = dedupe(s.title); s.items = s.items.filter(i => !numy(i.t)); });
    return out.filter(s => s.title || s.items.length);
  }

  /* απλό κείμενο: γραμμή με # ή σύντομη χωρίς τελεία πριν από κείμενο = τίτλος */
  function textPages(text) {
    const rows = String(text || '').replace(/\r/g, '').split('\n');
    const lines = rows.map((r, i) => { const t = r.trim(); if (!t) return null; const next = (rows[i + 1] || '').trim();
      const head = /^#{1,3}\s/.test(t) || (t.length < 60 && !endsSent(t) && !BUL.test(t) && next && !/^[a-zα-ω]/.test(next) && (i === 0 || !(rows[i - 1] || '').trim()));
      return { t, size: head ? 20 : 10, x: /^\s{2,}/.test(r) ? 40 : 0 }; }).filter(Boolean);
    return [lines.length ? lines : []];
  }

  const sents = t => t.split(/(?<=[.;!?·])\s+(?=[«"(Α-ΩΆ-ΏA-Z0-9])/).map(s => s.trim()).filter(Boolean);
  const ART = /^(ο|η|το|οι|τα|τον|την|the|a|an)\s+/i;

  /* 3. Κάρτες */
  function makeCards(secs, opt) {
    opt = opt || {}; const max = opt.max || 40;
    const cards = [], used = new Set(), fronts = new Set();
    const add = c => { const k = c.f.toLowerCase(); if (fronts.has(k) || c.b.length < 2) return; fronts.add(k); cards.push(c); };
    secs.forEach(sec => sec.items.forEach(it => {
      const t = it.t;
      // α. «Όρος: ορισμός»
      let m = t.match(/^([^:]{2,48}):\s+(.{3,})$/);
      if (m && m[1].split(' ').length <= 5 && !/https?$/i.test(m[1]) && !/^[\d\s.\-–]+$/.test(m[1]) && !CONJ.test(m[1] + ' ')) {
        const term = clean(m[1]), def = clean(m[2]);
        add({ f: def.split(' ').length >= 4 ? `Τι είναι «${term}»;` : `${term}: …;`, b: capFirst(def), k: 'def', p: sec.page, s: sec.title }); used.add(it); return;
      }
      // β. «Χ είναι / ορίζεται ως / αποτελεί Υ»
      for (const s of sents(t)) {
        m = s.match(/^(.{3,60}?)\s+(είναι|ορίζεται ως|ορίζεται|αποτελεί|σημαίνει|εκφράζει|αναπαριστά|is defined as|refers to|is|are|means)\s+(.{12,})$/i);
        if (m && m[1].split(' ').length <= 6 && !PRON.test(m[1]) && !/[,;]/.test(m[1]) && !CONJ.test(m[1] + ' ') && /^([«(]?[Α-ΩΆ-ΏA-Z]|(ο|η|το|οι|τα)\s)/.test(m[1])) {
          const subj = clean(m[1]), art = (subj.match(ART) || [''])[0].trim().toLowerCase(), term = subj.replace(ART, '');
          const q = /^(is|are|is defined as|refers to|means)$/i.test(m[2]) ? `What ${/are/i.test(m[2]) ? 'are' : 'is'} ${subj}?` : `Τι ${m[2].startsWith('είναι') || m[2].startsWith('ορίζ') ? 'είναι' : m[2]} ${art ? art + ' ' : ''}${term};`;
          add({ f: q, b: capFirst(clean(m[3])), k: 'def', p: sec.page, s: sec.title }); used.add(it); break;
        }
        m = s.match(/^(?:Ως|Με τον όρο)\s+(.{2,50}?)\s+(ορίζεται|ορίζουμε|εννοούμε|εννοείται|ονομάζουμε)\s+(.{10,})$/i);
        if (m) { add({ f: `Τι είναι «${clean(m[1])}»;`, b: capFirst(clean(m[3])), k: 'def', p: sec.page, s: sec.title }); used.add(it); break; }
      }
    }));
    // γ. Ενότητα: τίτλος → τα βασικά σημεία
    secs.forEach(sec => {
      if (!sec.title || sec.title.split(' ').length > 10) return;
      const top = sec.items.filter(i => i.lvl === 0 && !used.has(i)).map(i => i.t).filter(x => x.length > 3);
      if (top.length < 2) return;
      add({ f: `«${sec.title}»: ποια είναι τα βασικά σημεία;`, b: top.slice(0, 5).map(x => '• ' + (x.length > 140 ? x.slice(0, 138) + '…' : x)).join('\n'), k: 'sec', p: sec.page, s: sec.title });
    });
    // δ. Συμπλήρωσε το κενό
    const freq = new Map(), stem = x => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').slice(0, 6);
    secs.forEach(sec => [sec.title, ...sec.items.map(i => i.t)].join(' ').split(/[^\p{L}\p{N}]+/u).forEach(x => { if (x.length >= 5 && !STOP.has(x.toLowerCase())) freq.set(stem(x), (freq.get(stem(x)) || 0) + 1); }));
    const pool = [];
    secs.forEach(sec => sec.items.forEach(it => { if (used.has(it)) return; sents(it.t).forEach(s => { if (s.length >= 45 && s.length <= 220 && s.split(' ').length >= 7 && /^[«(]?[Α-ΩΆ-ΏA-Z]/.test(s) && (s.match(/\(/g) || []).length === (s.match(/\)/g) || []).length) pool.push({ s, sec }); }); }));
    const want = Math.max(0, max - cards.length), step = pool.length > want ? pool.length / want : 1;
    for (let i = 0; i < pool.length && cards.length < max; i += step) {
      const { s, sec } = pool[Math.floor(i)], w = s.match(/[\p{L}\p{N}][\p{L}\p{N}\-]*/gu) || [];
      const cand = w.slice(1).filter(x => !STOP.has(x.toLowerCase()) && (/^\d{3,4}$/.test(x) || x.length >= 7 || /^[A-ZΑ-Ω]/.test(x)));
      if (!cand.length) continue;
      const sc = x => (/^\d{3,4}$/.test(x) ? 50 : 0) + (/^[A-Z]/.test(x) ? 20 : 0) + Math.min(6, (freq.get(stem(x)) || 1) - 1) * 9 + x.length;
      const pick = cand.slice().sort((a, b) => sc(b) - sc(a))[0];
      const f = s.replace(new RegExp('(^|[^\\p{L}])' + pick.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\p{L}])', 'u'), '$1_____');
      if (f === s) continue;
      add({ f, b: pick, k: 'cloze', p: sec.page, s: sec.title, full: s });
    }
    return cards.slice(0, max);
  }

  /* PowerPoint (.pptx): κάθε διαφάνεια = ενότητα, ο τίτλος της = τίτλος, οι κουκκίδες = σημεία */
  const ent = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/&amp;/g, '&');
  async function pptxSections(zip) {
    const names = Object.keys(zip.files).filter(n => /^ppt\/slides\/slide\d+\.xml$/.test(n)).sort((a, b) => +a.match(/(\d+)\.xml$/)[1] - +b.match(/(\d+)\.xml$/)[1]);
    const out = [];
    for (let i = 0; i < names.length; i++) {
      const xml = await zip.file(names[i]).async('string'), sec = { title: '', items: [], page: i + 1 };
      (xml.match(/<p:sp>[\s\S]*?<\/p:sp>|<p:sp [\s\S]*?<\/p:sp>/g) || []).forEach(sp => {
        const isT = /<p:ph[^>]*type="(title|ctrTitle)"/.test(sp);
        (sp.match(/<a:p>[\s\S]*?<\/a:p>|<a:p [\s\S]*?<\/a:p>/g) || []).forEach(pp => {
          const t = clean(ent((pp.match(/<a:t>([\s\S]*?)<\/a:t>/g) || []).map(x => x.replace(/<\/?a:t>/g, '')).join('')));
          if (!t) return;
          if (isT) sec.title = clean((sec.title + ' ' + t));
          else { const lv = +((pp.match(/<a:pPr[^>]*lvl="(\d)"/) || [0, 0])[1]); sec.items.push({ t: t.replace(BUL, ''), lvl: lv ? 1 : 0 }); }
        });
      });
      sec.items = sec.items.filter(it => it.t && !numy(it.t));
      if (sec.title || sec.items.length) out.push(sec);
    }
    return out;
  }

  root.CardGen = { pdfLines, sections, textPages, makeCards, pptxSections };
})(typeof window !== 'undefined' ? window : globalThis);
