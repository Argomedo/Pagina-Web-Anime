import { useState, useEffect } from 'react';

const cache = {};

/**
 * Auto-translates a text snippet using the free MyMemory API.
 * Falls back to the original text if the language is 'en' or on error.
 */
export function useTranslate(text, targetLang) {
  const [translated, setTranslated] = useState(text);
  const [translating, setTranslating] = useState(false);

  useEffect(() => {
    if (!text) { setTranslated(''); return; }

    // No translation needed for English — API returns English content
    if (!targetLang || targetLang === 'en') {
      setTranslated(text);
      return;
    }

    const cacheKey = `${targetLang}:${text.slice(0, 80)}`;
    if (cache[cacheKey]) {
      setTranslated(cache[cacheKey]);
      return;
    }

    const controllerRef = { aborted: false };

    const translate = async () => {
      setTranslating(true);
      // Truncate to 500 chars to stay within free API limits
      const snippet = text.length > 500 ? text.slice(0, 497) + '...' : text;
      try {
        const res = await fetch(
          `https://api.mymemory.translated.net/get?q=${encodeURIComponent(snippet)}&langpair=en|${targetLang}`
        );
        if (!res.ok) throw new Error('Translation failed');
        const data = await res.json();
        const result = data.responseData?.translatedText || text;
        cache[cacheKey] = result;
        if (!controllerRef.aborted) setTranslated(result);
      } catch {
        if (!controllerRef.aborted) setTranslated(text); // Fallback to English
      } finally {
        if (!controllerRef.aborted) setTranslating(false);
      }
    };

    translate();
    return () => { controllerRef.aborted = true; };
  }, [text, targetLang]);

  return { translated, translating };
}
