# Generative-AI-example
Mini projects using generative AI 
You need Node.js, VS Code, Git and one API key. Python is not required.
1.  Install Node.js 22 or newer (required by the AI SDK), Git and VS Code. Turn on Copilot Free.
2.  Create a key at Google AI Studio. Don’t link billing, so you stay on the free tier.
3.  Create a project:
mkdir genai-lab && cd genai-lab
npm init -y && npm pkg set type=module
npm install ai @ai-sdk/google zod
echo "GOOGLE_GENERATIVE_AI_API_KEY=your_key" > .env
printf ".env\nnode_modules\n" > .gitignore
4.  Save this as hello.js:
import { streamText } from 'ai';
import { google } from '@ai-sdk/google';

const result = streamText({
  model: google('gemini-3.8-flash'),
  prompt: 'Explain tokens to a JavaScript developer in 3 lines.',
});

for await (const chunk of result.textStream) process.stdout.write(chunk);
5.  Run node --env-file=.env hello.js.
The AI SDK lets you switch providers by changing the model line and installing that provider’s package. For web projects, use Next.js, or React with an Express backend. Call models only from the server, never the browser.