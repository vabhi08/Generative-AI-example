import { google } from '@ai-sdk/google';
import {
    streamText,
    convertToModelMessages,
    createUIMessageStreamResponse,
    toUIMessageStream,
    type UIMessage
} from 'ai';

import { personas, isPersonaId } from '../../../lib/personas';

export async function POST(req: Request) {
    const {messages, personaId}: {messages: UIMessage[]; personaId: unknown}  = await req.json()
    if ( !isPersonaId(personaId) || !Array.isArray(messages)) {
        return new Response ('Bad request', {status: 400})
    }
const persona = personas[personaId];

  const result = streamText({
    model: google('gemini-3.8-flash'),
    instructions: persona.instructions,
    // Send only recent history to save free-tier tokens.
    messages: await convertToModelMessages(messages.slice(-19)),
    abortSignal: req.signal,
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({
      stream: result.stream,
      onError: (error) => {
        console.error(error);
        return 'The model call failed. You may have hit the free limit. Wait a minute and retry.';
      },
    }),
  });
}