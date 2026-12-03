/* Tiny original square-wave blips made with WebAudio. No audio files. */
const Sound = (() => {
    const KEY = 'determindle:sound';
    let on = localStorage.getItem(KEY) !== 'off';
    let ctx = null;

    function ensure() {
        if (!ctx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return null;
            ctx = new AC();
        }
        if (ctx.state === 'suspended') ctx.resume();
        return ctx;
    }
    // Audio only starts after the first user gesture (browser rule)
    let unlocked = false;
    ['pointerdown', 'keydown'].forEach((e) => window.addEventListener(e, () => { unlocked = true; }, { once: true }));

    function tone(freq, dur, type = 'square', vol = 0.04) {
        if (!on || !unlocked) return;
        const c = ensure();
        if (!c) return;
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = type;
        o.frequency.value = freq;
        g.gain.value = vol;
        g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
        o.connect(g).connect(c.destination);
        o.start();
        o.stop(c.currentTime + dur);
    }

    return {
        get on() { return on; },
        toggle() { on = !on; localStorage.setItem(KEY, on ? 'on' : 'off'); return on; },
        blip(voice = 'default') {
            const f = { default: 520, gaster: 140, loud: 880 }[voice] || 520;
            tone(f + Math.random() * 30, 0.04);
        },
        select() { tone(660, 0.06); setTimeout(() => tone(990, 0.08), 60); },
        hurt() { tone(160, 0.15, 'sawtooth', 0.05); },
        win() { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, 0.12), i * 110)); }
    };
})();
