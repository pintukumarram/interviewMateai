let synth = window.speechSynthesis;

export const speak = (text) => {
    return new Promise((resolve) => {

        synth.cancel();

        const utterance = new SpeechSynthesisUtterance(text);

        utterance.rate = 1;

        utterance.pitch = 1;

        utterance.volume = 1;

        const voices = synth.getVoices();

        const englishVoice =
            voices.find(v => v.lang === "en-US") ||
            voices.find(v => v.lang.startsWith("en"));

        if (englishVoice) {
            utterance.voice = englishVoice;
        }

        utterance.onend = () => {
            resolve();
        };

        synth.speak(utterance);

    });
};