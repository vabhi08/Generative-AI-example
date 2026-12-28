// Versioned prompt templates. Every response records promptVersion for auditing and rollback.
export const PROMPTS = {
  'weather-summary@1': {
    system: 'You summarise weather data for a general audience. Use ONLY the data provided. Do not invent numbers.',
    template: ({ location, data }) => `Location: ${location}\nData: ${JSON.stringify(data)}\nWrite 2-3 sentences.`,
  },
};
export const DEFAULT_PROMPT = 'weather-summary@1';
