export async function submitLead(payload: Record<string, unknown>) {
  const response = await fetch('/api/leads/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  let data: { error?: string; success?: boolean } = {};
  try {
    data = await response.json();
  } catch {
    data = {};
  }

  if (!response.ok) {
    throw new Error(data.error || 'Unable to submit the form right now.');
  }

  return data;
}
