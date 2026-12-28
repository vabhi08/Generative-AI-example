// TODO: input checks (length, injection heuristics), output schema checks, severe-weather deferral rule.
export function checkOutput(text) {
  if (typeof text !== 'string' || !text.trim()) throw new Error('empty model output');
  return text.slice(0, 1200);
}
