import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import InputSection from './components/InputSection';
import Controls from './components/Controls';
import DisplaySection from './components/DisplaySection';
import Recorder from './components/Recorder';
import { tts } from './services/tts';
import { phonetics } from './services/phonetics';
import { stt } from './services/stt';

function App() {
  // State
  const [text, setText] = useState('');
  const [voices, setVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState(null);
  const [pitch, setPitch] = useState(1);
  const [rate, setRate] = useState(1);
  const [volume, setVolume] = useState(1);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const [phoneticData, setPhoneticData] = useState(null);
  const [loadingPhonetics, setLoadingPhonetics] = useState(false);

  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [accuracy, setAccuracy] = useState(null);

  // Initialize Voices
  useEffect(() => {
    tts.getVoices().then(availableVoices => {
      setVoices(availableVoices);
      // Default to a female English voice if available, or just the first one
      const defaultVoice = availableVoices.find(v => v.lang.includes('en') && v.name.includes('Female'))
        || availableVoices.find(v => v.lang.includes('en'))
        || availableVoices[0];
      setSelectedVoice(defaultVoice);
    });
  }, []);

  // Handlers
  const handleSpeak = async () => {
    if (!text.trim()) return;

    // 1. Speak
    tts.speak(text, {
      voice: selectedVoice,
      pitch,
      rate,
      volume,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false)
    });

    // 2. Fetch Phonetics (only for the first word or the whole text if it's short)
    // For simplicity in this prototype, we'll lookup the first word or the text if it's a single word.
    const words = text.trim().split(/\s+/);
    const wordToLookup = words.length === 1 ? words[0] : null;

    if (wordToLookup) {
      setLoadingPhonetics(true);
      const data = await phonetics.lookup(wordToLookup);
      setPhoneticData(data);
      setLoadingPhonetics(false);
    } else {
      setPhoneticData(null); // Clear if sentence (API limitation for now)
    }
  };

  const handleToggleRecording = () => {
    if (isRecording) {
      stt.stop();
      setIsRecording(false);
    } else {
      setTranscript('');
      setAccuracy(null);
      setIsRecording(true);
      stt.start(
        (result) => {
          setTranscript(result);
          setIsRecording(false);
          calculateAccuracy(result);
        },
        (error) => {
          console.error('STT Error:', error);
          setIsRecording(false);
        }
      );
    }
  };

  const calculateAccuracy = (result) => {
    if (!text || !result) return;
    // Simple Levenshtein distance or word match percentage could be used.
    // For now, let's do a simple case-insensitive match check.
    const target = text.trim().toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, "");
    const spoken = result.trim().toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, "");

    if (target === spoken) {
      setAccuracy(100);
    } else {
      // Very basic "contains" check for partial credit
      if (spoken.includes(target) || target.includes(spoken)) {
        setAccuracy(60);
      } else {
        setAccuracy(40);
      }
    }
  };

  return (
    <Layout>
      <InputSection
        text={text}
        setText={setText}
        onSpeak={handleSpeak}
        isSpeaking={isSpeaking}
      />

      <Controls
        voices={voices}
        selectedVoice={selectedVoice}
        setSelectedVoice={setSelectedVoice}
        pitch={pitch}
        setPitch={setPitch}
        rate={rate}
        setRate={setRate}
        volume={volume}
        setVolume={setVolume}
      />

      <DisplaySection
        phoneticData={phoneticData}
        loading={loadingPhonetics}
      />

      <Recorder
        isRecording={isRecording}
        onToggleRecording={handleToggleRecording}
        transcript={transcript}
        accuracy={accuracy}
      />
    </Layout>
  );
}

export default App;
