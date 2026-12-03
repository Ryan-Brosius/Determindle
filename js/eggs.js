/* ==========================================================================
   Secrets. Hidden, harmless, never in the way of the daily puzzle.
   (Spoilers for anyone reading the source: hi. Keep it between us.)
   ========================================================================== */
(() => {
    'use strict';
    const D = window.Determindle;
    if (!D) return;
    const $ = (id) => document.getElementById(id);
    const HANDS = ['☜', '☞', '☝', '☟', '✌', '✋'].map((h) => h + '︎'); // text (not emoji) style
    const seen = (k) => { const s = !!D.store.seen[k]; D.store.seen[k] = true; D.saveStore(); return s; };

    // ---------- The void (W. D. Gaster) ----------
    const voidEl = $('void');
    let voidTimer = null;
    function openVoid(lines, { autoClose = 0 } = {}) {
        $('void-hands').textContent = Array.from({ length: 5 }, () => HANDS[Math.floor(Math.random() * HANDS.length)]).join('');
        const txt = $('void-text');
        txt.textContent = '';
        voidEl.hidden = false;
        Sound.gaster();
        const text = lines.join('\n');
        let i = 0;
        clearInterval(voidTimer);
        voidTimer = setInterval(() => {
            txt.textContent = text.slice(0, ++i);
            if (/[A-Z0-9]/i.test(text[i - 1])) Sound.blip('gaster');
            if (i >= text.length) clearInterval(voidTimer);
        }, 70);
        if (autoClose) setTimeout(closeVoid, autoClose);
    }
    function closeVoid() { clearInterval(voidTimer); voidEl.hidden = true; D.input.focus(); }
    voidEl.addEventListener('click', closeVoid);
    document.addEventListener('keydown', (e) => { if (!voidEl.hidden && e.key === 'Escape') closeVoid(); });

    function gaster() {
        D.input.value = '';
        D.closeOptions();
        const s = $('search');
        s.classList.add('glitch');
        setTimeout(() => {
            s.classList.remove('glitch');
            const again = seen('gaster');
            openVoid(again
                ? ['ENTRY NUMBER 17', '', '* (The page is still blank.)', '* (It seems happy you came back.)', '', '[click to leave]']
                : ['ENTRY NUMBER 17', '', '* (The entry is missing.)', '* (Someone erased it very carefully.)', '* (They forgot to erase the number.)', '', '[click to leave]']);
        }, 700);
    }

    // Rare glitch on page load: roughly 1 visit in 66
    if (Math.random() < 1 / 66 && !D.isOver()) {
        setTimeout(() => {
            document.body.classList.add('flicker');
            const tag = $('chip-day');
            const real = tag.textContent;
            tag.textContent = '#17';
            setTimeout(() => {
                document.body.classList.remove('flicker');
                tag.textContent = real;
                openVoid(['☜︎☟︎☝︎☞︎ ✋︎☜︎☟︎', '', '* (You saw something you weren\'t supposed to.)', '* (It was nothing. Carry on.)'], { autoClose: 5200 });
            }, 900);
        }, 3500);
    }

    // ---------- Typed secrets in the search box ----------
    const typed = {
        'gaster': gaster,
        'wdgaster': gaster,
        'entry17': gaster,
        'entrynumber17': gaster,
        'bigshot': () => { flashLogo('[[BIG SHOT]]', '#ff79c6'); D.toast('* NOW\'S YOUR CHANCE TO BE A [[BIG SHOT]]!!'); },
        'pipis': () => D.toast('* (You got a Pipis.) (It does nothing.) (Yet.)'),
        'neo': () => { flashLogo('THE POWER OF NEO', '#ffef00'); D.toast('* THE POWER OF NEO surges through your keyboard.'); },
        'toby': runPup,
        'dog': runPup,
        'determination': () => D.toast('* You are filled with DETERMINATION. (+0 guesses)'),
        'dess': () => D.toast('* ...who?'),
        'mike': () => D.toast('* Mike is behind the camera. Mike is always behind the camera.'),
        'hoi': () => D.toast("* hOI!!! i'm tEMMIE!!! (not today's answer tho)")
    };
    D.input.addEventListener('input', () => {
        const key = D.input.value.toLowerCase().replace(/[^a-z0-9]/g, '');
        const fn = typed[key];
        if (typeof fn === 'function' && !D.byName(D.input.value.trim())) {
            // Only fire when the text isn't the start of a real name the player is typing
            const prefixOfReal = CHARACTERS.some((c) => c.name.toLowerCase().replace(/[^a-z0-9]/g, '').startsWith(key) && c.name.toLowerCase().replace(/[^a-z0-9]/g, '') !== key);
            if (!prefixOfReal || key === 'gaster') { fn(); if (key !== 'gaster' && key !== 'wdgaster') D.input.select(); }
        }
    });

    // ---------- Reactions to specific wrong guesses ----------
    const WRONG = {
        'Spamton': '* HEY EVERY [[Body]]! IT\'S ME, [[Not The Answer]]!\n* DON\'T WORRY, THE NEXT GUESS IS A [[Hot Deal]].',
        'Lancer': '* Ho ho ho! Lancer is NOT the answer.\n* That makes this the bad guess.',
        'Ralsei': '* Ralsei isn\'t the answer...\n* ...but he believes in you anyway.',
        'Jevil': '* CHAOS, CHAOS! WRONG, WRONG!',
        'Sans': '* nope. but don\'t be too bone-tired, kid.',
        'Papyrus': '* NYEH HEH HEH! WRONG, BUT WITH GREAT ENTHUSIASM!',
        'Susie': '* Susie is not the answer. Susie does not care.',
        'Annoying Dog': '* The dog was not the answer.\n* The dog does not care either.',
        'Queen': '* Wrong, But Please Enjoy This Complimentary Glass Of Water.',
        'Tenna': '* WRONG ANSWER! (the studio audience boos politely)',
        'Kris': '* ...\n* (Kris is not the answer. Probably.)',
        'Flowey': '* Golly, you\'re bad at this! Wait, I\'m not the answer either.',
        'Starwalker': '* The Original Starwalker is not the answer.\n* It is mildly annoyed.'
    };
    document.addEventListener('determindle:wrong', (e) => {
        const line = WRONG[e.detail.name];
        if (line) {
            e.preventDefault();
            const n = e.detail.name;
            D.say(line, { voice: n === 'Sans' ? 'sans' : n === 'Papyrus' ? 'papyrus' : 'default' });
        }
    });

    // ---------- Logo: Lancer takeover after 5 clicks ----------
    const logo = $('logo');
    let clicks = 0, clickTimer;
    logo.addEventListener('click', () => {
        clicks++;
        clearTimeout(clickTimer);
        clickTimer = setTimeout(() => { clicks = 0; }, 1200);
        if (clicks >= 5) {
            clicks = 0;
            flashLogo('LANCERDLE', '#3f7fff', 3500);
            D.say('* Hey, it\'s me, Lancer! I\'m the logo now!\n* (He will leave when he gets bored.)');
        }
    });
    function flashLogo(text, colour, ms = 2600) {
        const html = logo.innerHTML;
        logo.textContent = text;
        logo.style.color = colour;
        logo.style.fontSize = text.length > 12 ? 'clamp(20px, 5vw, 40px)' : '';
        setTimeout(() => { logo.innerHTML = html; logo.style.color = ''; logo.style.fontSize = ''; }, ms);
    }

    // ---------- Original tiny pixel pup ----------
    function runPup() {
        if (document.querySelector('.pup')) return;
        const pup = document.createElement('div');
        pup.className = 'pup';
        pup.innerHTML = `<svg viewBox="0 0 16 12" width="48" height="36" shape-rendering="crispEdges">
            <path fill="#fff" stroke="#000" stroke-width=".3" d="M2 4h8V3h1V2h3v1h1v3h-1v1h-2v4h-2V9H6v2H4V9H3V7H2V6H1V5h1z"/>
            <rect x="12" y="3" width="1" height="1" fill="#000"/></svg>`;
        document.body.appendChild(pup);
        D.toast('* (A small white dog runs past. It ignores you.)');
        setTimeout(() => pup.remove(), 4200);
    }

    // ---------- "You can't actually choose" ----------
    const chooseModal = $('choose-modal');
    const msg = $('choose-msg');
    let tries = 0;
    $('choose-btn').addEventListener('click', () => {
        msg.textContent = '';
        chooseModal.querySelectorAll('.choice').forEach((b) => b.classList.remove('picked'));
        chooseModal.showModal();
    });
    chooseModal.querySelectorAll('.choice').forEach((btn) => {
        btn.addEventListener('click', () => {
            tries++;
            chooseModal.querySelectorAll('.choice').forEach((b) => b.classList.remove('picked'));
            const normal = chooseModal.querySelector('[data-d="NORMAL"]');
            normal.classList.add('picked');
            Sound.select();
            if (btn.dataset.d === 'NORMAL') msg.textContent = '* Wow. You chose NORMAL. What a choice.';
            else if (tries < 3) msg.textContent = `* You picked ${btn.dataset.d}.\n* The heart moved to NORMAL anyway.`;
            else msg.textContent = '* You can\'t actually choose.\n* (It was always NORMAL.)';
            setTimeout(() => { if (chooseModal.open && tries >= 3) chooseModal.close(); }, 2600);
        });
    });

    // ---------- Konami code ----------
    const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let k = 0;
    document.addEventListener('keydown', (e) => {
        k = e.key === KONAMI[k] ? k + 1 : (e.key === KONAMI[0] ? 1 : 0);
        if (k === KONAMI.length) {
            k = 0;
            D.say('* You feel like you\'re going to have a good time.\n* (No cheats here. Just vibes.)');
        }
    });

    // Console greeting for curious devs
    console.log('%c* You opened the console.\n* You are filled with CURIOSITY.\n* (Try typing a certain number-17 scientist into the search box.)',
        'font-family:monospace;font-size:14px;color:#fff;background:#000;padding:8px;border:3px solid #fff');
})();
