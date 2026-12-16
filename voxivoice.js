// VoxiVoice Sound Engine v0.1
// Author: M. Sordam

const VoxiVoice = {

    audioContext: null,

    async makeSound(frequency = 220, duration = 0.5) {

        if (!this.audioContext) {
            this.audioContext = new (
                window.AudioContext ||
                window.webkitAudioContext
            )();
        }

        await this.audioContext.resume();

        const oscillator =
            this.audioContext.createOscillator();

        const volume =
            this.audioContext.createGain();

        oscillator.type = "sine";
        oscillator.frequency.value = frequency;

        volume.gain.setValueAtTime(
            0.0001,
            this.audioContext.currentTime
        );

        volume.gain.exponentialRampToValueAtTime(
            0.15,
            this.audioContext.currentTime + 0.05
        );

        volume.gain.exponentialRampToValueAtTime(
            0.0001,
            this.audioContext.currentTime + duration
        );

        oscillator.connect(volume);
        volume.connect(this.audioContext.destination);

        oscillator.start();
        oscillator.stop(
            this.audioContext.currentTime + duration
        );
    },

    // VoxiVoice First Vowel Experiment v0.2
    // Author: M. Sordam

    async makeVowel() {

        if (!this.audioContext) {
            this.audioContext = new (
                window.AudioContext ||
                window.webkitAudioContext
            )();
        }

        await this.audioContext.resume();

        const ctx = this.audioContext;
        const now = ctx.currentTime;
        const duration = 0.8;

        const oscillator = ctx.createOscillator();
        oscillator.type = "sawtooth";
        oscillator.frequency.value = 130;

        const filter1 = ctx.createBiquadFilter();
        filter1.type = "bandpass";
        filter1.frequency.value = 800;
        filter1.Q.value = 5;

        const filter2 = ctx.createBiquadFilter();
        filter2.type = "bandpass";
        filter2.frequency.value = 1200;
        filter2.Q.value = 5;

        const gain = ctx.createGain();

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.12, now + 0.08);
        gain.gain.setValueAtTime(0.12, now + duration - 0.12);
        gain.gain.exponentialRampToValueAtTime(
            0.0001,
            now + duration
        );

        oscillator.connect(filter1);
        filter1.connect(filter2);
        filter2.connect(gain);
        gain.connect(ctx.destination);

        oscillator.start(now);
        oscillator.stop(now + duration);
        },

        // VoxiVoice Vowel Generator v0.3
    // Author: M. Sordam

    async makeVowelSound(vowel = "A") {

        if (!this.audioContext) {
            this.audioContext = new (
                window.AudioContext ||
                window.webkitAudioContext
            )();
        }

        await this.audioContext.resume();

        const ctx = this.audioContext;
        const now = ctx.currentTime;
        const duration = 0.8;

        const vowels = {
            A: [800, 1200],
            E: [500, 1800], I: [270, 2300], U: [300, 870],
            O: [400, 800]
        };

        const savedVowels = JSON.parse(
            localStorage.getItem("voxiVowels") || "{}"
        );
        Object.assign(vowels, savedVowels);
        
        const selected = vowels[String(vowel).toUpperCase()];

        if (!selected) {
            console.warn("Unknown vowel:", vowel);
               return;
        }

        const oscillator = ctx.createOscillator();
        oscillator.type = "sawtooth";
        oscillator.frequency.value = 130;

        const master = ctx.createGain();

        master.gain.setValueAtTime(0.0001, now);
        master.gain.exponentialRampToValueAtTime(
            0.10, now + 0.08
        );
        master.gain.setValueAtTime(
            0.10, now + duration - 0.12
        );
        master.gain.exponentialRampToValueAtTime(
            0.0001, now + duration
        );

        selected.forEach(function(frequency) {

            const filter = ctx.createBiquadFilter();
            filter.type = "bandpass";
            filter.frequency.value = frequency;
            filter.Q.value = 4;

            const branch = ctx.createGain();
            branch.gain.value = 0.5;

            oscillator.connect(filter);
            filter.connect(branch);
            branch.connect(master);

        });

        master.connect(ctx.destination);

        
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        master.connect(analyser);

        const samples = new Uint8Array(analyser.fftSize);
        let waveRunning = true;

        function followSound() {
            if (!waveRunning) return;
            analyser.getByteTimeDomainData(samples);
            let sum = 0;
            for (let i = 0; i < samples.length; i++) {
                const v = (samples[i] - 128) / 128;
                sum += v * v;
            }
            const rms = Math.sqrt(sum / samples.length);
            voxiWaveLevel = Math.min(0.95, 0.15 + rms * 25);
            requestAnimationFrame(followSound);
        }
        followSound();

        oscillator.onended = function () {
            waveRunning = false;
            voxiWaveLevel = 0.15;
        };

        oscillator.start(now);
        oscillator.stop(now + duration);
    },
        tuneVowel: function (vowel, action) {
        const key = String(vowel).toUpperCase();
        const defaults = {
            A: [800, 1200], E: [500, 1800], I: [270, 2300],
            O: [400, 800], U: [300, 870]
        };
        if (!defaults[key]) return "I only know the vowels A, E, I, O and U.";

        const saved = JSON.parse(localStorage.getItem("voxiVowels") || "{}");
        const current = saved[key] || defaults[key];
        let f1 = current[0];
        let f2 = current[1];

        if (action === "brighter") f2 = f2 * 1.08;
        else if (action === "darker") f2 = f2 / 1.08;
        else if (action === "more open") f1 = f1 * 1.08;
        else if (action === "more closed") f1 = f1 / 1.08;
        else if (action === "reset") { f1 = defaults[key][0]; f2 = defaults[key][1]; }
        else if (action !== "show") return "I don't know how to make a vowel " + action + ".";

        f1 = Math.round(Math.max(200, Math.min(1000, f1)));
        f2 = Math.round(Math.max(600, Math.min(3000, f2)));

        if (action === "reset") {
            delete saved[key];
            localStorage.setItem("voxiVowels", JSON.stringify(saved));
        } else if (action !== "show") {
            saved[key] = [f1, f2];
            localStorage.setItem("voxiVowels", JSON.stringify(saved));
        }

        this.makeVowelSound(key);
        return "Vowel " + key + ": F1 " + f1 + " Hz, F2 " + f2 + " Hz.";
    },
        practice: null,

    practiceVowel: async function (vowel) {
        const key = String(vowel).toUpperCase();
        const defaults = {
            A: [800, 1200], E: [500, 1800], I: [270, 2300],
            O: [400, 800], U: [300, 870]
        };
        if (!defaults[key]) return "I only know the vowels A, E, I, O and U.";

        const clamp = function (v, lo, hi) { return Math.max(lo, Math.min(hi, v)); };
        const original = localStorage.getItem("voxiVowels");
        const saved = JSON.parse(original || "{}");
        const current = saved[key] || defaults[key];
        const rounds = parseInt(localStorage.getItem("voxiPracticeRounds" + key) || "0", 10);
        const step = Math.max(0.03, 0.15 - rounds * 0.01);
        const jitter = function () { return 1 + (Math.random() * 2 - 1) * step; };

        const candidate = [
            Math.round(clamp(current[0] * jitter(), 200, 1000)),
            Math.round(clamp(current[1] * jitter(), 600, 3000))
        ];
        const candidateFirst = Math.random() < 0.5;
        const pair = candidateFirst ? [candidate, current] : [current, candidate];
        this.practice = { key: key, candidate: candidate, candidateFirst: candidateFirst };

        for (let i = 0; i < 2; i++) {
            const trial = JSON.parse(original || "{}");
            trial[key] = pair[i];
            localStorage.setItem("voxiVowels", JSON.stringify(trial));
            await this.makeVowelSound(key);
            if (original === null) localStorage.removeItem("voxiVowels");
            else localStorage.setItem("voxiVowels", original);
            await new Promise(function (resolve) { setTimeout(resolve, 1100); });
        }
        return "Which sounds more like the vowel " + key + ", the first or the second?";
    },

    answerPractice: function (choice) {
        if (!this.practice) return "There is no vowel practice going on.";
        const answer = String(choice).toLowerCase();
        let picked;
        if (answer === "first" || answer === "1") picked = 0;
        else if (answer === "second" || answer === "2") picked = 1;
        else return "Please say first or second.";

        const p = this.practice;
        const candidateIndex = p.candidateFirst ? 0 : 1;
        const key = p.key;
        const rounds = parseInt(localStorage.getItem("voxiPracticeRounds" + key) || "0", 10) + 1;
        localStorage.setItem("voxiPracticeRounds" + key, String(rounds));
        this.practice = null;

        if (picked === candidateIndex) {
            const saved = JSON.parse(localStorage.getItem("voxiVowels") || "{}");
            saved[key] = p.candidate;
            localStorage.setItem("voxiVowels", JSON.stringify(saved));
            return "Okay, I learned a new " + key + ": F1 " + p.candidate[0] + " Hz, F2 " + p.candidate[1] + " Hz. Practice rounds: " + rounds + ".";
        }
        return "Okay, I keep my current " + key + ". Practice rounds: " + rounds + ".";
    }

};
