const API_URL = 'https://api.dictionaryapi.dev/api/v2/entries/en';

export const phonetics = {
    lookup: async (word) => {
        try {
            const response = await fetch(`${API_URL}/${word}`);
            if (!response.ok) throw new Error('Word not found');
            const data = await response.json();

            // Extract relevant data from the first entry
            const entry = data[0];
            const phonetic = entry.phonetic || (entry.phonetics.find(p => p.text)?.text) || '';
            const audio = entry.phonetics.find(p => p.audio)?.audio || '';

            return {
                word: entry.word,
                phonetic,
                audio,
                meanings: entry.meanings,
                source: 'DictionaryAPI'
            };
        } catch (error) {
            console.error('Phonetics lookup failed:', error);
            return null;
        }
    }
};
