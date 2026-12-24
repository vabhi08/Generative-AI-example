import {streamText} from 'ai';
import { google } from '@ai-sdk/google';

const result = streamText ({
    model: google('gemini-3.8-flash'),
    prompt: 'Explain tokens to a Javascript Developer in 3 lines.'
});

for await (const chunk of result.textStream) process.stdout.write(chunk)