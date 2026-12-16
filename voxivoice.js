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
    }

};
