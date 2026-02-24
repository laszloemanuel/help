export function parseWithAI(payload) {
  if (!payload?.workspaceId || !payload?.text) throw new Error('invalid');
  const text = String(payload.text).toLowerCase();
  if (/holnap|meeting|találkozó|calendar/.test(text)) {
    return { type: 'event', confidence: 0.74, questions: [], event: { title: payload.text, timezone: 'Europe/Budapest' } };
  }
  return { type: 'task', confidence: 0.82, questions: [], task: { title: payload.text, workspaceId: payload.workspaceId } };
}
