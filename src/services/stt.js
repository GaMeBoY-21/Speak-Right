export const stt = {
    recognition: null,
    isSupported: 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window,

    init: () => {
        if (!stt.isSupported) return null;
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        stt.recognition = new SpeechRecognition();
        stt.recognition.continuous = false;
        stt.recognition.interimResults = false;
        stt.recognition.lang = 'en-US';
        return stt.recognition;
    },

    start: (onResult, onError) => {
        if (!stt.recognition) stt.init();
        if (!stt.recognition) return;

        stt.recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            onResult(transcript);
        };

        stt.recognition.onerror = (event) => {
            onError(event.error);
        };

        stt.recognition.start();
    },

    stop: () => {
        if (stt.recognition) stt.recognition.stop();
    }
};
