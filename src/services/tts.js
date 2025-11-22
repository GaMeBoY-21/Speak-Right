export const tts = {
    synth: window.speechSynthesis,

    getVoices: () => {
        return new Promise((resolve) => {
            let voices = window.speechSynthesis.getVoices();
            if (voices.length > 0) {
                resolve(voices);
                return;
            }
            window.speechSynthesis.onvoiceschanged = () => {
                voices = window.speechSynthesis.getVoices();
                resolve(voices);
            };
        });
    },

    speak: (text, { voice, pitch = 1, rate = 1, volume = 1, onEnd, onStart }) => {
        // Cancel any current speaking
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        if (voice) utterance.voice = voice;
        utterance.pitch = pitch;
        utterance.rate = rate;
        utterance.volume = volume;

        if (onStart) utterance.onstart = onStart;
        if (onEnd) utterance.onend = onEnd;

        window.speechSynthesis.speak(utterance);
    },

    cancel: () => {
        window.speechSynthesis.cancel();
    },

    pause: () => {
        window.speechSynthesis.pause();
    },

    resume: () => {
        window.speechSynthesis.resume();
    }
};
