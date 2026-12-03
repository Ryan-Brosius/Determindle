/* ==========================================================================
   Determindle: game logic, daily answer, persistence, stats, sharing.
   Structure follows ReZerodle (same board / stats / share flow).
   ========================================================================== */
(() => {
    'use strict';

    // ---------- Daily answer ----------
    const EPOCH = new Date(2026, 11, 3);                // puzzle #1 = 3 Dec 2026, local midnight
    const DAY_MS = 864e5;
    const todayLocal = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
    const PUZZLE = Math.round((todayLocal() - EPOCH) / DAY_MS) + 1;

    // Seeded shuffle: every cycle through the roster uses a new order, no repeats inside a cycle
    function mulberry32(a) {
        return () => {
            a |= 0; a = (a + 0x6D2B79F5) | 0;
            let t = Math.imul(a ^ (a >>> 15), 1 | a);
            t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }
    function answerFor(puzzle) {
        const names = CHARACTERS.map((c) => c.name).sort();
        const idx = Math.max(0, puzzle - 1);
        const cycle = Math.floor(idx / names.length);
        const rnd = mulberry32(0xD17E + cycle * 7919);
        for (let i = names.length - 1; i > 0; i--) {
            const j = Math.floor(rnd() * (i + 1));
            [names[i], names[j]] = [names[j], names[i]];
        }
        return names[idx % names.length];
    }
    const ANSWER = answerFor(PUZZLE);
    const byName = (n) => CHARACTERS.find((c) => c.name.toLowerCase() === String(n).toLowerCase());

    const STORE_KEY = 'determindle:v1';
    const FLIP_STAGGER = 220;
    const FLIP_TIME = 520;
    const COLUMNS = ['game', 'debut', 'species', 'home', 'role', 'colour', 'fights'];

    // ---------- DOM ----------
    const $ = (id) => document.getElementById(id);
    const input = $('search-input');
    const optionsEl = $('options');
    const rowsEl = $('rows');

    // ---------- Persistence ----------
    const defaultStore = () => ({
        stats: { played: 0, wins: 0, currentStreak: 0, maxStreak: 0, lastWinDay: null, totalGuesses: 0, bestSolve: null, dist: {} },
        history: {},
        today: { day: PUZZLE, guesses: [], gaveUp: false },
        seen: {}
    });
    function loadStore() {
        let s;
        try { s = JSON.parse(localStorage.getItem(STORE_KEY)); } catch { s = null; }
        const d = defaultStore();
        if (!s || typeof s !== 'object') return d;
        s.stats = Object.assign(d.stats, s.stats || {});
        s.history = s.history || {};
        s.seen = s.seen || {};
        if (!s.today || s.today.day !== PUZZLE) s.today = d.today;
        if (s.stats.lastWinDay !== null && s.stats.lastWinDay < PUZZLE - 1) s.stats.currentStreak = 0;
        return s;
    }
    function saveStore() {
        const days = Object.keys(store.history).map(Number).sort((a, b) => a - b);
        while (days.length > 120) delete store.history[days.shift()];
        try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch { /* storage off */ }
    }
    const store = loadStore();
    saveStore();

    const isSolved = () => store.today.guesses.includes(ANSWER);
    const isOver = () => isSolved() || store.today.gaveUp;

    // ---------- Helpers ----------
    const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 'es'.slice(w.endsWith('s') ? 0 : 1)}`;
    const COLOUR_HEX = {
        Red: '#e03b3b', Orange: '#ff8a1c', Yellow: '#ffd51a', Green: '#3fbf5a', Blue: '#3f7fff',
        Purple: '#9b59d6', Pink: '#ff79c6', White: '#f2f2f2', Black: '#2b2b2b'
    };
    function avatar(el, c) {
        el.className = el.className.replace(/\b(light-text|has-img)\b/g, '').trim();
        el.classList.add('avatar');
        el.style.background = '';
        const src = typeof PORTRAITS !== 'undefined' && PORTRAITS[c.name];
        if (src) {
            el.textContent = '';
            el.classList.add('has-img');
            const img = document.createElement('img');
            img.src = src;
            img.alt = c.name;
            img.loading = 'lazy';
            img.decoding = 'async';
            el.appendChild(img);
            el.title = c.name;
            return;
        }
        const words = c.name.replace(/[^A-Za-z ]/g, '').split(' ').filter(Boolean);
        el.textContent = (words.length > 1 ? words[0][0] + words[1][0] : c.name.slice(0, 2)).toUpperCase();
        el.style.background = COLOUR_HEX[c.colour] || '#777';
        if (['Black', 'Purple', 'Blue', 'Red'].includes(c.colour)) el.classList.add('light-text');
        el.title = c.name;
    }
    function toast(msg, ms = 2400) {
        const t = $('toast');
        t.textContent = msg;
        t.classList.add('show');
        clearTimeout(toast._t);
        toast._t = setTimeout(() => t.classList.remove('show'), ms);
    }
    function pop(el) { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }

    // ---------- Typewriter dialogue ----------
    const dlg = $('dialogue-text');
    let typing = null;
    function say(lines, opts = {}) {
        const text = Array.isArray(lines) ? lines.join('\n') : lines;
        clearInterval(typing);
        dlg.textContent = '';
        let i = 0;
        const speed = opts.speed || 32;
        const voice = opts.voice || 'default';
        typing = setInterval(() => {
            const ch = text[i++];
            dlg.textContent = text.slice(0, i);
            if (ch && /[A-Za-z0-9]/.test(ch) && i % 2) Sound.blip(voice);
            if (i >= text.length) { clearInterval(typing); typing = null; if (opts.done) opts.done(); }
        }, speed);
    }
    $('dialogue').addEventListener('click', () => {
        if (typing) { clearInterval(typing); typing = null; }
    });

    // ---------- Chips ----------
    function renderChips(animate) {
        const s = store.stats;
        $('chip-streak').textContent = s.currentStreak;
        $('chip-best').textContent = s.maxStreak;
        $('chip-day').textContent = '#' + PUZZLE;
        $('chip-guesses').textContent = store.today.guesses.length;
        if (animate) pop($('chip-guesses').parentElement);
    }

    // ---------- Search ----------
    let matches = [];
    let activeIndex = -1;
    function search(q) {
        q = q.trim().toLowerCase();
        if (!q) return [];
        const guessed = new Set(store.today.guesses);
        return CHARACTERS
            .filter((c) => !guessed.has(c.name))
            .map((c) => {
                const lower = c.name.toLowerCase();
                let idx = -1;
                if (lower.startsWith(q)) idx = 0;
                else {
                    let pos = 0;
                    for (const word of lower.split(' ')) {
                        if (word.startsWith(q)) { idx = pos; break; }
                        pos += word.length + 1;
                    }
                }
                return { c, idx };
            })
            .filter((m) => m.idx !== -1)
            .sort((a, b) => a.idx - b.idx || a.c.name.localeCompare(b.c.name));
    }
    function renderOptions() {
        const q = input.value.trim();
        matches = search(q);
        activeIndex = matches.length ? 0 : -1;
        optionsEl.innerHTML = '';
        if (!q) return closeOptions();
        if (!matches.length) {
            const li = document.createElement('li');
            li.className = 'option-empty';
            li.textContent = '* But nobody came.';
            optionsEl.appendChild(li);
        }
        matches.forEach((m, i) => {
            const li = document.createElement('li');
            li.className = 'option';
            li.id = 'opt-' + i;
            li.setAttribute('role', 'option');
            const av = document.createElement('div');
            avatar(av, m.c);
            const label = document.createElement('span');
            const end = m.idx + q.length;
            label.append(m.c.name.slice(0, m.idx));
            const mark = document.createElement('mark');
            mark.textContent = m.c.name.slice(m.idx, end);
            label.append(mark, m.c.name.slice(end));
            const g = document.createElement('span');
            g.className = 'opt-game';
            g.textContent = m.c.game === 'Both' ? 'UT+DR' : m.c.game === 'Undertale' ? 'UT' : 'DR';
            li.append(av, label, g);
            li.addEventListener('mousedown', (e) => { e.preventDefault(); submitGuess(m.c.name); });
            li.addEventListener('mousemove', () => setActive(i));
            optionsEl.appendChild(li);
        });
        optionsEl.hidden = false;
        input.setAttribute('aria-expanded', 'true');
        setActive(activeIndex);
    }
    function setActive(i) {
        activeIndex = i;
        [...optionsEl.querySelectorAll('.option')].forEach((el, idx) => {
            const on = idx === i;
            el.classList.toggle('active', on);
            el.setAttribute('aria-selected', on);
            if (on) { el.scrollIntoView({ block: 'nearest' }); input.setAttribute('aria-activedescendant', el.id); }
        });
    }
    function closeOptions() {
        optionsEl.hidden = true;
        input.setAttribute('aria-expanded', 'false');
        input.removeAttribute('aria-activedescendant');
    }
    input.addEventListener('input', renderOptions);
    input.addEventListener('focus', () => { if (input.value.trim()) renderOptions(); });
    input.addEventListener('blur', closeOptions);
    input.addEventListener('keydown', (e) => {
        const open = !optionsEl.hidden && matches.length;
        if (e.key === 'ArrowDown' && open) { e.preventDefault(); setActive((activeIndex + 1) % matches.length); }
        else if (e.key === 'ArrowUp' && open) { e.preventDefault(); setActive((activeIndex - 1 + matches.length) % matches.length); }
        else if (e.key === 'Enter' || (e.key === 'Tab' && open)) {
            if (open) { e.preventDefault(); submitGuess(matches[Math.max(activeIndex, 0)].c.name); }
            else if (e.key === 'Enter' && input.value.trim()) {
                const s = $('search');
                s.classList.remove('shake'); void s.offsetWidth; s.classList.add('shake');
                Sound.hurt();
            }
        } else if (e.key === 'Escape') closeOptions();
    });

    // ---------- Comparison ----------
    function compareList(a, b) {
        const A = new Set(a), B = new Set(b);
        const same = A.size === B.size && [...A].every((x) => B.has(x));
        if (same) return 'correct';
        return [...A].some((x) => B.has(x)) ? 'partial' : 'incorrect';
    }
    function compare(answerName, guessName) {
        const a = byName(answerName), g = byName(guessName);
        const r = {};
        r.game = a.game === g.game ? 'correct' : (a.game === 'Both' || g.game === 'Both') ? 'partial' : 'incorrect';
        r.debut = a.debut === g.debut ? 'correct' : 'incorrect';
        r.debutArrow = a.debut > g.debut ? 'higher' : a.debut < g.debut ? 'lower' : null;
        r.species = compareList(a.species, g.species);
        r.home = compareList(a.home, g.home);
        r.role = compareList(a.role, g.role);
        r.colour = a.colour === g.colour ? 'correct' : 'incorrect';
        r.fights = compareList(a.fights, g.fights);
        return r;
    }
    const display = (c, key) => key === 'debut' ? DEBUT_LABEL[c.debut] : Array.isArray(c[key]) ? c[key].join(', ') : c[key];

    // ---------- Guessing ----------
    let busy = false;
    function submitGuess(name) {
        if (busy || isOver() || store.today.guesses.includes(name)) return;
        const firstGuess = store.today.guesses.length === 0;
        store.today.guesses.push(name);
        const n = store.today.guesses.length;
        const correct = name === ANSWER;
        const s = store.stats;
        if (firstGuess) s.played++;
        store.history[PUZZLE] = { guesses: n, won: correct };
        if (correct) {
            s.wins++;
            s.currentStreak = s.lastWinDay === PUZZLE - 1 ? s.currentStreak + 1 : 1;
            s.maxStreak = Math.max(s.maxStreak, s.currentStreak);
            s.lastWinDay = PUZZLE;
            s.totalGuesses += n;
            s.bestSolve = s.bestSolve === null ? n : Math.min(s.bestSolve, n);
            s.dist[n] = (s.dist[n] || 0) + 1;
        }
        saveStore();
        input.value = '';
        closeOptions();
        renderChips(true);
        const delay = addRow(name, true);
        if (correct) Sound.select();
        else {
            const r = compare(ANSWER, name);
            const greens = COLUMNS.filter((k) => r[k] === 'correct').length;
            setTimeout(() => (greens >= 4 ? Sound.heal() : Sound.hurt()), delay);
        }
        document.dispatchEvent(new CustomEvent('determindle:guess', { detail: { name, correct, n } }));
        if (correct) {
            busy = true;
            input.disabled = true;
            setTimeout(() => { busy = false; showEnd(true); }, delay + 200);
        } else if (document.dispatchEvent(new CustomEvent('determindle:wrong', { cancelable: true, detail: { name, n } }))) {
            // eggs.js may preventDefault() to say something else instead
            say(wrongLine(n));
        }
    }
    function wrongLine(n) {
        if (n === 1) return '* Not them. But you learned something.';
        if (n === 5) return '* You feel your sins crawling on your back.\n* (Just kidding. Keep going.)';
        if (n === 10) return '* Ten guesses. Stay determined.';
        if (n === 20) return '* ...you\'re really committed to this, huh.';
        const pool = ['* Not quite.', '* Wrong, but closer. Maybe.', '* The colours shift ominously.', '* Somewhere, a dog barks.', '* Not them.'];
        return pool[n % pool.length];
    }

    function addRow(name, animate, opts = {}) {
        $('board').hidden = false;
        $('legend').hidden = false;
        const c = opts.fake || byName(name);
        const result = opts.fake ? {} : compare(ANSWER, name);
        const row = document.createElement('div');
        row.className = 'row';
        if (name === ANSWER) row.classList.add('winner');
        if (opts.fake) row.classList.add('void-row');

        const pc = document.createElement('div');
        pc.className = 'cell-portrait';
        const av = document.createElement('div');
        avatar(av, c);
        const tag = document.createElement('span');
        tag.className = 'tag';
        tag.textContent = c.name;
        pc.append(av, tag);
        row.appendChild(pc);

        const cells = COLUMNS.map((key) => {
            const cell = document.createElement('div');
            cell.className = 'cell is-' + (result[key] || 'none');
            if (!animate) cell.classList.add('no-anim', 'flipped');
            if (key === 'debut' && result.debutArrow) cell.classList.add(result.debutArrow === 'higher' ? 'arrow-up' : 'arrow-down');
            const inner = document.createElement('div');
            inner.className = 'cell-inner';
            const front = document.createElement('div');
            front.className = 'face face-front';
            const back = document.createElement('div');
            back.className = 'face face-back';
            const val = document.createElement('span');
            val.textContent = opts.fake ? '???' : display(c, key);
            back.appendChild(val);
            inner.append(front, back);
            cell.appendChild(inner);
            row.appendChild(cell);
            return cell;
        });
        rowsEl.prepend(row);
        if (!animate) return 0;
        cells.forEach((el, i) => setTimeout(() => el.classList.add('flipped'), 60 + i * FLIP_STAGGER));
        return 60 + (cells.length - 1) * FLIP_STAGGER + FLIP_TIME;
    }

    // ---------- End states ----------
    function showEnd(fresh) {
        $('play-card').hidden = true;
        $('mercy-btn').disabled = true;
        const c = byName(ANSWER);
        const n = store.today.guesses.length;
        avatar($('win-avatar'), c);
        $('win-avatar').classList.add('avatar-big');
        $('win-name').textContent = ANSWER;
        if (store.today.gaveUp) {
            $('win-title').textContent = '* You spared yourself.';
            $('win-meta').textContent = `Gave up after ${plural(n, 'guess')}. The streak fades away.`;
        } else {
            $('win-title').textContent = '* YOU WON!';
            $('win-meta').textContent = `Solved in ${plural(n, 'guess')} · LV ${store.stats.currentStreak}`;
        }
        $('win-card').hidden = false;
        renderChips();
        const quip = QUIPS[ANSWER];
        if (fresh) {
            if (!store.today.gaveUp) Sound.win();
            say(store.today.gaveUp
                ? `* It was ${ANSWER}.\n* Tomorrow is another chance.`
                : `* You got it! It was ${ANSWER}.\n${quip || '* You are filled with DETERMINATION.'}`,
                { voice: ANSWER === 'Sans' ? 'sans' : ANSWER === 'Papyrus' ? 'papyrus' : 'default' });
            pop($('chip-streak').parentElement);
            setTimeout(openStats, 1600);
        } else {
            say(store.today.gaveUp ? `* It was ${ANSWER}. Come back tomorrow.` : `* You already found ${ANSWER} today.\n* Come back tomorrow for more.`);
        }
    }

    // ---------- Mercy (give up) ----------
    $('mercy-btn').addEventListener('click', () => { if (!isOver()) $('mercy-modal').showModal(); });
    $('mercy-no').addEventListener('click', () => $('mercy-modal').close());
    $('mercy-yes').addEventListener('click', () => {
        $('mercy-modal').close();
        if (isOver()) return;
        if (!store.today.guesses.length) store.stats.played++;
        store.today.gaveUp = true;
        store.stats.currentStreak = 0;
        store.history[PUZZLE] = { guesses: store.today.guesses.length, won: false };
        saveStore();
        input.disabled = true;
        showEnd(true);
    });

    // ---------- Stats ----------
    const BUCKETS = [[1, 1], [2, 2], [3, 3], [4, 4], [5, 5], [6, 7], [8, 10], [11, 15], [16, Infinity]];
    const bucketLabel = ([a, b]) => (a === b ? String(a) : b === Infinity ? a + '+' : `${a}-${b}`);
    function renderStats() {
        const s = store.stats;
        $('st-played').textContent = s.played;
        $('st-winpct').textContent = s.played ? Math.round((s.wins / s.played) * 100) : 0;
        $('st-streak').textContent = s.currentStreak;
        $('st-max').textContent = s.maxStreak;
        $('st-avg').textContent = s.wins ? (s.totalGuesses / s.wins).toFixed(1) : '-';
        $('st-bestsolve').textContent = s.bestSolve ? plural(s.bestSolve, 'guess') : '-';
        const cal = $('st-calendar');
        cal.innerHTML = '';
        for (let d = PUZZLE - 13; d <= PUZZLE; d++) {
            const h = store.history[d];
            const el = document.createElement('div');
            el.className = 'cal-day';
            if (h && h.won) { el.classList.add('won'); el.textContent = h.guesses; }
            else if (h) el.classList.add('started');
            if (d === PUZZLE) el.classList.add('today');
            el.title = d < 1 ? 'before Determindle existed' : `#${d}: ` + (h ? (h.won ? `solved in ${plural(h.guesses, 'guess')}` : 'not solved') : 'not played');
            cal.appendChild(el);
        }
        const counts = BUCKETS.map(([a, b]) => Object.entries(s.dist).reduce((sum, [k, v]) => (k >= a && k <= b ? sum + v : sum), 0));
        const max = Math.max(1, ...counts);
        const todayN = isSolved() ? store.today.guesses.length : null;
        const dist = $('st-dist');
        dist.innerHTML = '';
        BUCKETS.forEach((bk, i) => {
            const row = document.createElement('div');
            row.className = 'dist-row';
            const key = document.createElement('span');
            key.className = 'dist-key';
            key.textContent = bucketLabel(bk);
            const bar = document.createElement('div');
            bar.className = 'dist-bar';
            if (todayN !== null && todayN >= bk[0] && todayN <= bk[1]) bar.classList.add('hl');
            bar.style.width = Math.max(8, (counts[i] / max) * 100) + '%';
            bar.textContent = counts[i];
            row.append(key, bar);
            dist.appendChild(row);
        });
    }
    function openStats() { renderStats(); if (!$('stats-modal').open) $('stats-modal').showModal(); }
    document.querySelectorAll('dialog').forEach((d) => d.addEventListener('click', (e) => { if (e.target === d) d.close(); }));
    $('stats-btn').addEventListener('click', openStats);
    $('help-btn').addEventListener('click', () => $('help-modal').showModal());
    function renderSoundBtn() {
        const b = $('sound-btn');
        b.textContent = Sound.on ? '🔊' : '🔇';
        b.classList.toggle('off', !Sound.on);
        b.setAttribute('aria-pressed', String(Sound.on));
    }
    $('sound-btn').addEventListener('click', () => {
        const on = Sound.toggle();
        renderSoundBtn();
        toast(on ? '* Sound ON.' : '* Sound OFF.');
    });
    renderSoundBtn();
    document.querySelectorAll('.bm-btn, .choice').forEach((b) => b.addEventListener('mouseenter', () => Sound.move()));
    ['help-btn', 'stats-btn'].forEach((id) => $(id).addEventListener('click', () => Sound.select()));

    // ---------- Share ----------
    function shareText() {
        const emoji = { correct: '🟩', partial: '🟨', incorrect: '🟥' };
        const lines = store.today.guesses.map((g) => {
            const r = compare(ANSWER, g);
            return COLUMNS.map((k) => {
                if (k === 'debut' && r.debutArrow) return r.debutArrow === 'higher' ? '🔼' : '🔽';
                return emoji[r[k]] || '⬛';
            }).join('');
        });
        const MAX = 8;
        const shown = lines.length > MAX ? [...lines.slice(0, MAX - 1), `...+${lines.length - (MAX - 1)} more`] : lines;
        const n = store.today.guesses.length;
        const head = store.today.gaveUp
            ? `Determindle #${PUZZLE}: I spared myself after ${plural(n, 'guess')} 🏳️`
            : `Determindle #${PUZZLE}: ❤️ found in ${plural(n, 'guess')} · LV ${store.stats.currentStreak}`;
        return [head, '', ...shown, '', location.origin + location.pathname].join('\n');
    }
    async function share() {
        if (!isOver()) { toast('* Finish today\'s puzzle first.'); return; }
        const text = shareText();
        try {
            if (navigator.share && matchMedia('(pointer: coarse)').matches) { await navigator.share({ text }); return; }
            await navigator.clipboard.writeText(text);
            toast('* Result copied to clipboard!');
        } catch { toast('* Could not copy. Try again.'); }
    }
    $('share-btn').addEventListener('click', share);

    // ---------- Countdown ----------
    function tick() {
        const now = new Date();
        const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
        const diff = next - now;
        if (diff <= 1000) setTimeout(() => location.reload(), 1500);
        const str = [Math.floor(diff / 3.6e6), Math.floor((diff % 3.6e6) / 6e4), Math.floor((diff % 6e4) / 1000)]
            .map((x) => String(x).padStart(2, '0')).join(':');
        $('countdown').textContent = str;
        $('countdown-modal').textContent = str;
    }
    tick();
    setInterval(tick, 1000);

    // ---------- Public hooks for eggs.js ----------
    window.Determindle = {
        PUZZLE, ANSWER, store, saveStore, say, toast, addRow, isOver,
        input, closeOptions, byName
    };

    // ---------- Boot ----------
    store.today.guesses.forEach((g) => addRow(g, false));
    renderChips();
    if (isOver()) { input.disabled = true; showEnd(false); }
    else {
        const n = store.today.guesses.length;
        say(n
            ? `* Welcome back.\n* ${plural(n, 'guess')} so far. Stay determined.`
            : ['* A new day. Someone from the Underground', '  or the Dark World is hiding.', '* Type a name to guess who.']);
        if (!store.seen.help && store.stats.played === 0) {
            store.seen.help = true;
            saveStore();
            setTimeout(() => { if (!document.querySelector('dialog[open]')) $('help-modal').showModal(); }, 2600);
        }
    }
})();
