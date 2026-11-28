/* Python Darslari — asosiy dastur: marshrutlash, kod muharriri, Python (Pyodide) ishga tushirgich */
(() => {
  'use strict';

  const PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
  const MODULES = window.MODULES || [];
  const LESSONS = window.LESSONS || [];
  const CHEATS = window.QOLLANMA || [];
  const EXAMPLES = window.NAMUNALAR || [];
  LESSONS.forEach((l, i) => { l.n = i + 1; });

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const app = $('#app');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------------- Saqlash (localStorage) ----------------
  const store = {
    get(k, d) {
      try { const v = localStorage.getItem('pyd:' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; }
    },
    set(k, v) { try { localStorage.setItem('pyd:' + k, JSON.stringify(v)); } catch (e) { /* xotira yopiq */ } }
  };
  const done = new Set(store.get('done', []));
  const quizState = store.get('quiz', {});
  const taskState = store.get('tasks', {});
  const doneCount = () => LESSONS.filter(l => done.has(l.id)).length;

  function setDone(id, val) {
    if (val) done.add(id); else done.delete(id);
    store.set('done', Array.from(done));
    refreshProgress();
    buildSidebar();
  }

  // ---------------- Ikonkalar ----------------
  const I = {
    play: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.53.85l12-7.5a1 1 0 0 0 0-1.7l-12-7.5A1 1 0 0 0 7 4.5z"/></svg>',
    spin: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-6.2-8.55"/></svg>',
    reset: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    copy: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    sun: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'
  };

  // ---------------- Python sintaksis rangi ----------------
  const KW = new Set('and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield match case'.split(' '));
  const CONST = new Set(['True', 'False', 'None']);
  const BI = new Set(('print input len range int float str bool list dict set tuple type sum min max abs round sorted reversed enumerate zip map filter open ' +
    'isinstance help id any all ord chr super object divmod pow repr format iter next hash callable getattr setattr hasattr vars dir ' +
    'Exception ValueError TypeError ZeroDivisionError NameError IndexError KeyError AttributeError FileNotFoundError ImportError RuntimeError AssertionError').split(' '));
  const TOK = /(#[^\n]*)|((?:\b[rRbBfFuU]{1,2})?(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?))|(\b0[xXoObB][\da-fA-F_]+\b|\b\d[\d_]*(?:\.\d*)?(?:[eE][+-]?\d+)?j?|\.\d+(?:[eE][+-]?\d+)?)|(@[A-Za-z_][\w.]*)|([A-Za-z_À-ɏ][\wÀ-ɏ]*)|([+\-*/%=<>!&|^~]+)/g;

  function hl(src) {
    let out = '', last = 0, m, prev = '';
    TOK.lastIndex = 0;
    while ((m = TOK.exec(src))) {
      if (m[0] === '') { TOK.lastIndex++; continue; }
      if (m.index > last) out += esc(src.slice(last, m.index));
      const t = m[0];
      let cls = '', inner = esc(t);
      if (m[1]) cls = 'c';
      else if (m[2]) {
        cls = 's';
        if (/^[rRbBuU]?[fF]/.test(t)) inner = inner.replace(/\{[^{}\n]*\}/g, s => `<span class="t-fx">${s}</span>`);
      } else if (m[3]) cls = 'n';
      else if (m[4]) cls = 'd';
      else if (m[5]) {
        if (CONST.has(t)) cls = 'b';
        else if (KW.has(t)) cls = 'k';
        else if (prev === 'def') cls = 'f';
        else if (prev === 'class') cls = 'cl';
        else if (t === 'self') cls = 'self';
        else if (BI.has(t)) cls = 'bi';
        else if (src[TOK.lastIndex] === '(') cls = 'fc';
      } else if (m[6]) cls = 'o';
      out += cls ? `<span class="t-${cls}">${inner}</span>` : inner;
      prev = t;
      last = TOK.lastIndex;
    }
    return out + esc(src.slice(last));
  }

  function hlBash(src) {
    return src.split('\n').map(line => {
      if (/^\s*#/.test(line)) return `<span class="t-c">${esc(line)}</span>`;
      const m = line.match(/^(\s*)(\S+)(.*)$/);
      return m ? `${m[1]}<span class="t-cmd">${esc(m[2])}</span>${esc(m[3])}` : esc(line);
    }).join('\n');
  }

  // ---------------- Kichik markdown ----------------
  // {{kod}} — qator ichidagi kod, **qalin**, [matn](havola)
  function inline(s) {
    s = esc(s || '');
    const codes = [];
    s = s.replace(/\{\{(.+?)\}\}(?!\})/g, (_, c) => { codes.push(c.trim()); return `\u0000${codes.length - 1}\u0000`; });
    s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\[([^\]]+)\]\(((?:https?:\/\/|#)[^)\s]*)\)/g, (_, t, u) =>
      `<a href="${u}"${u[0] === '#' ? '' : ' target="_blank" rel="noopener"'}>${t}</a>`);
    return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code class="ic">${codes[+i]}</code>`);
  }

  const staticCode = code => `<div class="static-code"><div class="sc-head"><span>python</span><button class="copy-btn" type="button">${I.copy}Nusxa</button></div><pre>${hl(code)}</pre></div>`;

  function codeBlock(lang, code, codes) {
    code = code.replace(/\s+$/, '');
    if (lang === 'python') { codes.push(code); return `<div data-run="${codes.length - 1}"></div>`; }
    if (lang === 'output') return `<div class="static-out"><div class="sc-head"><span>natija</span></div><pre>${esc(code)}</pre></div>`;
    if (lang === 'bash') return `<div class="static-code"><div class="sc-head"><span>terminal</span><button class="copy-btn" type="button">${I.copy}Nusxa</button></div><pre>${hlBash(code)}</pre></div>`;
    return staticCode(code);
  }

  function callout(text) {
    const t = text.trim();
    let type = 'note', icon = '📌', body = t;
    const m = t.match(/^(💡|⚠️|❗|✅|📌|🎯|🔥|ℹ️)\s*/u);
    if (m) {
      icon = m[1]; body = t.slice(m[0].length);
      type = { '💡': 'tip', '🔥': 'tip', '🎯': 'tip', '⚠️': 'warn', '❗': 'warn', '✅': 'ok' }[icon] || 'note';
    }
    const paras = body.split(/\n\s*\n/).map(p => `<p>${inline(p.replace(/\n/g, ' '))}</p>`).join('');
    return `<div class="callout ${type}"><div class="cic">${icon}</div><div class="cbody">${paras}</div></div>`;
  }

  function table(rows) {
    const cells = r => r.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map(c => c.trim().replace(/\\\|/g, '|'));
    const head = cells(rows[0]);
    const body = rows.slice(1).filter(r => !/^\|[\s:|-]+\|?\s*$/.test(r)).map(cells);
    return `<div class="table-wrap"><table><thead><tr>${head.map(h => `<th>${inline(h)}</th>`).join('')}</tr></thead><tbody>` +
      body.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('') + '</tbody></table></div>';
  }

  function md(src, codes) {
    const lines = String(src || '').replace(/\r/g, '').split('\n');
    const isStart = l => /^(~~~|#{2,4} |> ?|\s*[-*] |\d+\. |\|)/.test(l);
    let html = '', i = 0, m;
    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) { i++; continue; }
      if ((m = line.match(/^~~~\s*(\S*)/))) {
        const buf = [];
        i++;
        while (i < lines.length && !/^~~~\s*$/.test(lines[i])) buf.push(lines[i++]);
        i++;
        html += codeBlock(m[1] || 'python', buf.join('\n'), codes);
      } else if ((m = line.match(/^(#{2,4}) (.*)/))) {
        const h = m[1].length;
        html += `<h${h}>${inline(m[2])}</h${h}>`;
        i++;
      } else if (/^> ?/.test(line)) {
        const buf = [];
        while (i < lines.length && /^> ?/.test(lines[i])) buf.push(lines[i++].replace(/^> ?/, ''));
        html += callout(buf.join('\n'));
      } else if (/^\s*[-*] /.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*[-*] /.test(lines[i])) items.push(lines[i++].replace(/^\s*[-*] /, ''));
        html += '<ul>' + items.map(t => `<li>${inline(t)}</li>`).join('') + '</ul>';
      } else if (/^\d+\. /.test(line)) {
        const items = [];
        while (i < lines.length && /^\d+\. /.test(lines[i])) items.push(lines[i++].replace(/^\d+\. /, ''));
        html += '<ol>' + items.map(t => `<li>${inline(t)}</li>`).join('') + '</ol>';
      } else if (/^\|/.test(line)) {
        const rows = [];
        while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++]);
        html += table(rows);
      } else {
        const buf = [];
        while (i < lines.length && lines[i].trim() && !isStart(lines[i])) buf.push(lines[i++]);
        html += `<p>${inline(buf.join(' '))}</p>`;
      }
    }
    return html;
  }

  // ---------------- Kod muharriri ----------------
  function createEditor(host, code, opts = {}) {
    host.classList.add('ed');
    host.innerHTML = '<div class="ed-gutter" aria-hidden="true"></div><div class="ed-scroll"><div class="ed-inner">' +
      '<pre class="ed-hl" aria-hidden="true"></pre>' +
      '<textarea class="ed-ta" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" wrap="off" aria-label="Python kodi"></textarea>' +
      '</div></div>';
    const ta = $('.ed-ta', host), pre = $('.ed-hl', host), gut = $('.ed-gutter', host);
    if (opts.minLines) pre.style.minHeight = `calc(${opts.minLines} * 1.65em + 28px)`;
    ta.value = code;
    let shown = -1;
    function render() {
      const v = ta.value;
      pre.innerHTML = hl(v) + '\n';
      const n = v.split('\n').length;
      if (n !== shown) {
        let g = '';
        for (let k = 1; k <= n; k++) g += `<span>${k}</span>`;
        gut.innerHTML = g;
        shown = n;
      }
    }
    function insert(text) {
      ta.focus();
      let ok = false;
      try { ok = document.execCommand('insertText', false, text); } catch (e) { ok = false; }
      if (!ok) {
        ta.setRangeText(text, ta.selectionStart, ta.selectionEnd, 'end');
        render();
        if (opts.onChange) opts.onChange(ta.value);
      }
    }
    ta.addEventListener('input', () => { render(); if (opts.onChange) opts.onChange(ta.value); });
    ta.addEventListener('keydown', e => {
      if (e.isComposing) return;
      const v = ta.value, s = ta.selectionStart, en = ta.selectionEnd;
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); if (opts.onRun) opts.onRun(); return; }
      if (e.key === 'Escape') { ta.blur(); return; }
      if (e.key === 'Tab' && !e.ctrlKey && !e.altKey && !e.metaKey) {
        e.preventDefault();
        const multi = s !== en && v.slice(s, en).includes('\n');
        if (multi || e.shiftKey) {
          const ls = v.lastIndexOf('\n', s - 1) + 1;
          let le = v.indexOf('\n', en > s && v[en - 1] === '\n' ? en - 1 : en);
          if (le < 0) le = v.length;
          const block = v.slice(ls, le);
          const out = block.split('\n').map(l => e.shiftKey ? l.replace(/^ {1,4}/, '') : '    ' + l).join('\n');
          if (out === block) return;
          ta.setSelectionRange(ls, le);
          insert(out);
          if (multi) ta.setSelectionRange(ls, ls + out.length);
          else ta.setSelectionRange(Math.max(ls, s + (out.length - block.length)), Math.max(ls, s + (out.length - block.length)));
        } else insert('    ');
        return;
      }
      if (e.key === 'Enter' && !e.shiftKey && !e.altKey) {
        e.preventDefault();
        const ls = v.lastIndexOf('\n', s - 1) + 1;
        const cur = v.slice(ls, s);
        let ind = cur.match(/^ */)[0];
        if (/:\s*(#.*)?$/.test(cur)) ind += '    ';
        insert('\n' + ind);
        return;
      }
      if (e.key === 'Backspace' && s === en && s > 0) {
        const ls = v.lastIndexOf('\n', s - 1) + 1;
        const before = v.slice(ls, s);
        if (before.length >= 2 && /^ +$/.test(before)) {
          e.preventDefault();
          const n = before.length % 4 || 4;
          ta.setSelectionRange(s - n, s);
          let ok = false;
          try { ok = document.execCommand('delete'); } catch (err) { ok = false; }
          if (!ok) insert('');
        }
      }
    });
    render();
    return {
      get value() { return ta.value; },
      set value(x) { ta.value = x; render(); if (opts.onChange) opts.onChange(x); },
      focus() { ta.focus(); }
    };
  }

  // ---------------- Python (Pyodide) ----------------
  const PY_SETUP = String.raw`
import sys, time, builtins, json, traceback, linecache, io
import js

class _PydTimeout(BaseException):
    pass

class _PydInputEnd(BaseException):
    pass

_pyd = {"deadline": 0.0, "limit": 5.0, "n": 0}

class _PydOut(io.TextIOBase):
    LIMIT = 100000
    def __init__(self):
        self.parts = []
        self.size = 0
        self.cut = False
    def writable(self):
        return True
    def write(self, s):
        s = str(s)
        if self.size < self.LIMIT:
            self.parts.append(s)
            self.size += len(s)
        else:
            self.cut = True
        return len(s)
    def flush(self):
        pass
    def text(self):
        t = "".join(self.parts)
        if self.cut or len(t) > self.LIMIT:
            t = t[:self.LIMIT] + "\n... (natija juda uzun, qolgan qismi koʻrsatilmadi)"
        return t

def _pyd_tracer(frame, event, arg):
    _pyd["n"] += 1
    if _pyd["n"] & 127 == 0 and time.monotonic() > _pyd["deadline"]:
        raise _PydTimeout()
    return _pyd_tracer

def _pyd_input(prompt=""):
    prompt = str(prompt)
    sys.stdout.write(prompt)
    v = js.pydInput(prompt)
    if v is None:
        raise _PydInputEnd()
    v = str(v)
    sys.stdout.write(v + "\n")
    _pyd["deadline"] = time.monotonic() + _pyd["limit"]
    return v

builtins.input = _pyd_input

def _pyd_err(e, fname):
    frames = [f for f in traceback.extract_tb(e.__traceback__) if f.filename == fname]
    lines = []
    line = None
    if frames and not isinstance(e, SyntaxError):
        lines.append("Traceback (most recent call last):")
        for f in frames:
            lines.append('  File "%s", line %s, in %s' % (fname, f.lineno, f.name))
            if f.line:
                lines.append("    " + f.line.strip())
        line = frames[-1].lineno
    if isinstance(e, SyntaxError):
        line = e.lineno
        msg = e.msg or ""
    else:
        msg = str(e)
    try:
        only = "".join(traceback.TracebackException.from_exception(e).format_exception_only())
    except Exception:
        only = "".join(traceback.format_exception_only(type(e), e))
    lines.append(only.rstrip())
    return {"type": type(e).__name__, "msg": msg, "line": line, "text": "\n".join(lines)}

def _pyd_exec(code, ns, fname):
    linecache.cache[fname] = (len(code), None, [l + "\n" for l in code.split("\n")], fname)
    try:
        compiled = compile(code, fname, "exec")
    except SyntaxError as e:
        return _pyd_err(e, fname)
    _pyd["deadline"] = time.monotonic() + _pyd["limit"]
    _pyd["n"] = 0
    sys.settrace(_pyd_tracer)
    try:
        exec(compiled, ns)
    except SystemExit:
        return None
    except _PydTimeout:
        return {"type": "Timeout", "msg": "", "line": None,
                "text": "TimeoutError: dastur %d soniyadan koʻp ishladi va toʻxtatildi" % _pyd["limit"]}
    except _PydInputEnd:
        return {"type": "InputEnd", "msg": "", "line": None, "text": "input(): kiritish bekor qilindi"}
    except BaseException as e:
        return _pyd_err(e, fname)
    finally:
        sys.settrace(None)
    return None

def _pyd_run(code, test=None, pre=None):
    out = _PydOut()
    old = (sys.stdout, sys.stderr)
    sys.stdout = sys.stderr = out
    ns = {"__name__": "__main__"}
    result = {}
    try:
        if pre:
            try:
                exec(pre, {"__name__": "__pre__"})
            except Exception:
                pass
        err = _pyd_exec(code, ns, "main.py")
        result["out"] = out.text()
        result["err"] = err
        if test and err is None:
            sys.stdout = sys.stderr = _PydOut()
            ns["_chiqish"] = result["out"]
            ns["_kod"] = code
            terr = _pyd_exec(test, ns, "test.py")
            result["test"] = {"ok": True} if terr is None else {"ok": False, "type": terr["type"], "msg": terr["msg"]}
    finally:
        sys.stdout, sys.stderr = old
    return json.dumps(result)
`;

  const pill = $('#pyPill');
  const PILL_TITLES = {
    idle: 'Python hali yuklanmagan',
    loading: 'Python yuklanmoqda…',
    ready: 'Python tayyor — kodni ishga tushirishingiz mumkin',
    error: 'Python yuklanmadi — internetni tekshiring'
  };

  const Py = {
    status: 'idle', promise: null, runFn: null, queue: null,
    setStatus(s) { this.status = s; pill.dataset.s = s; pill.title = PILL_TITLES[s]; },
    load() {
      if (this.promise) return this.promise;
      this.setStatus('loading');
      this.promise = new Promise((resolve, reject) => {
        const go = async () => {
          try {
            const py = await window.loadPyodide({ indexURL: PYODIDE_URL });
            py.runPython(PY_SETUP);
            this.runFn = py.globals.get('_pyd_run');
            this.setStatus('ready');
            resolve(py);
          } catch (e) { reject(e); }
        };
        if (window.loadPyodide) { go(); return; }
        const sc = document.createElement('script');
        sc.src = PYODIDE_URL + 'pyodide.js';
        sc.onload = go;
        sc.onerror = () => { sc.remove(); reject(new Error('network')); };
        document.head.appendChild(sc);
      }).catch(e => { this.promise = null; this.runFn = null; this.setStatus('error'); throw e; });
      return this.promise;
    },
    async run(code, opts = {}) {
      await this.load();
      await new Promise(r => requestAnimationFrame(() => setTimeout(r, 0)));
      const checkMode = Array.isArray(opts.inputs);
      this.queue = checkMode ? opts.inputs.map(String) : null;
      let res;
      try {
        res = JSON.parse(this.runFn(code, opts.test || null, opts.pre || null));
      } catch (e) {
        this.promise = null; this.runFn = null; this.setStatus('idle');
        throw Object.assign(new Error('internal'), { detail: String(e && e.message || e) });
      } finally { this.queue = null; }
      if (res.err && res.err.type === 'InputEnd' && checkMode) {
        res.err = { type: 'InputExhausted', msg: '', line: null, text: 'input(): test uchun tayyorlangan qiymatlar tugadi' };
      }
      return res;
    }
  };
  window.pydInput = promptText => {
    if (Py.queue) return Py.queue.length ? Py.queue.shift() : null;
    const p = String(promptText || '').trim();
    return window.prompt(p || 'Qiymat kiriting:', '');
  };

  // ---------------- Xatolarni tushuntirish ----------------
  function explainHtml(err) {
    const m = (err.msg || '') + '\n' + (err.text || '');
    let t;
    switch (err.type) {
      case 'SyntaxError':
        if (/was never closed/.test(m)) t = 'Qavs ochilgan, lekin yopilmagan. Har bir <code>(</code> uchun <code>)</code>, har bir <code>[</code> uchun <code>]</code> boʻlishi kerak.';
        else if (/unterminated (triple-quoted )?string/.test(m)) t = 'Qoʻshtirnoq yopilmagan. Matnning boshida va oxirida bir xil qoʻshtirnoq boʻlishi kerak: <code>"matn"</code> yoki <code>\'matn\'</code>.';
        else if (/expected ':'/.test(m)) t = '<code>if</code>, <code>elif</code>, <code>else</code>, <code>for</code>, <code>while</code>, <code>def</code>, <code>class</code> qatorlari oxirida ikki nuqta <code>:</code> boʻlishi shart.';
        else if (/unmatched/.test(m)) t = 'Ortiqcha yopuvchi qavs bor yoki qavslar mos emas.';
        else if (/invalid character|invalid non-printable/.test(m)) t = 'Kodda notoʻgʻri belgi bor. Koʻpincha bu “ ” kabi “chiroyli” qoʻshtirnoqlar yoki ʻ belgisi boʻladi — oddiy <code>"</code> yoki <code>\'</code> ishlating.';
        else if (/Maybe you meant '==' or ':='|cannot assign to/.test(m)) t = 'Taqqoslash uchun <code>==</code> (ikkita tenglik) ishlatiladi. Bitta <code>=</code> — bu qiymat berish.';
        else if (/forgot a comma/.test(m)) t = 'Vergul tushib qolganga oʻxshaydi — qiymatlar orasiga <code>,</code> qoʻying.';
        else if (/invalid decimal literal/.test(m)) t = 'Raqam va harf yonma-yon yozilgan. Oʻzgaruvchi nomi raqam bilan boshlanmasligi kerak; koʻpaytirish uchun <code>*</code> belgisini qoʻying.';
        else if (/Missing parentheses in call to 'print'/.test(m)) t = 'Python 3 da <code>print</code> — funksiya, qavs bilan yoziladi: <code>print("Salom")</code>.';
        else if (/'return' outside function/.test(m)) t = '<code>return</code> faqat funksiya (<code>def</code>) ichida ishlatiladi.';
        else if (/'break' outside loop|'continue' not properly in loop/.test(m)) t = '<code>break</code> va <code>continue</code> faqat sikl (<code>for</code>/<code>while</code>) ichida ishlatiladi.';
        else t = 'Sintaksis xatosi — kod Python qoidalariga mos yozilmagan. Qavslar, qoʻshtirnoqlar, ikki nuqta <code>:</code> va vergullarni tekshiring.';
        break;
      case 'IndentationError':
      case 'TabError':
        if (/unexpected indent/.test(m)) t = 'Keraksiz chekinish: bu qator boshida ortiqcha boʻsh joy bor. Qatorni chapga suring.';
        else if (/expected an indented block/.test(m)) t = 'Ikki nuqta <code>:</code> bilan tugagan qatordan keyingi qator(lar) ichkariga — <b>4 ta boʻsh joy</b> bilan surilishi kerak.';
        else if (/unindent does not match/.test(m)) t = 'Chekinishlar mos emas: bitta blokdagi barcha qatorlar bir xil miqdorda surilgan boʻlishi kerak.';
        else t = 'Chekinish (qator boshidagi boʻsh joy) xatosi. Har bir blok 4 ta boʻsh joy bilan surilishi kerak.';
        break;
      case 'NameError':
      case 'UnboundLocalError': {
        const n = (m.match(/name '([^']+)'/) || [])[1];
        const sug = (m.match(/Did you mean: '([^']+)'/) || [])[1];
        t = (n ? `<code>${esc(n)}</code> degan nom topilmadi.` : 'Nom topilmadi.') +
          ' Oʻzgaruvchi yoki funksiya nomini toʻgʻri yozganingizni va undan <b>oldin</b> eʼlon qilganingizni tekshiring. Katta-kichik harflar ham muhim!';
        if (sug) t += ` Balki <code>${esc(sug)}</code> demoqchimisiz?`;
        else if (n) t += ` Agar bu matn boʻlsa, uni qoʻshtirnoqqa oling: <code>"${esc(n)}"</code>.`;
        break;
      }
      case 'TypeError':
        if (/can only concatenate str|must be str, not|unsupported operand type\(s\).*'str'|'str' and '(int|float)'|'(int|float)' and 'str'/.test(m)) t = 'Matn (<code>str</code>) va sonni (<code>int</code>/<code>float</code>) toʻgʻridan-toʻgʻri qoʻshib boʻlmaydi. Sonni <code>str()</code> bilan matnga, matnni <code>int()</code> bilan songa aylantiring yoki <code>print()</code> ichida vergul ishlating.';
        else if (/does not support item assignment/.test(m)) t = 'Bu obyektni (masalan, satr yoki tuple) oʻzgartirib boʻlmaydi — u oʻzgarmas (immutable). Yangisini yarating.';
        else if (/missing \d+ required positional argument/.test(m)) t = 'Funksiyaga kerakli argumentlar berilmadi. Funksiya nechta parametr kutayotganini tekshiring.';
        else if (/takes \d+ positional argument|takes from/.test(m)) t = 'Funksiyaga keragidan koʻp argument berildi. Klass metodida <code>self</code> parametrini unutmadingizmi?';
        else if (/not callable/.test(m)) t = 'Bu obyektni funksiya kabi chaqirib boʻlmaydi. Ortiqcha <code>()</code> qavs yoki funksiya nomi bilan bir xil nomli oʻzgaruvchi yoʻqmi?';
        else if (/not subscriptable/.test(m)) t = 'Bu obyektdan <code>[ ]</code> orqali element olib boʻlmaydi.';
        else if (/not iterable/.test(m)) t = 'Bu obyekt boʻylab sikl yurgizib boʻlmaydi. Son ustida yurish uchun <code>range()</code> dan foydalaning.';
        else if (/indices must be integers/.test(m)) t = 'Indeks butun son boʻlishi kerak. Kerak boʻlsa <code>int()</code> ishlating.';
        else t = 'Turlar mos kelmadi — bu amal shu turdagi qiymat bilan ishlamaydi.';
        break;
      case 'ValueError':
        if (/invalid literal for int/.test(m)) t = 'Bu matnni butun songa aylantirib boʻlmaydi. <code>int()</code> faqat raqamlardan iborat matnni qabul qiladi, masalan <code>"25"</code>.';
        else if (/could not convert string to float/.test(m)) t = 'Bu matnni kasr songa aylantirib boʻlmaydi. Kasr qismini <b>nuqta</b> bilan yozing: <code>3.5</code>.';
        else if (/not enough values to unpack|too many values to unpack/.test(m)) t = 'Oʻzgaruvchilar soni qiymatlar soniga teng emas.';
        else if (/not in list/.test(m)) t = 'Bu element roʻyxatda yoʻq.';
        else t = 'Qiymat notoʻgʻri: turi toʻgʻri, lekin qiymatning oʻzi mos emas.';
        break;
      case 'ZeroDivisionError': t = 'Nolga boʻlish mumkin emas! Boʻluvchi 0 boʻlib qolmasligini tekshiring.'; break;
      case 'IndexError': t = 'Indeks chegaradan tashqarida. Eslatma: indekslar <b>0</b> dan boshlanadi, oxirgi elementning indeksi <code>len(x) - 1</code>.'; break;
      case 'KeyError': t = `Lugʻatda <code>${esc(err.msg || '')}</code> kaliti yoʻq. Xavfsiz usul: <code>lugat.get(kalit)</code>.`; break;
      case 'AttributeError': {
        const sug = (m.match(/Did you mean: '([^']+)'/) || [])[1];
        t = 'Bu obyektda bunday metod yoki atribut yoʻq. Nomini toʻgʻri yozganingizni tekshiring.' + (sug ? ` Balki <code>${esc(sug)}</code>?` : '');
        break;
      }
      case 'ModuleNotFoundError':
      case 'ImportError': t = 'Bunday modul topilmadi. Nomini tekshiring. (Brauzer versiyasida baʼzi tashqi kutubxonalar boʻlmasligi mumkin.)'; break;
      case 'FileNotFoundError': t = 'Fayl topilmadi. Fayl nomini tekshiring — balki avval uni yaratish kerakdir.'; break;
      case 'RecursionError': t = 'Funksiya oʻzini-oʻzi juda koʻp marta chaqirdi. Rekursiyada toʻxtash sharti borligini tekshiring.'; break;
      case 'OverflowError': t = 'Son juda katta boʻlib ketdi.'; break;
      case 'AssertionError': t = 'Tekshiruv (<code>assert</code>) sharti bajarilmadi.'; break;
      case 'Timeout': t = 'Dastur juda uzoq ishladi va toʻxtatildi. Ehtimol, <b>cheksiz sikl</b> bor: <code>while</code> sharti hech qachon <code>False</code> boʻlmayapti yoki hisoblagichni oshirish (<code>i += 1</code>) esdan chiqqan.'; break;
      case 'InputEnd': t = 'Siz qiymat kiritish oynasini yopdingiz (bekor qildingiz). Qaytadan ishga tushiring va qiymat kiriting.'; break;
      case 'InputExhausted': t = 'Dasturingiz kutilganidan koʻp marta <code>input()</code> soʻradi. Topshiriq shartida nechta qiymat kiritilishi aytilganini tekshiring.'; break;
      default: t = 'Dasturda xato yuz berdi. Xato xabarining <b>oxirgi qatorini</b> diqqat bilan oʻqing — u muammoni koʻrsatadi.';
    }
    const where = err.line ? ` <b>${err.line}-qatorni</b> tekshiring.` : '';
    return `<div class="explain"><div class="ex-title">💡 Tushuntirish</div><p>${t}${where}</p></div>`;
  }

  function outputBody(res) {
    let h = '';
    if (res.out) h += `<pre class="out-text">${esc(res.out)}</pre>`;
    if (res.err) h += `<pre class="out-err">${esc(res.err.text)}</pre>${explainHtml(res.err)}`;
    if (!res.out && !res.err) h += '<div class="out-empty">✓ Dastur bajarildi, lekin hech narsa chiqarmadi. Natijani koʻrish uchun <code>print()</code> dan foydalaning.</div>';
    return h;
  }
  const outHead = title => `<div class="out-head"><span>${title}</span><button class="x" type="button" data-a="close" title="Yopish">×</button></div>`;
  const loadingHtml = () => outHead('Natija') + `<div class="out-body"><div class="out-loading">${Py.status === 'ready' ? 'Bajarilmoqda…' : 'Python yuklanmoqda… (birinchi marta 5–20 soniya olishi mumkin)'}</div></div>`;
  function failBody(e) {
    if (e && e.message === 'internal') {
      return `<pre class="out-err">Python ichki xatoga uchradi: ${esc(e.detail || '')}</pre><div class="explain"><div class="ex-title">💡 Nima qilish kerak?</div><p>Tugmani qayta bosing — Python qaytadan yuklanadi.</p></div>`;
    }
    return '<pre class="out-err">Python yuklanmadi.</pre><div class="explain"><div class="ex-title">🌐 Internet kerak</div><p>Kodni ishga tushirish uchun Python (Pyodide) internetdan yuklanadi. Bu faqat birinchi marta kerak — keyin brauzer uni eslab qoladi. Internetga ulanib, tugmani qayta bosing.</p></div>';
  }

  // ---------------- Interaktiv kod bloki ----------------
  function runnerBar(withCheck) {
    return `<div class="runner-bar"><div class="runner-title"><span class="dots"><i></i><i></i><i></i></span>main.py</div><div class="runner-actions">` +
      `<button class="tool-btn" type="button" data-a="copy" title="Nusxa olish">${I.copy}</button>` +
      `<button class="tool-btn" type="button" data-a="reset" title="Asl holiga qaytarish">${I.reset}</button>` +
      `<button class="run-btn${withCheck ? ' ghost' : ''}" type="button" data-a="run" title="Ishga tushirish (Ctrl + Enter)">${I.play}<span>Ishga tushirish</span></button>` +
      (withCheck ? `<button class="run-btn check" type="button" data-a="check" title="Topshiriqni tekshirish">${I.check}<span>Tekshirish</span></button>` : '') +
      '</div></div>';
  }

  function setBusy(btn, on) {
    if (!btn) return;
    btn.disabled = on;
    btn.classList.toggle('busy', on);
    const svg = btn.querySelector('svg');
    if (svg) svg.outerHTML = on ? I.spin : (btn.dataset.a === 'check' ? I.check : I.play);
  }

  function mountRunner(slot, code, opts = {}) {
    slot.className = 'runner';
    slot.innerHTML = runnerBar(false) + '<div class="runner-ed"></div><div class="runner-out" hidden></div>';
    const outEl = $('.runner-out', slot);
    let running = false;
    const ed = createEditor($('.runner-ed', slot), code, { onRun: run, onChange: opts.onChange });
    async function run() {
      if (running) return;
      running = true;
      const btn = $('[data-a=run]', slot);
      setBusy(btn, true);
      outEl.hidden = false;
      outEl.innerHTML = loadingHtml();
      try {
        const res = await Py.run(ed.value);
        outEl.innerHTML = outHead('Natija') + `<div class="out-body">${outputBody(res)}</div>`;
      } catch (e) {
        outEl.innerHTML = outHead('Xatolik') + `<div class="out-body">${failBody(e)}</div>`;
      } finally { setBusy(btn, false); running = false; }
    }
    slot.addEventListener('click', e => {
      const b = e.target.closest('[data-a]');
      if (!b || !slot.contains(b)) return;
      const a = b.dataset.a;
      if (a === 'run') run();
      else if (a === 'reset') { ed.value = code; outEl.hidden = true; toast('↺ Kod asl holiga qaytarildi'); }
      else if (a === 'copy') copyText(ed.value);
      else if (a === 'close') outEl.hidden = true;
    });
    return { ed, run };
  }

  // ---------------- Topshiriqlarni tekshirish ----------------
  const norm = s => String(s == null ? '' : s).replace(/[ʻʼ‘’`´]/g, "'").replace(/\r/g, '')
    .split('\n').map(l => l.replace(/\s+$/, '')).join('\n').trim();

  async function checkTask(task, code) {
    const checks = task.checks && task.checks.length ? task.checks : [{}];
    const results = [];
    for (const c of checks) {
      const res = await Py.run(code, { inputs: c.inputs || [], test: c.test || task.test || null, pre: c.pre || task.pre || null });
      let ok = true, why = '';
      const out = norm(res.out);
      if (res.err) {
        ok = false;
        why = `Dasturda xato bor: <code>${esc(res.err.type)}</code>`;
      } else {
        if (c.expect != null && out !== norm(c.expect)) { ok = false; why = 'Natija kutilganidek emas.'; }
        if (ok && c.includes) {
          for (const s of [].concat(c.includes)) {
            if (!out.includes(norm(s))) { ok = false; why = `Natijada <code>${esc(s)}</code> topilmadi.`; break; }
          }
        }
        if (ok && c.excludes) {
          for (const s of [].concat(c.excludes)) {
            if (out.includes(norm(s))) { ok = false; why = `Natijada <code>${esc(s)}</code> boʻlmasligi kerak edi.`; break; }
          }
        }
        if (ok && c.last != null) {
          const ls = out.split('\n').filter(l => l.trim());
          const last = ls.length ? ls[ls.length - 1] : '';
          if (!last.includes(norm(c.last))) { ok = false; why = `Oxirgi qatorda <code>${esc(c.last)}</code> boʻlishi kerak edi.`; }
        }
        if (ok && res.test && !res.test.ok) {
          ok = false;
          why = res.test.type === 'AssertionError' && res.test.msg ? inline(res.test.msg)
            : `Tekshiruv bajarilmadi: <code>${esc(res.test.type)}: ${esc(res.test.msg)}</code>`;
        }
      }
      results.push({ ok, why, res, c });
      if (!ok) break;
    }
    return { results, total: checks.length };
  }

  function checkHtml({ results, total }) {
    const allOk = results.length === total && results.every(r => r.ok);
    let h = outHead('Tekshiruv natijasi') + '<div class="out-body">';
    if (allOk) h += `<div class="success-banner">🎉 Barakalla! Topshiriq toʻgʻri bajarildi${total > 1 ? ` (${total} ta tekshiruvdan oʻtdi)` : ''}.</div>`;
    results.forEach((r, i) => {
      const label = total > 1 ? `${i + 1}-tekshiruv: ` : '';
      h += `<div class="cr-row"><span class="ic">${r.ok ? '✅' : '❌'}</span><div><span class="${r.ok ? 'cr-ok' : 'cr-bad'}">${label}${r.ok ? 'toʻgʻri' : 'hali toʻgʻri emas'}</span>`;
      if (r.c.inputs && r.c.inputs.length) h += ` <span class="lbl">· kiritilgan qiymatlar: ${r.c.inputs.map(x => `<code>${esc(x)}</code>`).join(', ')}</span>`;
      if (!r.ok) {
        h += `<div style="margin-top:4px">${r.why}</div>`;
        if (r.res.err) h += `<pre class="out-err">${esc(r.res.err.text)}</pre>${explainHtml(r.res.err)}`;
        else if (r.res.out || r.c.expect != null || r.c.includes || r.c.last != null) {
          h += `<div class="lbl">Sizning natijangiz:</div><pre>${esc(r.res.out || '(hech narsa chiqmadi)')}</pre>`;
          if (r.c.expect != null) h += `<div class="lbl">Kutilgan natija:</div><pre>${esc(r.c.expect)}</pre>`;
        }
      }
      h += '</div></div>';
    });
    if (!allOk) h += '<div class="lbl" style="margin-top:8px;font-family:var(--font)">Xatoni tuzating va yana <b>Tekshirish</b> ni bosing. Qiynalsangiz — 💡 Maslahat tugmasi bor.</div>';
    return h + '</div>';
  }

  // ---------------- UI yordamchilari ----------------
  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  async function copyText(text) {
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch (e) { ok = false; }
    if (!ok) {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (e) { /* ignore */ }
      ta.remove();
    }
    toast('📋 Nusxa olindi');
  }

  function celebrate() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = document.createElement('div');
    box.className = 'confetti';
    const colors = ['#3776ab', '#ffd43b', '#22c55e', '#f472b6', '#60a5fa', '#f97316'];
    for (let i = 0; i < 90; i++) {
      const p = document.createElement('i');
      p.style.left = Math.random() * 100 + 'vw';
      p.style.background = colors[i % colors.length];
      p.style.setProperty('--dx', (Math.random() * 240 - 120) + 'px');
      p.style.setProperty('--r', (Math.random() * 900 - 450) + 'deg');
      p.style.animationDuration = (1.6 + Math.random() * 1.6) + 's';
      p.style.animationDelay = (Math.random() * 0.35) + 's';
      box.appendChild(p);
    }
    document.body.appendChild(box);
    setTimeout(() => box.remove(), 4000);
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('.copy-btn');
    if (b) {
      const pre = b.closest('.static-code').querySelector('pre');
      copyText(pre.textContent);
    }
  });

  // ---------------- Sidebar va progress ----------------
  const sideList = $('#sideList');
  const sideSearch = $('#sideSearch');
  let currentLesson = null;
  const normSearch = s => String(s).toLowerCase().replace(/[ʻʼ'‘’`]/g, '').replace(/\s+/g, ' ').trim();

  function refreshProgress() {
    const p = LESSONS.length ? Math.round(doneCount() / LESSONS.length * 100) : 0;
    $('#topProgressBar').style.width = p + '%';
    $('#topProgressText').textContent = p + '%';
  }

  function buildSidebar() {
    const q = normSearch(sideSearch.value);
    let html = '<div class="side-nav-mobile"><a href="#/">🏠 Bosh sahifa</a><a href="#/darslar">📚 Barcha darslar</a><a href="#/mashq">🧪 Mashq maydoni</a><a href="#/qollanma">📋 Qoʻllanma</a></div>';
    let any = false;
    for (const M of MODULES) {
      const ls = LESSONS.filter(l => l.module === M.id);
      const shown = q ? ls.filter(l => normSearch(`${l.n} ${l.title} ${l.desc || ''} ${l.tags || ''}`).includes(q)) : ls;
      if (!shown.length) continue;
      any = true;
      const d = ls.filter(l => done.has(l.id)).length;
      html += `<div class="side-mod"><div class="side-mod-title"><span>${M.icon}</span><span>${esc(M.title)}</span><span class="cnt">${d}/${ls.length}</span></div>`;
      for (const l of shown) {
        const isDone = done.has(l.id);
        html += `<a class="side-link${isDone ? ' done' : ''}" data-id="${l.id}" href="#/dars/${l.id}"><span class="n">${isDone ? '✓' : l.n}</span><span>${esc(l.title)}</span></a>`;
      }
      html += '</div>';
    }
    if (!any) html += '<div class="side-empty">Hech narsa topilmadi 🤷</div>';
    sideList.innerHTML = html;
    highlightActive();
  }

  function highlightActive() {
    $$('.side-link', sideList).forEach(a => a.classList.toggle('active', a.dataset.id === currentLesson));
    const act = $('.side-link.active', sideList);
    if (act) {
      const top = act.offsetTop - sideList.offsetTop;
      if (top < sideList.scrollTop || top > sideList.scrollTop + sideList.clientHeight - 40) {
        sideList.scrollTop = top - sideList.clientHeight / 3;
      }
    }
  }

  sideSearch.addEventListener('input', buildSidebar);
  $('#menuBtn').addEventListener('click', () => document.body.classList.toggle('side-open'));
  $('#scrim').addEventListener('click', () => document.body.classList.remove('side-open'));

  // Mavzu (yorugʻ/qorongʻi)
  const themeBtn = $('#themeBtn');
  function paintThemeBtn() {
    themeBtn.innerHTML = document.documentElement.dataset.theme === 'dark' ? I.sun : I.moon;
  }
  themeBtn.addEventListener('click', () => {
    const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = t;
    store.set('theme', t);
    paintThemeBtn();
  });
  paintThemeBtn();

  // ---------------- Sahifalar ----------------
  const modLessons = id => LESSONS.filter(l => l.module === id);
  const nextLesson = () => LESSONS.find(l => !done.has(l.id)) || null;

  function renderHome() {
    const total = LESSONS.length;
    const cnt = doneCount();
    const quizN = LESSONS.reduce((a, l) => a + (l.quiz ? l.quiz.length : 0), 0);
    const taskN = LESSONS.reduce((a, l) => a + (l.tasks ? l.tasks.length : 0), 0);
    const nx = nextLesson();
    const cta = cnt === 0
      ? `<a class="btn primary" href="#/dars/${LESSONS[0] ? LESSONS[0].id : ''}">🚀 Oʻrganishni boshlash</a>`
      : nx ? `<a class="btn primary" href="#/dars/${nx.id}">▶ Davom ettirish: ${nx.n}-dars</a>`
        : '<a class="btn primary" href="#/darslar">🏆 Barcha darslar tugatildi!</a>';
    const demo = '# 👋 Bu haqiqiy Python! Sariq tugmani bosing\n' +
      'ism = "Dasturchi"\n\nfor i in range(1, 4):\n    print(f"{i}-qadam: Salom, {ism}!")\n\n' +
      'print("Python oʻrganish — oson va qiziqarli! 🐍")';
    app.innerHTML = `<div class="page wide">
      <section class="hero">
        <div>
          <span class="hero-badge">🇺🇿 Oʻzbek tilida · Noldan boshlab · Bepul</span>
          <h1>Pythonni <span class="hl">noldan</span> oʻrganing</h1>
          <p class="lead">Bosqichma-bosqich darslar, sodda tushuntirishlar va toʻgʻridan-toʻgʻri shu sahifada kod yozish. Hech narsa oʻrnatish shart emas.</p>
          <div class="hero-actions">${cta}<a class="btn" href="#/mashq">🧪 Mashq maydoni</a></div>
          <div class="hero-note">${cnt ? `Siz ${total} ta darsdan <b>${cnt}</b> tasini tugatdingiz.` : 'Natijalaringiz shu kompyuterda avtomatik saqlanadi.'}</div>
        </div>
        <div><div data-demo></div></div>
      </section>
      <div class="stats">
        <div class="stat"><b>${total}</b><span>ta dars</span></div>
        <div class="stat"><b>${MODULES.length}</b><span>ta boʻlim</span></div>
        <div class="stat"><b>${quizN}</b><span>ta test savoli</span></div>
        <div class="stat"><b>${taskN}</b><span>ta amaliy topshiriq</span></div>
      </div>
      <h2 class="section-title">Qanday oʻrganiladi?</h2>
      <p class="section-sub">Har bir dars 4 qadamdan iborat. Kuniga 1–2 ta dars — bir oyda Pythonni bemalol yozasiz.</p>
      <div class="steps">
        <div class="step"><div class="ico">📖</div><h3>1. Oʻqing</h3><p>Mavzu sodda tilda, hayotiy misollar bilan tushuntiriladi.</p></div>
        <div class="step"><div class="ico">▶️</div><h3>2. Sinab koʻring</h3><p>Har bir misolni oʻzgartirib, ishga tushiring va natijani koʻring.</p></div>
        <div class="step"><div class="ico">🧠</div><h3>3. Test yeching</h3><p>Qisqa savollar bilan mavzuni qanchalik tushunganingizni tekshiring.</p></div>
        <div class="step"><div class="ico">🏋️</div><h3>4. Topshiriq bajaring</h3><p>Oʻzingiz kod yozing — sayt uni avtomatik tekshiradi.</p></div>
      </div>
      <h2 class="section-title">Oʻquv dasturi</h2>
      <p class="section-sub">Eng oddiy <code class="ic">print()</code> dan boshlab, klasslar va haqiqiy loyihalargacha.</p>
      <div class="mod-grid">${MODULES.map(M => {
        const ls = modLessons(M.id);
        const d = ls.filter(l => done.has(l.id)).length;
        return `<div class="mod-card"><header><div class="mico">${M.icon}</div><div><h3>${esc(M.title)}</h3><div class="msub">${ls.length} ta dars · ${d} ta tugatildi</div></div></header>
          <ol>${ls.map(l => `<li class="${done.has(l.id) ? 'done' : ''}"><a href="#/dars/${l.id}"><span class="chk">${done.has(l.id) ? I.check : ''}</span>${l.n}. ${esc(l.title)}</a></li>`).join('')}</ol>
          <div class="mbar"><i style="width:${ls.length ? d / ls.length * 100 : 0}%"></i></div></div>`;
      }).join('')}</div>
      <div class="footer">Python Darslari · Kod brauzeringizda <b>Pyodide</b> yordamida ishlaydi · Natijalaringiz faqat shu kompyuterda saqlanadi</div>
    </div>`;
    mountRunner($('[data-demo]', app), demo);
  }

  function renderLessons() {
    app.innerHTML = `<div class="page wide">
      <div class="pg-head"><div><h1>📚 Barcha darslar</h1><p>${LESSONS.length} ta dars · ${doneCount()} ta tugatildi. Darslarni tartib bilan oʻtish tavsiya etiladi.</p></div></div>
      ${MODULES.map(M => {
        const ls = modLessons(M.id);
        const d = ls.filter(l => done.has(l.id)).length;
        return `<section class="list-mod"><h2><span class="mico">${M.icon}</span>${esc(M.title)}<small>${d}/${ls.length}</small></h2>
          <div class="lcards">${ls.map(l => `<a class="lcard${done.has(l.id) ? ' done' : ''}" href="#/dars/${l.id}"><div class="ln">${l.n}-dars</div><h3>${esc(l.title)}</h3><p>${esc(l.desc || '')}</p><div class="lmeta">⏱ ${l.minutes || 10} daqiqa${l.quiz ? ` · 🧠 ${l.quiz.length} savol` : ''}${l.tasks ? ` · 🏋️ ${l.tasks.length} topshiriq` : ''}</div></a>`).join('')}</div></section>`;
      }).join('')}
    </div>`;
  }

  function quizHtml(L) {
    return `<section class="block quiz" data-quiz>
      <div class="block-head"><div class="bico">🧠</div><h2>Bilimingizni sinang</h2></div>
      <p class="bsub">${L.quiz.length} ta savol. Javobni tanlang — darhol tushuntirish chiqadi.</p>
      ${L.quiz.map((q, qi) => `<div class="q" data-q="${qi}">
        <div class="q-text"><span class="q-num">${qi + 1}</span><div>${inline(q.q)}</div></div>
        ${q.code ? staticCode(q.code) : ''}
        <div class="q-opts">${q.o.map((o, oi) => `<button class="opt" type="button" data-o="${oi}"><span class="ol">${'ABCDE'[oi]}</span><span>${inline(o)}</span></button>`).join('')}</div>
        <div class="q-exp" hidden></div></div>`).join('')}
      <div class="quiz-foot"><span class="quiz-score"></span><button class="btn small" type="button" data-quiz-reset>↺ Qaytadan yechish</button></div>
    </section>`;
  }

  function paintQuiz(root, L) {
    const st = quizState[L.id] || {};
    $$('.q', root).forEach(qe => {
      const qi = +qe.dataset.q, q = L.quiz[qi], ch = st[qi];
      const opts = $$('.opt', qe);
      const exp = $('.q-exp', qe);
      opts.forEach(b => { b.disabled = ch != null; b.classList.remove('correct', 'wrong'); });
      if (ch == null) { exp.hidden = true; return; }
      opts[q.a].classList.add('correct');
      if (ch !== q.a && opts[ch]) opts[ch].classList.add('wrong');
      exp.hidden = false;
      exp.className = 'q-exp ' + (ch === q.a ? 'good' : 'bad');
      exp.innerHTML = (ch === q.a ? '✅ <b>Toʻgʻri!</b> ' : '❌ <b>Notoʻgʻri.</b> ') + inline(q.e || '');
    });
    const answered = Object.keys(st).length;
    const right = L.quiz.filter((q, i) => st[i] === q.a).length;
    $('.quiz-score', root).textContent = answered
      ? `Natija: ${right} / ${L.quiz.length}${answered === L.quiz.length ? (right === L.quiz.length ? ' — mukammal! 🎉' : ' — yaxshi, xatolarni qayta koʻrib chiqing') : ''}`
      : '';
  }

  function tasksHtml(L) {
    return `<section class="block task">
      <div class="block-head"><div class="bico">🏋️</div><h2>Amaliy topshiriq${L.tasks.length > 1 ? 'lar' : ''}</h2></div>
      <p class="bsub">Kodni yozing va <b>Tekshirish</b> tugmasini bosing — sayt uni avtomatik tekshiradi. Kodingiz saqlanib qoladi.</p>
      ${L.tasks.map((t, ti) => `<div class="task-item" data-t="${ti}">
        <div class="task-title">${L.tasks.length > 1 ? `${ti + 1}. ` : ''}${esc(t.title || 'Topshiriq')}<span class="tdone">✓ Bajarildi</span></div>
        <div class="task-body">${md(t.text, [])}</div>
        <div class="task-runner"></div>
        <div class="task-tools">
          ${t.hint ? '<button class="btn small" type="button" data-hint>💡 Maslahat</button>' : ''}
          ${t.solution ? '<button class="btn small" type="button" data-sol>👁 Yechimni koʻrish</button>' : ''}
        </div>
        <div class="hint" hidden></div>
      </div>`).join('')}
    </section>`;
  }

  function finishHtml(L) {
    const d = done.has(L.id);
    return `<div class="finish"><div><h3>${d ? '✅ Bu dars tugatilgan' : 'Darsni tugatdingizmi?'}</h3><p>${d ? 'Ajoyib! Endi keyingi darsga oʻting.' : 'Mavzuni tushungan boʻlsangiz, darsni tugatilgan deb belgilang. Topshiriqlarni bajarsangiz, bu avtomatik belgilanadi.'}</p></div>` +
      `<button class="btn ${d ? '' : 'success'}" type="button" data-finish>${d ? '↺ Belgini olib tashlash' : '✓ Darsni tugatdim'}</button></div>`;
  }

  function mountTask(el, L, ti) {
    const t = L.tasks[ti];
    const key = `code:${L.id}:${ti}`;
    const starter = t.code || '';
    const saved = store.get(key, null);
    const host = $('.task-runner', el);
    host.className = 'runner';
    host.innerHTML = runnerBar(true) + '<div class="runner-ed"></div><div class="runner-out" hidden></div>';
    const outEl = $('.runner-out', host);
    const hintEl = $('.hint', el);
    let busy = false;
    const ed = createEditor($('.runner-ed', host), saved != null ? saved : starter, {
      minLines: 4, onRun: () => run(), onChange: v => store.set(key, v)
    });
    if ((taskState[L.id] || [])[ti]) el.classList.add('passed');

    async function run() {
      if (busy) return;
      busy = true;
      const btn = $('[data-a=run]', host);
      setBusy(btn, true);
      outEl.hidden = false;
      outEl.innerHTML = loadingHtml();
      try {
        const res = await Py.run(ed.value);
        outEl.innerHTML = outHead('Natija') + `<div class="out-body">${outputBody(res)}</div>`;
      } catch (e) {
        outEl.innerHTML = outHead('Xatolik') + `<div class="out-body">${failBody(e)}</div>`;
      } finally { setBusy(btn, false); busy = false; }
    }

    async function check() {
      if (busy) return;
      busy = true;
      const btn = $('[data-a=check]', host);
      setBusy(btn, true);
      outEl.hidden = false;
      outEl.innerHTML = loadingHtml();
      try {
        const r = await checkTask(t, ed.value);
        outEl.innerHTML = checkHtml(r);
        const passed = r.results.length === r.total && r.results.every(x => x.ok);
        if (passed) {
          const arr = taskState[L.id] || [];
          const wasAll = L.tasks.every((_, i) => arr[i]);
          arr[ti] = true;
          taskState[L.id] = arr;
          store.set('tasks', taskState);
          el.classList.add('passed');
          celebrate();
          if (!wasAll && L.tasks.every((_, i) => arr[i]) && !done.has(L.id)) {
            setDone(L.id, true);
            const f = $('.finish', app);
            if (f) f.outerHTML = finishHtml(L);
            toast('🎉 Dars tugatildi! Keyingi darsga oʻtishingiz mumkin');
          } else toast('🎉 Barakalla! Topshiriq bajarildi');
        }
      } catch (e) {
        outEl.innerHTML = outHead('Xatolik') + `<div class="out-body">${failBody(e)}</div>`;
      } finally { setBusy(btn, false); busy = false; }
    }

    host.addEventListener('click', e => {
      const b = e.target.closest('[data-a]');
      if (!b) return;
      const a = b.dataset.a;
      if (a === 'run') run();
      else if (a === 'check') check();
      else if (a === 'reset') { ed.value = starter; outEl.hidden = true; toast('↺ Boshlangʻich kod tiklandi'); }
      else if (a === 'copy') copyText(ed.value);
      else if (a === 'close') outEl.hidden = true;
    });
    el.addEventListener('click', e => {
      if (e.target.closest('[data-hint]')) {
        const open = !hintEl.hidden && hintEl.dataset.kind === 'hint';
        hintEl.hidden = open;
        hintEl.dataset.kind = 'hint';
        hintEl.innerHTML = `<p>💡 ${inline(t.hint)}</p>`;
      } else if (e.target.closest('[data-sol]')) {
        const open = !hintEl.hidden && hintEl.dataset.kind === 'sol';
        hintEl.hidden = open;
        hintEl.dataset.kind = 'sol';
        hintEl.innerHTML = '<p><b>Namuna yechim</b> (avval oʻzingiz urinib koʻring! Yechimlar har xil boʻlishi mumkin):</p>' +
          staticCode(t.solution) + '<button class="btn small" type="button" data-use-sol>⤵ Muharrirga qoʻyish</button>';
      } else if (e.target.closest('[data-use-sol]')) {
        ed.value = t.solution;
        hintEl.hidden = true;
        toast('Yechim muharrirga qoʻyildi — endi Tekshirish ni bosing');
      }
    });
  }

  function renderLesson(id) {
    const idx = LESSONS.findIndex(l => l.id === id);
    if (idx < 0) return renderNotFound();
    const L = LESSONS[idx];
    const M = MODULES.find(m => m.id === L.module) || { icon: '', title: '' };
    const prev = LESSONS[idx - 1], next = LESSONS[idx + 1];
    store.set('last', L.id);
    const codes = [];
    const body = md(L.body, codes);
    app.innerHTML = `<article class="page">
      <div class="crumbs"><a href="#/darslar">Darslar</a><span>›</span><span>${M.icon} ${esc(M.title)}</span></div>
      <header class="lesson-head">
        <h1><span class="lesson-num">${L.n}-dars</span><br>${esc(L.title)}</h1>
        <div class="meta"><span>⏱ ${L.minutes || 10} daqiqa</span>${L.quiz ? `<span>🧠 ${L.quiz.length} ta savol</span>` : ''}${L.tasks ? `<span>🏋️ ${L.tasks.length} ta topshiriq</span>` : ''}${done.has(L.id) ? '<span class="done-badge">✓ Tugatilgan</span>' : ''}</div>
      </header>
      <div class="content">${body}</div>
      ${L.quiz && L.quiz.length ? quizHtml(L) : ''}
      ${L.tasks && L.tasks.length ? tasksHtml(L) : ''}
      ${finishHtml(L)}
      <nav class="pager">
        ${prev ? `<a class="prev" href="#/dars/${prev.id}"><small>← Oldingi dars</small><b>${prev.n}. ${esc(prev.title)}</b></a>` : ''}
        ${next ? `<a class="next" href="#/dars/${next.id}"><small>Keyingi dars →</small><b>${next.n}. ${esc(next.title)}</b></a>` : ''}
      </nav>
    </article>`;
    $$('[data-run]', app).forEach(el => mountRunner(el, codes[+el.dataset.run]));
    const qroot = $('[data-quiz]', app);
    if (qroot) {
      paintQuiz(qroot, L);
      qroot.addEventListener('click', e => {
        const b = e.target.closest('.opt');
        if (b && !b.disabled) {
          const qi = +b.closest('.q').dataset.q;
          const st = quizState[L.id] || (quizState[L.id] = {});
          st[qi] = +b.dataset.o;
          store.set('quiz', quizState);
          paintQuiz(qroot, L);
          if (Object.keys(st).length === L.quiz.length && L.quiz.every((q, i) => st[i] === q.a)) toast('🧠 Barcha savollarga toʻgʻri javob berdingiz!');
        }
        if (e.target.closest('[data-quiz-reset]')) {
          delete quizState[L.id];
          store.set('quiz', quizState);
          paintQuiz(qroot, L);
        }
      });
    }
    $$('.task-item', app).forEach(el => mountTask(el, L, +el.dataset.t));
    app.addEventListener('click', onFinishClick);
    function onFinishClick(e) {
      if (!e.target.closest('[data-finish]')) return;
      const nowDone = !done.has(L.id);
      setDone(L.id, nowDone);
      $('.finish', app).outerHTML = finishHtml(L);
      if (nowDone) { celebrate(); toast(next ? `🎉 Zoʻr! Keyingisi: ${next.title}` : '🏆 Tabriklaymiz! Barcha darslar tugadi!'); }
    }
    renderLesson.cleanup = () => app.removeEventListener('click', onFinishClick);
  }

  function renderPlayground() {
    const def = EXAMPLES[0] ? EXAMPLES[0].code : 'print("Salom, dunyo!")';
    const saved = store.get('playground', null);
    app.innerHTML = `<div class="page wide">
      <div class="pg-head">
        <div><h1>🧪 Mashq maydoni</h1><p>Istalgan Python kodini yozing va ishga tushiring. Kodingiz avtomatik saqlanadi.</p></div>
        <div class="pg-tools">
          <select class="select" id="pgEx" aria-label="Namuna dasturlar"><option value="">📂 Namuna dasturni ochish…</option>${EXAMPLES.map((x, i) => `<option value="${i}">${esc(x.title)}</option>`).join('')}</select>
          <button class="btn small" type="button" id="pgDl">⬇ .py faylga saqlash</button>
        </div>
      </div>
      <div class="pg-grid">
        <div class="runner" id="pgRunner">${runnerBar(false)}<div class="runner-ed"></div></div>
        <div class="pg-out"><div class="out-head"><span>Natija</span><button class="x" type="button" id="pgClear" title="Tozalash">×</button></div><div class="out-body" id="pgOut"></div></div>
      </div>
      <div class="pg-tips"><span><kbd>Ctrl</kbd> + <kbd>Enter</kbd> — ishga tushirish</span><span><kbd>Tab</kbd> — 4 ta boʻsh joy</span><span><kbd>Shift</kbd> + <kbd>Tab</kbd> — chekinishni kamaytirish</span><span>💾 Kod avtomatik saqlanadi</span></div>
    </div>`;
    const R = $('#pgRunner'), out = $('#pgOut');
    const emptyOut = () => { out.innerHTML = '<div class="out-empty">Natija shu yerda chiqadi. Kodni yozing va <b>Ishga tushirish</b> ni bosing.</div>'; };
    emptyOut();
    let busy = false;
    const ed = createEditor($('.runner-ed', R), saved != null ? saved : def, { onRun: run, onChange: v => store.set('playground', v), minLines: 18 });
    async function run() {
      if (busy) return;
      busy = true;
      const btn = $('[data-a=run]', R);
      setBusy(btn, true);
      out.innerHTML = `<div class="out-loading">${Py.status === 'ready' ? 'Bajarilmoqda…' : 'Python yuklanmoqda… (birinchi marta 5–20 soniya)'}</div>`;
      try { out.innerHTML = outputBody(await Py.run(ed.value)); } catch (e) { out.innerHTML = failBody(e); } finally { setBusy(btn, false); busy = false; }
    }
    R.addEventListener('click', e => {
      const b = e.target.closest('[data-a]');
      if (!b) return;
      if (b.dataset.a === 'run') run();
      else if (b.dataset.a === 'reset') { ed.value = def; emptyOut(); toast('↺ Boshlangʻich kod tiklandi'); }
      else if (b.dataset.a === 'copy') copyText(ed.value);
    });
    $('#pgClear').addEventListener('click', emptyOut);
    $('#pgEx').addEventListener('change', e => {
      const x = EXAMPLES[+e.target.value];
      if (x) { ed.value = x.code; emptyOut(); toast(`📂 ${x.title}`); }
      e.target.value = '';
    });
    $('#pgDl').addEventListener('click', () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([ed.value], { type: 'text/x-python;charset=utf-8' }));
      a.download = 'dastur.py';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      toast('⬇ dastur.py yuklab olindi');
    });
  }

  function renderCheats() {
    app.innerHTML = `<div class="page wide">
      <div class="pg-head"><div><h1>📋 Python qoʻllanma</h1><p>Eng kerakli buyruqlar bir joyda — tez eslab olish uchun. Har bir boʻlim yonidagi havola sizni tegishli darsga olib boradi.</p></div></div>
      <div class="cheat-grid">${CHEATS.map(c => `<div class="cheat"><h3><span>${c.icon}</span>${esc(c.title)}${c.lesson ? `<a href="#/dars/${c.lesson}">Dars →</a>` : ''}</h3>${staticCode(c.code)}</div>`).join('')}</div>
    </div>`;
  }

  function renderNotFound() {
    app.innerHTML = '<div class="page empty-page"><h1>🤔 Sahifa topilmadi</h1><p>Bunday sahifa yoʻq.</p><a class="btn primary" href="#/">Bosh sahifaga qaytish</a></div>';
  }

  // ---------------- Marshrutlash ----------------
  function route() {
    if (renderLesson.cleanup) { renderLesson.cleanup(); renderLesson.cleanup = null; }
    const h = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    const [page, arg] = h.split('/');
    document.body.classList.remove('side-open');
    let nav = 'home', title = '';
    currentLesson = null;
    if (!page) renderHome();
    else if (page === 'darslar') { renderLessons(); nav = 'darslar'; title = 'Darslar'; }
    else if (page === 'dars') {
      currentLesson = arg;
      renderLesson(arg);
      nav = 'darslar';
      const L = LESSONS.find(l => l.id === arg);
      title = L ? `${L.n}. ${L.title}` : '';
    } else if (page === 'mashq') { renderPlayground(); nav = 'mashq'; title = 'Mashq maydoni'; }
    else if (page === 'qollanma') { renderCheats(); nav = 'qollanma'; title = 'Qoʻllanma'; }
    else renderNotFound();
    $$('#topnav a').forEach(a => a.classList.toggle('active', a.dataset.nav === nav));
    document.title = (title ? title + ' — ' : '') + 'Python Darslari';
    highlightActive();
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', route);
  buildSidebar();
  refreshProgress();
  route();
  // Python'ni oldindan fonda yuklab qoʻyamiz — birinchi "Ishga tushirish" tezroq boʻladi
  setTimeout(() => { Py.load().catch(() => { /* tugma bosilganda qayta urinadi */ }); }, 1500);
})();
