'use client';

import { useChat } from '@ai-sdk/react';
import { useState, type FormEvent } from 'react';
import { personas, type PersonaId } from '@/lib/personas';
import styles from './page.module.css';

export default function Chat() {
  const [input, setInput] = useState('');
  const [personaId, setPersonaId] = useState<PersonaId>('mentor');
  const { messages, sendMessage, status, stop, error, regenerate, setMessages, clearError } =
    useChat();

  const busy = status === 'submitted' || status === 'streaming';

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!input.trim() || busy) return;
    sendMessage({ text: input }, { body: { personaId } });
    setInput('');
  }

  return (
    <main className={styles.chat}>
      <header className={styles.row}>
        <label>
          Persona{' '}
          <select value={personaId} onChange={(e) => setPersonaId(e.target.value as PersonaId)}>
            {Object.entries(personas).map(([id, p]) => (
              <option key={id} value={id}>{p.label}</option>
            ))}
          </select>
        </label>
        <button type="button" disabled={busy} onClick={() => { setMessages([]); clearError(); }}>
          New chat
        </button>
      </header>

      <section className={styles.messages}>
        {messages.map((message) => (
          <div key={message.id} className={styles.message}>
            <strong>{message.role === 'user' ? 'You' : 'AI'}: </strong>
            {message.parts.map((part, i) =>
              part.type === 'text' ? <span key={i}>{part.text}</span> : null
            )}
          </div>
        ))}
        {status === 'submitted' && <p>Thinking...</p>}
      </section>

      {error && (
        <p role="alert">
          {error.message}{' '}
          <button type="button" onClick={() => regenerate({ body: { personaId } })}>Retry</button>
        </p>
      )}

      <form onSubmit={handleSubmit} className={styles.row}>
        <input
          className={styles.input}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask something"
        />
        {busy ? (
          <button type="button" onClick={stop}>Stop</button>
        ) : (
          <button type="submit">Send</button>
        )}
      </form>
    </main>
  );
}