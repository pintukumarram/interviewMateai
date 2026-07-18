let recognition = null;

let silenceTimer = null;

export function startListening(onResult, onFinal) {

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!SpeechRecognition) {

        alert("Speech Recognition not supported.");

        return;
    }

    recognition = new SpeechRecognition();

    recognition.lang = "en-US";

    recognition.continuous = true;

    recognition.interimResults = true;

    let transcript = "";

    recognition.onstart = () => {

        console.log("🎤 Listening...");

    };

    recognition.onresult = (event) => {

        transcript = "";

        for (let i = 0; i < event.results.length; i++) {

            transcript += event.results[i][0].transcript + " ";

        }

        transcript = transcript.trim();

        onResult(transcript);

        clearTimeout(silenceTimer);

        silenceTimer = setTimeout(() => {

            recognition.stop();

        }, 3000);

    };

    recognition.onend = () => {

        console.log("🎤 Stopped");

        onFinal(transcript);

    };

    recognition.onerror = (event) => {

        console.log(event.error);

    };

    recognition.start();

}

export function stopListening() {

    if (recognition) {

        recognition.stop();

    }

}