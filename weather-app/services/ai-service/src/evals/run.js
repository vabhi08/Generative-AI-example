// TODO: load cases.json, call the summary pipeline, check mustMention/mustNotMention, fail CI below threshold.
import cases from './cases.json' with { type: 'json' };
console.log(`eval cases loaded: ${cases.length} (runner not implemented)`);
