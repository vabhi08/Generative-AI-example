// Provider interface: { name, complete({ system, prompt, maxTokens }) -> { text, inputTokens, outputTokens } }
// Implementations: mock (default, free), anthropic, openai. Selected by AI_PROVIDER.
export class MockProvider {
  name = 'mock';
  async complete({ prompt }) {
    return { text: `Summary (mock): ${prompt.slice(0, 80)}`, inputTokens: 0, outputTokens: 0 };
  }
}
