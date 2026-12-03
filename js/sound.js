/* ==========================================================================
   Sound. OFF by default (the speaker button turns it on; the choice is saved).
   Two layers:
   1. Optional sound files listed in SFX_FILES (put the files in /sfx and add
      their names here). Any key left empty falls back to layer 2.
   2. Built-in synthesized blips (WebAudio square waves), always available.
   Keep volumes low. Short sound effects only, never music tracks.
   ========================================================================== */
const SFX_FILES = {
    text: '',        // e.g. 'sfx/text.wav': default dialogue blip
    textSans: '',    // e.g. 'sfx/text-sans.wav'
    textPapyrus: '', // e.g. 'sfx/text-papyrus.wav'
    move: '',        // menu cursor move
    select: '',      // menu confirm / guess submitted
    hurt: '',        // wrong guess
    heal: '',        // close guess (4+ green)
    save: '',        // win
    gaster: ''       // the void
};

const Sound = (() => {
    const KEY = 'determindle:sound';
    let on = localStorage.getItem(KEY) === 'on';   // default OFF
    let ctx = null;
    const VOLUME = 0.35;   // master volume for file sounds
    const cache = {};

    function ensure() {
        if (!ctx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return null;
            ctx = new AC();
        }
        if (ctx.state === 'suspended') ctx.resume();
        return ctx;
    }

    function playFile(key, vol = 1) {
        const src = SFX_FILES[key];
        if (!src) return false;
        let a = cache[key];
        if (!a) { a = cache[key] = new Audio(src); a.preload = 'auto'; }
        const node = a.paused ? a : a.cloneNode();
        node.volume = Math.min(1, VOLUME * vol);
        node.play().catch(() => {});
        return true;
    }

    function tone(freq, dur, type = 'square', vol = 0.035, slideTo = null) {
        const c = ensure();
        if (!c) return;
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = type;
        o.frequency.setValueAtTime(freq, c.currentTime);
        if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, c.currentTime + dur);
        g.gain.setValueAtTime(vol, c.currentTime);
        g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
        o.connect(g).connect(c.destination);
        o.start();
        o.stop(c.currentTime + dur);
    }
    function noise(dur, vol = 0.03) {
        const c = ensure();
        if (!c) return;
        const buf = c.createBuffer(1, c.sampleRate * dur, c.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
        const s = c.createBufferSource();
        const g = c.createGain();
        g.gain.value = vol;
        s.buffer = buf;
        s.connect(g).connect(c.destination);
        s.start();
    }

    const SYNTH = {
        text: () => tone(560 + Math.random() * 20, 0.035),
        textSans: () => tone(300, 0.04, 'square', 0.03),
        textPapyrus: () => tone(760, 0.035, 'square', 0.03),
        move: () => tone(880, 0.03, 'square', 0.025),
        select: () => { tone(660, 0.05); setTimeout(() => tone(990, 0.07), 50); },
        hurt: () => { tone(220, 0.12, 'square', 0.04, 90); noise(0.08, 0.02); },
        heal: () => [523, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, 0.08, 'triangle', 0.05), i * 60)),
        save: () => [523, 659, 784, 1047, 1319].forEach((f, i) => setTimeout(() => tone(f, 0.14, 'triangle', 0.05), i * 90)),
        gaster: () => { tone(110, 0.6, 'sine', 0.05, 70); noise(0.5, 0.015); }
    };

    function play(key, vol) {
        if (!on) return;
        if (!playFile(key, vol)) SYNTH[key] && SYNTH[key]();
    }

    return {
        get on() { return on; },
        toggle() { on = !on; localStorage.setItem(KEY, on ? 'on' : 'off'); if (on) { ensure(); play('select'); } return on; },
        blip(voice = 'default') {
            const key = voice === 'sans' ? 'textSans' : voice === 'papyrus' ? 'textPapyrus' : voice === 'gaster' ? 'gaster' : 'text';
            if (key === 'gaster') { if (on) tone(140 + Math.random() * 20, 0.05, 'sine', 0.04); return; }
            play(key, 0.6);
        },
        move: () => play('move', 0.5),
        select: () => play('select'),
        hurt: () => play('hurt'),
        heal: () => play('heal'),
        win: () => play('save'),
        gaster: () => play('gaster')
    };
})();
