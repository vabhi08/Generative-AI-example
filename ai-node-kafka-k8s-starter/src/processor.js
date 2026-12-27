const MAX_SUBJECT = 200;
const MAX_BODY = 5000;

export function validateTicketInput(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { ok: false, error: "body must be a JSON Object" };
  }
  const subject = String(body.subject ?? "").trim();
  const text = String(body.body ?? "").trim();

  if (!subject || subject.length > MAX_SUBJECT) {
    return {
      ok: false,
      error: `subject is required (max ${MAX_SUBJECT} chars)`,
    };
  }

  if (!text || text.length > MAX_BODY) {
    return { ok: false, error: `body is requried (max ${MAX_BODY} chars)` };
  }
  return { ok: true, value: { subject, body: text } };
}

export async function processTicket(ticket, provider) {
  if (!ticket?.id || !ticket?.body) {
    throw new Error("invalid ticket message: missing id or body");
  }
  const ai = await provider.classify(
    `Subject: ${ticket.subject} \n\n${ticket.body}`,
  );
  return {
    id: ticket.id,
    subject: ticket.subject,
    receivedAt: ticket.receivedAt,
    processedAt: new Date().toISOString(),
    provider: provider.name,
    ...ai,
  };
}
