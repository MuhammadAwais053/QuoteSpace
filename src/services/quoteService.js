const BASE_URL = 'https://zenquotes.io/api';

const FALLBACK_QUOTE = {
  id: 'fallback',
  text: 'The only way to do great work is to love what you do.',
  author: 'Steve Jobs',
};

export const fetchRandomQuote = async () => {
  try {
    const response = await fetch(`${BASE_URL}/random`);
    if (!response.ok) throw new Error('Failed to fetch');
    const data = await response.json();
    return {
      id: `${Date.now()}-${Math.random()}`,
      text: data[0].q,
      author: data[0].a,
    };
  } catch {
    return { ...FALLBACK_QUOTE, id: `fallback-${Date.now()}` };
  }
};